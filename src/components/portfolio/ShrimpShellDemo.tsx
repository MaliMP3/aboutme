import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowLeft, Check, Copy, Database, Github, Play, RotateCcw, Terminal } from "lucide-react";
import { useRef, useState } from "react";
import {
  formatQueryTable,
  MockShrimpDb,
  SHRIMP_SNIPPETS,
  type ShrimpExecResult,
  type ShrimpTable,
} from "@/data/shrimpDemo";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/i18n/LanguageContext";

gsap.registerPlugin(useGSAP);

type Line = { kind: "in" | "out" | "sys"; text: string };
type View = "docs" | "lab";

const TECH = [
  "Rust edition 2024",
  "SHRIMPSQ / SHRPAGE",
  "PageManager",
  "BufferPool Clock",
  "B+Tree leaves",
  "PersistentCatalog",
  "RelationStore",
  "NestedLoopJoin",
  "HashAggregate COUNT",
  "run_sql / run_bringme",
  "Shrimp Shell",
  "crc32fast",
] as const;

const LAB_COMMANDS = [
  {
    id: "connect",
    title: "CONNECT",
    tip: "Abre ou cria o .db na sessão. Sem isso, o resto não roda.",
    sql: "session open",
    snippetIds: ["connect"] as const,
  },
  {
    id: "ddl",
    title: "HATCH + ADD",
    tip: "CREATE TABLE + INSERT: sobe oceano e popula os camarões do demo.",
    sql: "CREATE / INSERT",
    snippetIds: ["hatch-oceano", "add-oceano"] as const,
  },
  {
    id: "query",
    title: "BRINGME",
    tip: "SELECT com WHERE, SORT BY e LIMIT.",
    sql: "SELECT",
    snippetIds: ["bringme-where", "bringme-sort"] as const,
  },
  {
    id: "join",
    title: "GLUE WITH",
    tip: "JOIN: cria aquario, popula e cola em oceano.",
    sql: "JOIN",
    snippetIds: ["hatch-aquario", "add-aquario", "glue"] as const,
  },
  {
    id: "update",
    title: "UPDATE",
    tip: "Edita linhas (SET + WHERE). No lab o mock executa; no motor real ainda é keyword.",
    sql: "UPDATE",
    snippetIds: ["update"] as const,
  },
  {
    id: "fish",
    title: "FISH OUT",
    tip: "DELETE FROM: remove linhas que batem no WHERE.",
    sql: "DELETE",
    snippetIds: ["fish-out"] as const,
  },
  {
    id: "sink",
    title: "SINK TABLE",
    tip: "DROP TABLE: afunda a tabela inteira do catálogo.",
    sql: "DROP TABLE",
    snippetIds: ["sink"] as const,
  },
] as const;

type DocBlock = { title: string; body: string };

const docsByLocale: Record<"pt" | "en" | "es", { how: string; lead: string; sections: DocBlock[] }> = {
  pt: {
    how: "Arquitetura",
    lead:
      "ShrimpSQL é um storage engine single-process em Rust (edition 2024, rust-version 1.85), sem unsafe. Não embute SQLite, Postgres nem RocksDB. Expõe dois formatos on-disk incompatíveis e uma stack de query relacional sobre o paginado.",
    sections: [
      {
        title: "Motor / storage",
        body: "Database (magic SHRIMPSQ) é KV append-only com índice HashMap em memória, recovery de cauda incompleta e Durability Buffered|Synchronous. PagedDatabase (magic SHRPAGE\\0) usa páginas fixas de 4096 bytes, PageManager (free-list LIFO, RawData, Faulted em falha dura), BufferPool com eviction Clock e B+Tree com valores só em folhas. compact() reescreve arquivo novo (temp + rename + reopen). Sem WAL: splits multi-página não são atômicos. Mutex serializa o processo; multi-writer OS não é suportado.",
      },
      {
        title: "Camada relacional",
        body: "Sobre PagedDatabase, keyspace reservado \\0SHRREL\\x01. PersistentCatalog guarda schemas e implementa query::Catalog. RelationStore faz insert_row/get_row; TableScan/SeqScan leem via scan_prefix. Linhas e schemas precisam caber em BTreeConfig::max_val_len (Shell usa 512). load_catalog reabre o catálogo após reopen do arquivo.",
      },
      {
        title: "API Rust",
        body: "Façades públicas: PagedDatabase::create/open/open_or_create, put/get/exists/scan_prefix/validate/compact/flush/close. Relacional: load_catalog, create_table, RelationStore. Query: run_bringme(sql, db, catalog) só BRINGME; run_sql aceita também HATCH TABLE e ADD INTO (VALUES literais). Retorno ExecuteOutput { columns, schema, tuples }. O Shell (CONNECT, TABLES, REPL) usa exclusivamente essas APIs; não fura storage::page interno.",
      },
      {
        title: "Pipeline de query",
        body: "texto → tokenize → parse (AST) → analyze (tipos, resolução, Catalog) → plan (LogicalPlan left-deep) → lower (PhysicalPlan) → execute. Operadores físicos: SeqScan, Filter, Project, Sort, Distinct, HashAggregate, NestedLoopJoin, Offset, Limit. JOIN ON só casa com TRUE (FALSE/NULL descartam). Execução materializada em memória. Agregação atual: COUNT(*)/COUNT(expr). Self-join com mesmo TableId é rejeitado.",
      },
      {
        title: "Sintaxe ShrimpSQL",
        body: "Linguagem própria no crate query. Keywords case-insensitive; unquoted → lowercase; ; termina statement. BRINGME=SELECT, UNIQUE=DISTINCT, GLUE WITH=JOIN (INNER/LEFT/RIGHT/CROSS), SORT BY=ORDER BY, HATCH TABLE=CREATE TABLE, ADD INTO=INSERT INTO. UPDATE/SET, FISH OUT (=DELETE FROM) e SINK TABLE (=DROP) existem como keyword/AST parcial; execução ainda não no motor (o lab do portfólio mocka). Meta CONNECT no Shell abre o .db; não confundir com GLUE WITH.",
      },
      {
        title: "Limites",
        body: "Sem rede, sem replicação, sem transações ACID, sem hash join, sem streaming, sem otimizador de joins. Compactação do log v1 append-only ainda não. Abrir formato no API errado falha sem alterar bytes.",
      },
    ],
  },
  en: {
    how: "Architecture",
    lead:
      "ShrimpSQL is a single-process storage engine in Rust (edition 2024, rust-version 1.85), no unsafe. It does not wrap SQLite, Postgres, or RocksDB. It ships two incompatible on-disk formats and a relational query stack on top of the paged engine.",
    sections: [
      {
        title: "Engine / storage",
        body: "Database (magic SHRIMPSQ) is append-only KV with an in-memory HashMap index, incomplete-tail recovery, and Durability Buffered|Synchronous. PagedDatabase (magic SHRPAGE\\0) uses fixed 4096-byte pages, PageManager (LIFO free-list, RawData, Faulted on hard failure), Clock BufferPool, and a B+Tree with values in leaves only. compact() rewrite-to-new-file (temp + rename + reopen). No WAL: multi-page splits are not atomic. A Mutex serializes the process; multi-process writers are unsupported.",
      },
      {
        title: "Relational layer",
        body: "On PagedDatabase, reserved keyspace \\0SHRREL\\x01. PersistentCatalog stores schemas and implements query::Catalog. RelationStore does insert_row/get_row; TableScan/SeqScan read via scan_prefix. Rows and schemas must fit BTreeConfig::max_val_len (Shell uses 512). load_catalog reloads after file reopen.",
      },
      {
        title: "Rust API",
        body: "Public façades: PagedDatabase::create/open/open_or_create, put/get/exists/scan_prefix/validate/compact/flush/close. Relational: load_catalog, create_table, RelationStore. Query: run_bringme(sql, db, catalog) for BRINGME only; run_sql also runs HATCH TABLE and ADD INTO (literal VALUES). Returns ExecuteOutput { columns, schema, tuples }. The Shell (CONNECT, TABLES, REPL) uses those APIs only; it does not poke storage::page internals.",
      },
      {
        title: "Query pipeline",
        body: "text → tokenize → parse (AST) → analyze (types, resolution, Catalog) → plan (left-deep LogicalPlan) → lower (PhysicalPlan) → execute. Physical ops: SeqScan, Filter, Project, Sort, Distinct, HashAggregate, NestedLoopJoin, Offset, Limit. JOIN ON matches TRUE only. Materialized in-memory execution. Aggregation today: COUNT(*)/COUNT(expr). Same-TableId self-join is rejected.",
      },
      {
        title: "ShrimpSQL syntax",
        body: "Custom language in the query crate. Case-insensitive keywords; unquoted → lowercase; ; ends a statement. BRINGME=SELECT, UNIQUE=DISTINCT, GLUE WITH=JOIN (INNER/LEFT/RIGHT/CROSS), SORT BY=ORDER BY, HATCH TABLE=CREATE TABLE, ADD INTO=INSERT INTO. UPDATE/SET, FISH OUT (=DELETE FROM) and SINK TABLE (=DROP) exist as keywords/partial AST; not executed in the engine yet (portfolio lab mocks them). Shell meta CONNECT opens the .db; do not confuse with GLUE WITH.",
      },
      {
        title: "Limits",
        body: "No network, replication, ACID transactions, hash join, streaming, or join optimizer. Append-only v1 log compaction still missing. Opening the wrong format with the wrong API fails without mutating bytes.",
      },
    ],
  },
  es: {
    how: "Arquitectura",
    lead:
      "ShrimpSQL es un storage engine single-process en Rust (edition 2024, rust-version 1.85), sin unsafe. No embebe SQLite, Postgres ni RocksDB. Expone dos formatos on-disk incompatibles y un stack relacional sobre el motor paginado.",
    sections: [
      {
        title: "Motor / storage",
        body: "Database (magic SHRIMPSQ) es KV append-only con índice HashMap en memoria, recovery de cola incompleta y Durability Buffered|Synchronous. PagedDatabase (magic SHRPAGE\\0) usa páginas fijas de 4096 bytes, PageManager (free-list LIFO, RawData, Faulted en fallo duro), BufferPool Clock y B+Tree con valores solo en hojas. compact() reescribe archivo nuevo (temp + rename + reopen). Sin WAL: splits multi-página no son atómicos. Mutex serializa el proceso; multi-writer OS no soportado.",
      },
      {
        title: "Capa relacional",
        body: "Sobre PagedDatabase, keyspace reservado \\0SHRREL\\x01. PersistentCatalog guarda schemas e implementa query::Catalog. RelationStore hace insert_row/get_row; TableScan/SeqScan leen via scan_prefix. Filas y schemas deben caber en BTreeConfig::max_val_len (Shell usa 512). load_catalog recarga tras reopen.",
      },
      {
        title: "API Rust",
        body: "Façades públicas: PagedDatabase::create/open/open_or_create, put/get/exists/scan_prefix/validate/compact/flush/close. Relacional: load_catalog, create_table, RelationStore. Query: run_bringme solo BRINGME; run_sql también HATCH TABLE y ADD INTO (VALUES literales). Retorna ExecuteOutput { columns, schema, tuples }. El Shell solo usa esas APIs.",
      },
      {
        title: "Pipeline de query",
        body: "texto → tokenize → parse → analyze → plan → lower → execute. Ops físicos: SeqScan, Filter, Project, Sort, Distinct, HashAggregate, NestedLoopJoin, Offset, Limit. JOIN ON solo TRUE. Ejecución materializada. Agregación: COUNT. Self-join mismo TableId rechazado.",
      },
      {
        title: "Sintaxis ShrimpSQL",
        body: "Lenguaje propio en el crate query. BRINGME=SELECT, UNIQUE=DISTINCT, GLUE WITH=JOIN, SORT BY=ORDER BY, HATCH=CREATE, ADD INTO=INSERT. UPDATE, FISH OUT y SINK TABLE son keyword/AST parcial; el motor aún no ejecuta (el lab del portfolio los mockea). CONNECT en el Shell abre el .db.",
      },
      {
        title: "Límites",
        body: "Sin red, replicación, ACID, hash join, streaming ni optimizador de joins. Compactación del log v1 aún no. Abrir formato con API incorrecta falla sin mutar bytes.",
      },
    ],
  },
};

const pack = {
  pt: {
    tech: "Stack",
    syntax: "Sintaxe (equivalentes)",
    tryCta: "Testar o ShrimpSQL",
    tryHint: "Lab interativo com o fluxo do ./iniciar (mock local).",
    back: "Documentação",
    labTitle: "Lab",
    labLead: "Expanda um comando, execute ou copie para o terminal.",
    commands: "Comandos",
    terminal: "Terminal",
    run: "Executar",
    copy: "Copiar",
    copied: "Copiado",
    pasteHint: "Ou copie e cole no terminal à direita.",
    viewData: "Visualizar dados",
    hideData: "Fechar dados",
    reset: "Reset",
    emptyDb: "Banco ainda vazio. Rode CONNECT → HATCH → ADD.",
    rows: "linhas",
  },
  en: {
    tech: "Stack",
    syntax: "Syntax (equivalents)",
    tryCta: "Try ShrimpSQL",
    tryHint: "Interactive lab with the ./iniciar flow (local mock).",
    back: "Documentation",
    labTitle: "Lab",
    labLead: "Expand a command, run it, or copy into the terminal.",
    commands: "Commands",
    terminal: "Terminal",
    run: "Run",
    copy: "Copy",
    copied: "Copied",
    pasteHint: "Or copy and paste into the terminal on the right.",
    viewData: "View data",
    hideData: "Close data",
    reset: "Reset",
    emptyDb: "Database still empty. Run CONNECT → HATCH → ADD.",
    rows: "rows",
  },
  es: {
    tech: "Stack",
    syntax: "Sintaxis (equivalentes)",
    tryCta: "Probar ShrimpSQL",
    tryHint: "Lab interactivo con el flujo de ./iniciar (mock local).",
    back: "Documentación",
    labTitle: "Lab",
    labLead: "Expande un comando, ejecútalo o cópialo al terminal.",
    commands: "Comandos",
    terminal: "Terminal",
    run: "Ejecutar",
    copy: "Copiar",
    copied: "Copiado",
    pasteHint: "O copia y pega en la terminal de la derecha.",
    viewData: "Ver datos",
    hideData: "Cerrar datos",
    reset: "Reset",
    emptyDb: "Base aún vacía. Ejecuta CONNECT → HATCH → ADD.",
    rows: "filas",
  },
} as const;

function codeFor(snippetIds: readonly string[]) {
  return snippetIds
    .map((id) => SHRIMP_SNIPPETS.find((s) => s.id === id)?.code)
    .filter(Boolean)
    .join("\n\n");
}

type LocaleKey = keyof typeof pack;

type Props = {
  accent: string;
  name: string;
  category: string;
  highlight: string;
  github?: string;
  githubLabel: string;
};

export function ShrimpShellDemo({ accent, name, category, highlight, github, githubLabel }: Props) {
  const { locale } = useLanguage();
  const loc: LocaleKey = (locale as LocaleKey) in pack ? (locale as LocaleKey) : "pt";
  const L = pack[loc];
  const D = docsByLocale[loc];

  const [view, setView] = useState<View>("docs");
  const [showData, setShowData] = useState(false);
  const paneRef = useRef<HTMLDivElement>(null);
  const dbRef = useRef(new MockShrimpDb());
  const [lines, setLines] = useState<Line[]>([
    { kind: "sys", text: "lab pronto · escolha um comando ou digite no terminal" },
  ]);
  const [buffer, setBuffer] = useState("CONNECT ./data/demo_video.db");
  const [tables, setTables] = useState<ShrimpTable[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const go = (next: View) => {
    const el = paneRef.current;
    if (!el) {
      setView(next);
      return;
    }
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        setView(next);
        if (next === "docs") setShowData(false);
        gsap.fromTo(el, { x: next === "lab" ? 28 : -28, opacity: 0 }, { x: 0, opacity: 1, duration: 0.32, ease: "power3.out" });
      },
    });
    tl.to(el, { x: next === "lab" ? -24 : 24, opacity: 0, duration: 0.22 });
  };

  const pushResults = (input: string, results: ShrimpExecResult[]) => {
    setLines((prev) => {
      const next = [
        ...prev,
        {
          kind: "in" as const,
          text: `› ${input.split("\n")[0]}${input.includes("\n") ? " …" : ""}`,
        },
      ];
      for (const r of results) {
        if (r.message === "__CLEAR__") return [{ kind: "sys", text: "cleared" }];
        if (r.query) {
          next.push({ kind: "out", text: formatQueryTable(r.query) });
          next.push({ kind: "sys", text: r.message });
        } else {
          next.push({ kind: "out", text: r.message });
        }
      }
      return next.slice(-36);
    });
    setTables(dbRef.current.snapshot());
    queueMicrotask(() => endRef.current?.scrollIntoView({ behavior: "smooth" }));
  };

  const runCode = (code: string) => {
    pushResults(code, dbRef.current.execute(code));
  };

  const expanded = LAB_COMMANDS.find((c) => c.id === expandedId) ?? null;

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex shrink-0 flex-wrap items-end justify-between gap-3 pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/40">{category}</p>
          <h3 className="text-2xl font-bold tracking-tight text-white md:text-3xl">{name}</h3>
          <p className="mt-0.5 font-mono text-[11px] text-white/55">{highlight}</p>
        </div>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
          >
            <Github size={13} />
            {githubLabel}
          </a>
        )}
      </div>

      <div ref={paneRef} className="min-h-0 flex-1 overflow-hidden">
        {view === "docs" ? (
          <ScrollArea className="h-full" viewportClassName="[&>div]:!block">
          <div className="flex min-h-0 flex-col gap-4 pr-2">
            <div className="max-w-3xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">{D.how}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-white/70 md:text-[15px]">{D.lead}</p>
            </div>

            <div className="space-y-3">
              {D.sections.map((section) => (
                <article
                  key={section.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 md:p-4"
                >
                  <h4 className="font-mono text-[12px] font-semibold tracking-tight text-white">
                    {section.title}
                  </h4>
                  <p className="mt-2 text-[12px] leading-relaxed text-white/55 md:text-[13px]">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#07070c]">
              <div className="border-b border-white/8 px-3.5 py-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{L.syntax}</p>
              </div>
              <div className="grid grid-cols-2 gap-px bg-white/5 sm:grid-cols-4">
                {[
                  ["BRINGME", "SELECT"],
                  ["GLUE WITH", "JOIN"],
                  ["HATCH TABLE", "CREATE TABLE"],
                  ["ADD INTO", "INSERT INTO"],
                  ["UPDATE / SET", "UPDATE"],
                  ["FISH OUT", "DELETE FROM"],
                  ["SINK TABLE", "DROP TABLE"],
                  ["CONNECT", "Shell open .db"],
                ].map(([a, b]) => (
                  <div key={a} className="bg-[#07070c] px-3 py-2.5">
                    <p className="font-mono text-[11px] text-white/90">{a}</p>
                    <p className="font-mono text-[10px] text-white/35">{b}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{L.tech}</p>
              <div className="flex flex-wrap gap-1.5">
                {TECH.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto flex flex-col items-start gap-2 border-t border-white/8 pt-4 pb-1">
              <button
                type="button"
                onClick={() => go("lab")}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition hover:bg-white/90"
                style={{ boxShadow: `0 0 40px ${accent}33` }}
              >
                <Play size={14} className="transition group-hover:translate-x-0.5" />
                {L.tryCta}
              </button>
              <p className="text-[11px] text-white/40">{L.tryHint}</p>
            </div>
          </div>
          </ScrollArea>
        ) : (
          <div className="flex h-full min-h-0 flex-col gap-3 overflow-hidden">
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => go("docs")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/75 hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft size={13} />
                {L.back}
              </button>
              <div className="text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{L.labTitle}</p>
                <p className="text-[11px] text-white/45">{L.labLead}</p>
              </div>
            </div>

            <div className="grid min-h-0 flex-1 gap-3 overflow-hidden lg:grid-cols-[0.95fr_1.05fr]">
              <ScrollArea className="min-h-0" viewportClassName="[&>div]:!block">
              <div className="space-y-2 pr-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{L.commands}</p>
                {LAB_COMMANDS.map((cmd) => {
                  const open = cmd.id === expandedId;
                  const code = codeFor(cmd.snippetIds);
                  return (
                    <div
                      key={cmd.id}
                      className={`rounded-2xl border transition ${
                        open ? "border-white/25 bg-white/[0.07]" : "border-white/8 bg-white/[0.02] hover:border-white/14"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setExpandedId(open ? null : cmd.id);
                          if (!open) setBuffer(code);
                        }}
                        className="flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left"
                      >
                        <span>
                          <span className="block font-mono text-[12px] text-white">{cmd.title}</span>
                          <span className="block font-mono text-[9px] text-white/30">{cmd.sql}</span>
                        </span>
                        <span className="font-mono text-[10px] text-white/30">{open ? "−" : "+"}</span>
                      </button>
                      {open && (
                        <div className="space-y-2 border-t border-white/8 px-3 pb-3 pt-2">
                          <p className="text-[11px] leading-relaxed text-white/55">{cmd.tip}</p>
                          <pre className="max-h-28 overflow-auto rounded-lg border border-white/8 bg-black/35 p-2 font-mono text-[10px] leading-relaxed text-white/65 whitespace-pre-wrap">
                            {code}
                          </pre>
                          <p className="text-[10px] text-white/30">{L.pasteHint}</p>
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => runCode(code)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-black hover:bg-white/90"
                            >
                              <Play size={11} />
                              {L.run}
                            </button>
                            <button
                              type="button"
                              onClick={async () => {
                                await navigator.clipboard.writeText(code);
                                setBuffer(code);
                                setCopiedCmd(cmd.id);
                                setTimeout(() => setCopiedCmd(null), 1000);
                              }}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] text-white/75 hover:bg-white/10"
                            >
                              {copiedCmd === cmd.id ? <Check size={11} /> : <Copy size={11} />}
                              {copiedCmd === cmd.id ? L.copied : L.copy}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="mt-1 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowData((v) => !v)}
                    className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs transition ${
                      showData
                        ? "border-white/30 bg-white text-black"
                        : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                    }`}
                  >
                    <Database size={13} />
                    {showData ? L.hideData : L.viewData}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      dbRef.current.reset();
                      setTables([]);
                      setShowData(false);
                      setExpandedId(null);
                      setBuffer("CONNECT ./data/demo_video.db");
                      setLines([{ kind: "sys", text: "reset · banco e terminal limpos" }]);
                    }}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-white/70 hover:bg-white/10 hover:text-white"
                    title={L.reset}
                  >
                    <RotateCcw size={13} />
                    {L.reset}
                  </button>
                </div>
              </div>
              </ScrollArea>

              <div className="flex min-h-0 flex-col gap-2 overflow-hidden">
                {showData ? (
                  <ScrollArea className="min-h-0 flex-1 rounded-2xl border border-white/10 bg-[#07070c]" viewportClassName="[&>div]:!block">
                  <div className="p-3 pr-2">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
                      database · {tables.length} table{tables.length === 1 ? "" : "s"}
                    </p>
                    {tables.length === 0 ? (
                      <p className="text-[12px] text-white/40">{L.emptyDb}</p>
                    ) : (
                      <div className="space-y-3">
                        {tables.map((table) => (
                          <div key={table.name} className="overflow-hidden rounded-xl border border-white/10">
                            <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.03] px-2.5 py-1.5">
                              <span className="font-mono text-[12px] text-white">{table.name}</span>
                              <span className="font-mono text-[10px] text-white/35">
                                {table.rows.length} {L.rows}
                              </span>
                            </div>
                            <div className="overflow-x-auto">
                              <table className="w-full min-w-[260px] border-collapse font-mono text-[10px]">
                                <thead>
                                  <tr className="text-white/40">
                                    {table.columns.map((c) => (
                                      <th key={c.name} className="px-2 py-1.5 text-left font-normal">
                                        {c.name}
                                        <span className="text-white/20">:{c.type}</span>
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {table.rows.length === 0 ? (
                                    <tr>
                                      <td colSpan={table.columns.length} className="px-2 py-2 text-white/30">
                                        (empty)
                                      </td>
                                    </tr>
                                  ) : (
                                    table.rows.map((row, ri) => (
                                      <tr key={ri} className="border-t border-white/5 text-white/70">
                                        {table.columns.map((c) => (
                                          <td key={c.name} className="px-2 py-1.5 whitespace-nowrap">
                                            {row[c.name] === null ? (
                                              <span className="text-white/30">NULL</span>
                                            ) : (
                                              String(row[c.name])
                                            )}
                                          </td>
                                        ))}
                                      </tr>
                                    ))
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  </ScrollArea>
                ) : (
                  <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#07070c]">
                    <div className="flex items-center justify-between border-b border-white/8 px-2.5 py-1.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
                        <Terminal size={11} />
                        {L.terminal}
                      </span>
                      <button
                        type="button"
                        onClick={async () => {
                          await navigator.clipboard.writeText(buffer);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 900);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] text-white/40 hover:bg-white/5 hover:text-white/70"
                      >
                        {copied ? <Check size={10} /> : <Copy size={10} />}
                        {copied ? L.copied : L.copy}
                      </button>
                    </div>
                    <ScrollArea className="min-h-0 flex-1" viewportClassName="[&>div]:!block">
                    <div className="px-2.5 py-2 font-mono text-[10px] leading-relaxed">
                      {lines.map((line, i) => (
                        <pre
                          key={`${i}-${line.kind}`}
                          className={`mb-0.5 whitespace-pre-wrap ${
                            line.kind === "in"
                              ? "text-white/90"
                              : line.kind === "sys"
                                ? "text-white/30"
                                : "text-white/60"
                          }`}
                        >
                          {line.text}
                        </pre>
                      ))}
                      <div ref={endRef} />
                    </div>
                    </ScrollArea>
                    <div className="border-t border-white/8 p-2">
                      <p className="mb-1 font-mono text-[9px] text-white/30">
                        {expanded ? expanded.title : "shrimp>"}
                      </p>
                      <textarea
                        value={buffer}
                        onChange={(e) => setBuffer(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                            e.preventDefault();
                            runCode(buffer);
                          }
                        }}
                        rows={3}
                        spellCheck={false}
                        className="w-full resize-none rounded-lg border border-white/8 bg-black/30 px-2 py-1.5 font-mono text-[10px] text-white/80 outline-none focus:border-white/20"
                      />
                      <button
                        type="button"
                        onClick={() => runCode(buffer)}
                        className="mt-1.5 w-full cursor-pointer rounded-lg bg-white py-1.5 font-mono text-[11px] font-semibold text-black hover:bg-white/90"
                      >
                        {L.run} · ⌘↵
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
