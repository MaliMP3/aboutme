export type ShrimpValue = null | boolean | number | string;

export type ShrimpColumn = {
  name: string;
  type: string;
  nullable: boolean;
};

export type ShrimpTable = {
  name: string;
  columns: ShrimpColumn[];
  rows: Record<string, ShrimpValue>[];
};

export type ShrimpQueryResult = {
  columns: string[];
  rows: ShrimpValue[][];
};

export type ShrimpExecResult = {
  ok: boolean;
  message: string;
  query?: ShrimpQueryResult;
};

export type Snippet = {
  id: string;
  title: string;
  code: string;
};

export const SHRIMP_VOCAB = [
  { shrimp: "CONNECT", sql: "session open", note: "meta do Shell: abre/troca o .db" },
  { shrimp: "BRINGME", sql: "SELECT", note: "projeção + WHERE / JOIN / agg" },
  { shrimp: "UNIQUE", sql: "DISTINCT", note: "dedupe na projeção" },
  { shrimp: "FROM", sql: "FROM", note: "tabela base" },
  { shrimp: "GLUE WITH", sql: "JOIN", note: "NestedLoopJoin; ON só TRUE" },
  { shrimp: "LEFT GLUE WITH", sql: "LEFT JOIN", note: "outer join com NULL-pad" },
  { shrimp: "WHERE", sql: "WHERE", note: "filtro tri-valorado" },
  { shrimp: "GROUP BY / HAVING", sql: "iguais", note: "agregação; COUNT hoje" },
  { shrimp: "SORT BY", sql: "ORDER BY", note: "NULLS LAST asc / FIRST desc" },
  { shrimp: "HATCH TABLE", sql: "CREATE TABLE", note: "DDL no PersistentCatalog" },
  { shrimp: "ADD INTO", sql: "INSERT INTO", note: "VALUES literais" },
  { shrimp: "TABLES", sql: "—", note: "lista schemas do catálogo" },
] as const;

export const SHRIMP_SNIPPETS: Snippet[] = [
  {
    id: "connect",
    title: "CONNECT",
    code: "CONNECT ./data/demo_video.db",
  },
  {
    id: "hatch-oceano",
    title: "HATCH TABLE oceano",
    code: `HATCH TABLE oceano (
  id INTEGER NOT NULL,
  nome STRING NOT NULL,
  tamanho_cm FLOAT NULL,
  tipo_agua STRING NOT NULL
);`,
  },
  {
    id: "add-oceano",
    title: "ADD INTO oceano",
    code: `ADD INTO oceano (id, nome, tamanho_cm, tipo_agua) VALUES
  (1, 'camarao-sete-barbas', 18.0, 'salgada'),
  (2, 'camarao-pistola', 5.5, 'salgada'),
  (3, 'camarao-rosa', 14.0, 'salgada'),
  (4, 'camarao-de-agua-doce', 12.5, 'doce'),
  (5, 'camarao-fantasma', 4.0, 'doce');`,
  },
  {
    id: "bringme-all",
    title: "BRINGME *",
    code: "BRINGME * FROM oceano;",
  },
  {
    id: "bringme-where",
    title: "BRINGME + WHERE",
    code: "BRINGME nome, tipo_agua FROM oceano WHERE id = 2;",
  },
  {
    id: "bringme-sort",
    title: "SORT BY + LIMIT",
    code: `BRINGME nome, tamanho_cm
FROM oceano
SORT BY tamanho_cm DESC
LIMIT 2;`,
  },
  {
    id: "hatch-aquario",
    title: "HATCH TABLE aquario",
    code: `HATCH TABLE aquario (
  id INTEGER NOT NULL,
  nome STRING NOT NULL,
  tamanho_cm FLOAT NULL,
  ph_ideal FLOAT NOT NULL,
  oceano_id INTEGER NULL
);`,
  },
  {
    id: "add-aquario",
    title: "ADD INTO aquario",
    code: `ADD INTO aquario (id, nome, tamanho_cm, ph_ideal, oceano_id) VALUES
  (1, 'camarao-cristal', 3.0, 6.5, 5),
  (2, 'camarao-cereja', 2.5, 7.0, 4),
  (3, 'camarao-azul', 3.5, 6.8, 5),
  (4, 'camarao-tigre', 4.0, 7.2, NULL);`,
  },
  {
    id: "glue",
    title: "GLUE WITH",
    code: `BRINGME aquario.nome, oceano.nome, oceano.tipo_agua
FROM aquario
GLUE WITH oceano
  ON aquario.oceano_id = oceano.id;`,
  },
  {
    id: "left-glue",
    title: "LEFT GLUE WITH",
    code: `BRINGME aquario.nome, oceano.nome
FROM aquario
LEFT GLUE WITH oceano
  ON aquario.oceano_id = oceano.id;`,
  },
  {
    id: "group",
    title: "GROUP BY + COUNT",
    code: `BRINGME tipo_agua, COUNT(*) AS quantidade
FROM oceano
GROUP BY tipo_agua
HAVING COUNT(*) > 1;`,
  },
  {
    id: "tables",
    title: "TABLES",
    code: "TABLES",
  },
  {
    id: "update",
    title: "UPDATE",
    code: `UPDATE oceano
SET tamanho_cm = 19.5
WHERE nome = 'camarao-sete-barbas';`,
  },
  {
    id: "fish-out",
    title: "FISH OUT",
    code: `FISH OUT FROM oceano
WHERE tipo_agua = 'doce';`,
  },
  {
    id: "sink",
    title: "SINK TABLE",
    code: "SINK TABLE aquario;",
  },
];

function stripComments(sql: string): string {
  return sql
    .replace(/--[^\n]*/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .trim();
}

function splitStatements(input: string): string[] {
  const cleaned = stripComments(input);
  if (!cleaned) return [];
  const parts: string[] = [];
  let buf = "";
  let inStr = false;
  for (let i = 0; i < cleaned.length; i++) {
    const c = cleaned[i];
    if (inStr) {
      buf += c;
      if (c === "'" && cleaned[i + 1] === "'") {
        buf += "'";
        i++;
      } else if (c === "'") {
        inStr = false;
      }
      continue;
    }
    if (c === "'") {
      inStr = true;
      buf += c;
      continue;
    }
    if (c === ";") {
      const s = buf.trim();
      if (s) parts.push(s);
      buf = "";
      continue;
    }
    buf += c;
  }
  const tail = buf.trim();
  if (tail) parts.push(tail);
  return parts;
}

function parseLiteral(raw: string): ShrimpValue {
  const t = raw.trim();
  if (/^null$/i.test(t)) return null;
  if (/^true$/i.test(t)) return true;
  if (/^false$/i.test(t)) return false;
  if (/^'.*'$/s.test(t)) return t.slice(1, -1).replace(/''/g, "'");
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  return t;
}

function splitCsv(body: string): string[] {
  const out: string[] = [];
  let buf = "";
  let depth = 0;
  let inStr = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (inStr) {
      buf += c;
      if (c === "'" && body[i + 1] === "'") {
        buf += "'";
        i++;
      } else if (c === "'") inStr = false;
      continue;
    }
    if (c === "'") {
      inStr = true;
      buf += c;
      continue;
    }
    if (c === "(") {
      depth++;
      buf += c;
      continue;
    }
    if (c === ")") {
      depth--;
      buf += c;
      continue;
    }
    if (c === "," && depth === 0) {
      out.push(buf.trim());
      buf = "";
      continue;
    }
    buf += c;
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

function cmp(a: ShrimpValue, b: ShrimpValue): number {
  if (a === null && b === null) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  if (typeof a === "number" && typeof b === "number") {
    if (Number.isNaN(a) && Number.isNaN(b)) return 0;
    if (Number.isNaN(a)) return 1;
    if (Number.isNaN(b)) return -1;
    return a === b ? 0 : a < b ? -1 : 1;
  }
  return String(a).localeCompare(String(b));
}

function evalSimple(
  left: ShrimpValue,
  op: string,
  right: ShrimpValue,
): boolean | null {
  if (left === null || right === null) return null;
  switch (op) {
    case "=":
      return left === right || (typeof left === "number" && typeof right === "number" && left === right);
    case "<>":
    case "!=":
      return left !== right;
    case "<":
      return cmp(left, right) < 0;
    case "<=":
      return cmp(left, right) <= 0;
    case ">":
      return cmp(left, right) > 0;
    case ">=":
      return cmp(left, right) >= 0;
    default:
      return false;
  }
}

function getField(row: Record<string, ShrimpValue>, name: string): ShrimpValue {
  if (name in row) return row[name];
  const bare = name.includes(".") ? name.split(".").pop()! : name;
  if (bare in row) return row[bare];
  const hit = Object.keys(row).find((k) => k === name || k.endsWith(`.${bare}`) || k === bare);
  return hit ? row[hit] : null;
}

export class MockShrimpDb {
  connected = false;
  path = "";
  tables = new Map<string, ShrimpTable>();

  reset() {
    this.connected = false;
    this.path = "";
    this.tables.clear();
  }

  snapshot(): ShrimpTable[] {
    return [...this.tables.values()].map((t) => ({
      ...t,
      columns: [...t.columns],
      rows: t.rows.map((r) => ({ ...r })),
    }));
  }

  execute(input: string): ShrimpExecResult[] {
    const stmts = splitStatements(input);
    if (stmts.length === 0) return [{ ok: false, message: "error: empty input" }];
    return stmts.map((s) => this.execOne(s));
  }

  private execOne(sql: string): ShrimpExecResult {
    const upper = sql.replace(/\s+/g, " ").trim();
    const head = upper.split(" ")[0].toUpperCase();

    if (head === "CONNECT") {
      const path = sql.slice(sql.search(/connect/i) + 7).trim() || "./data/demo.db";
      this.connected = true;
      this.path = path;
      this.tables.clear();
      return {
        ok: true,
        message: `opened ${path}\nnote: no relational tables yet. Create one with HATCH TABLE.`,
      };
    }

    if (head === "HELP" || head === "?") {
      return {
        ok: true,
        message:
          "CONNECT · TABLES · HATCH · ADD · BRINGME · GLUE WITH\nUPDATE · FISH OUT · SINK TABLE\n(demo mock)",
      };
    }

    if (head === "CLEAR") {
      return { ok: true, message: "__CLEAR__" };
    }

    if (head === "EXIT" || head === "QUIT") {
      this.reset();
      return { ok: true, message: "bye" };
    }

    if (!this.connected) {
      return { ok: false, message: "error: no database open; use CONNECT <path> first" };
    }

    if (head === "TABLES") {
      if (this.tables.size === 0) return { ok: true, message: "(no tables)" };
      const lines = ["table_id | name | columns"];
      let id = 0;
      for (const t of this.tables.values()) {
        lines.push(`${String(id).padStart(8)} | ${t.name} | ${t.columns.length}`);
        id++;
      }
      return { ok: true, message: lines.join("\n") };
    }

    if (/^HATCH\s+TABLE/i.test(sql)) {
      return this.hatch(sql);
    }
    if (/^ADD\s+INTO/i.test(sql)) {
      return this.addInto(sql);
    }
    if (/^BRINGME\b/i.test(sql)) {
      return this.bringme(sql);
    }
    if (/^UPDATE\b/i.test(sql)) {
      return this.update(sql);
    }
    if (/^FISH\s+OUT\b/i.test(sql)) {
      return this.fishOut(sql);
    }
    if (/^SINK\s+TABLE\b/i.test(sql)) {
      return this.sinkTable(sql);
    }

    return { ok: false, message: `error: unsupported in demo mock: ${head}` };
  }

  private update(sql: string): ShrimpExecResult {
    const m = sql.match(
      /^UPDATE\s+([A-Za-z_][\w]*)\s+SET\s+([\s\S]+?)(?:\s+WHERE\s+([\s\S]+))?$/i,
    );
    if (!m) return { ok: false, message: "error: bad UPDATE syntax" };
    const name = m[1].toLowerCase();
    const table = this.tables.get(name);
    if (!table) return { ok: false, message: `error: unknown table '${name}'` };
    const assigns = splitCsv(m[2]).map((part) => {
      const eq = part.match(/^([A-Za-z_][\w]*)\s*=\s*(.+)$/);
      if (!eq) return null;
      return { col: eq[1].toLowerCase(), value: parseLiteral(eq[2]) };
    });
    if (assigns.some((a) => !a)) return { ok: false, message: "error: bad SET clause" };
    const where = m[3]?.trim() ?? null;
    let n = 0;
    for (const row of table.rows) {
      const full: Record<string, ShrimpValue> = { ...row };
      for (const [k, v] of Object.entries(row)) full[`${name}.${k}`] = v;
      if (where && this.evalPredicate(where, full) !== true) continue;
      for (const a of assigns) {
        if (!a) continue;
        row[a.col] = a.value;
      }
      n++;
    }
    return { ok: true, message: `ok: updated ${n} row${n === 1 ? "" : "s"} in '${name}'` };
  }

  private fishOut(sql: string): ShrimpExecResult {
    const m = sql.match(/^FISH\s+OUT\s+FROM\s+([A-Za-z_][\w]*)(?:\s+WHERE\s+([\s\S]+))?$/i);
    if (!m) return { ok: false, message: "error: bad FISH OUT syntax" };
    const name = m[1].toLowerCase();
    const table = this.tables.get(name);
    if (!table) return { ok: false, message: `error: unknown table '${name}'` };
    const where = m[2]?.trim() ?? null;
    const before = table.rows.length;
    if (!where) {
      table.rows = [];
    } else {
      table.rows = table.rows.filter((row) => {
        const full: Record<string, ShrimpValue> = { ...row };
        for (const [k, v] of Object.entries(row)) full[`${name}.${k}`] = v;
        return this.evalPredicate(where, full) !== true;
      });
    }
    const n = before - table.rows.length;
    return { ok: true, message: `ok: fished out ${n} row${n === 1 ? "" : "s"} from '${name}'` };
  }

  private sinkTable(sql: string): ShrimpExecResult {
    const m = sql.match(/^SINK\s+TABLE\s+([A-Za-z_][\w]*)$/i);
    if (!m) return { ok: false, message: "error: bad SINK TABLE syntax" };
    const name = m[1].toLowerCase();
    if (!this.tables.has(name)) return { ok: false, message: `error: unknown table '${name}'` };
    this.tables.delete(name);
    return { ok: true, message: `ok: sunk table '${name}'` };
  }

  private hatch(sql: string): ShrimpExecResult {
    const m = sql.match(/^HATCH\s+TABLE\s+([A-Za-z_][\w]*)\s*\(([\s\S]*)\)\s*$/i);
    if (!m) return { ok: false, message: "error: bad HATCH TABLE syntax" };
    const name = m[1].toLowerCase();
    if (this.tables.has(name)) return { ok: false, message: `error: table '${name}' already exists` };
    const cols = splitCsv(m[2]).map((part) => {
      const bits = part.trim().split(/\s+/);
      const colName = bits[0].toLowerCase();
      const type = (bits[1] || "STRING").toUpperCase();
      const nullable = !/NOT\s+NULL/i.test(part);
      return { name: colName, type, nullable };
    });
    this.tables.set(name, { name, columns: cols, rows: [] });
    return { ok: true, message: `ok: hatched table '${name}' (${cols.length} columns)` };
  }

  private addInto(sql: string): ShrimpExecResult {
    const m = sql.match(
      /^ADD\s+INTO\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*VALUES\s*([\s\S]+)$/i,
    );
    if (!m) return { ok: false, message: "error: bad ADD INTO syntax" };
    const name = m[1].toLowerCase();
    const table = this.tables.get(name);
    if (!table) return { ok: false, message: `error: unknown table '${name}'` };
    const cols = splitCsv(m[2]).map((c) => c.trim().toLowerCase());
    const valuesBody = m[3].trim();
    const tuples: string[] = [];
    let depth = 0;
    let start = -1;
    for (let i = 0; i < valuesBody.length; i++) {
      const c = valuesBody[i];
      if (c === "(") {
        if (depth === 0) start = i + 1;
        depth++;
      } else if (c === ")") {
        depth--;
        if (depth === 0 && start >= 0) {
          tuples.push(valuesBody.slice(start, i));
          start = -1;
        }
      }
    }
    let n = 0;
    for (const tuple of tuples) {
      const vals = splitCsv(tuple).map(parseLiteral);
      if (vals.length !== cols.length) {
        return { ok: false, message: "error: column/value arity mismatch" };
      }
      const row: Record<string, ShrimpValue> = {};
      cols.forEach((c, i) => {
        row[c] = vals[i];
      });
      table.rows.push(row);
      n++;
    }
    return { ok: true, message: `ok: added ${n} row${n === 1 ? "" : "s"} into '${name}'` };
  }

  private bringme(sql: string): ShrimpExecResult {
    const unique = /^BRINGME\s+UNIQUE\b/i.test(sql);
    let rest = sql.replace(/^BRINGME\s+(UNIQUE\s+)?/i, "");

    const limitM = rest.match(/\bLIMIT\s+(\d+)\s*$/i);
    let limit: number | null = null;
    if (limitM) {
      limit = Number(limitM[1]);
      rest = rest.slice(0, limitM.index).trim();
    }

    const sortM = rest.match(/\bSORT\s+BY\s+([\s\S]+)$/i);
    let sortSpec: { key: string; desc: boolean } | null = null;
    if (sortM) {
      const raw = sortM[1].trim();
      const desc = /\bDESC\b/i.test(raw);
      const key = raw.replace(/\s+(ASC|DESC)\s*$/i, "").trim();
      sortSpec = { key, desc };
      rest = rest.slice(0, sortM.index).trim();
    }

    const havingM = rest.match(/\bHAVING\s+([\s\S]+)$/i);
    let having: string | null = null;
    if (havingM) {
      having = havingM[1].trim();
      rest = rest.slice(0, havingM.index).trim();
    }

    const groupM = rest.match(/\bGROUP\s+BY\s+([\s\S]+)$/i);
    let groupBy: string[] = [];
    if (groupM) {
      groupBy = splitCsv(groupM[1]).map((s) => s.trim());
      rest = rest.slice(0, groupM.index).trim();
    }

    const whereM = rest.match(/\bWHERE\s+([\s\S]+)$/i);
    let where: string | null = null;
    if (whereM) {
      where = whereM[1].trim();
      rest = rest.slice(0, whereM.index).trim();
    }

    const joinM = rest.match(
      /\b(?:(LEFT|INNER|RIGHT|CROSS)\s+)?GLUE\s+WITH\s+([A-Za-z_][\w]*)(?:\s+ON\s+([\s\S]+))?$/i,
    );
    let joinType: "inner" | "left" | "cross" | null = null;
    let joinTable: string | null = null;
    let joinOn: string | null = null;
    if (joinM) {
      const jt = (joinM[1] || "INNER").toUpperCase();
      joinType = jt === "LEFT" ? "left" : jt === "CROSS" ? "cross" : "inner";
      joinTable = joinM[2].toLowerCase();
      joinOn = joinM[3]?.trim() ?? null;
      rest = rest.slice(0, joinM.index).trim();
    }

    const fromM = rest.match(/^(.*?)\s+FROM\s+([A-Za-z_][\w]*)$/i);
    if (!fromM) return { ok: false, message: "error: expected BRINGME … FROM table" };
    const selectList = fromM[1].trim();
    const leftName = fromM[2].toLowerCase();
    const left = this.tables.get(leftName);
    if (!left) return { ok: false, message: `error: unknown table '${leftName}'` };

    let working: Record<string, ShrimpValue>[] = left.rows.map((r) => {
      const out: Record<string, ShrimpValue> = {};
      for (const [k, v] of Object.entries(r)) {
        out[k] = v;
        out[`${leftName}.${k}`] = v;
      }
      return out;
    });

    if (joinTable) {
      const right = this.tables.get(joinTable);
      if (!right) return { ok: false, message: `error: unknown table '${joinTable}'` };
      const joined: Record<string, ShrimpValue>[] = [];
      if (joinType === "cross") {
        for (const L of working) {
          for (const R of right.rows) {
            const row = { ...L };
            for (const [k, v] of Object.entries(R)) {
              row[k] = v;
              row[`${joinTable}.${k}`] = v;
            }
            joined.push(row);
          }
        }
      } else {
        const rightMatched = new Set<number>();
        for (const L of working) {
          let matched = false;
          right.rows.forEach((R, ri) => {
            const row: Record<string, ShrimpValue> = { ...L };
            for (const [k, v] of Object.entries(R)) {
              row[k] = v;
              row[`${joinTable}.${k}`] = v;
            }
            const ok = joinOn ? this.evalPredicate(joinOn, row) : true;
            if (ok === true) {
              joined.push(row);
              rightMatched.add(ri);
              matched = true;
            }
          });
          if (!matched && joinType === "left") {
            const row: Record<string, ShrimpValue> = { ...L };
            for (const c of right.columns) {
              row[c.name] = null;
              row[`${joinTable}.${c.name}`] = null;
            }
            joined.push(row);
          }
        }
        if (joinType === "inner" || joinType === "left") {
          /* already handled */
        }
      }
      working = joined;
    }

    if (where) {
      working = working.filter((row) => this.evalPredicate(where!, row) === true);
    }

    if (groupBy.length > 0 || /COUNT\s*\(/i.test(selectList)) {
      return this.aggregate(selectList, working, groupBy, having, unique, limit);
    }

    if (sortSpec) {
      working = [...working].sort((a, b) => {
        const va = getField(a, sortSpec!.key);
        const vb = getField(b, sortSpec!.key);
        const c = cmp(va, vb);
        return sortSpec!.desc ? -c : c;
      });
    }

    let columns: string[];
    let projected: ShrimpValue[][];

    if (selectList.trim() === "*") {
      columns = left.columns.map((c) => c.name);
      if (joinTable) {
        const right = this.tables.get(joinTable)!;
        columns = [
          ...left.columns.map((c) => `${leftName}.${c.name}`),
          ...right.columns.map((c) => `${joinTable}.${c.name}`),
        ];
      }
      projected = working.map((row) => columns.map((c) => getField(row, c)));
    } else {
      const items = splitCsv(selectList).map((item) => {
        const asM = item.match(/^(.*?)\s+AS\s+([A-Za-z_][\w]*)$/i);
        if (asM) return { expr: asM[1].trim(), alias: asM[2] };
        return { expr: item.trim(), alias: item.trim().includes(".") ? item.trim().split(".").pop()! : item.trim() };
      });
      columns = items.map((i) => i.alias);
      projected = working.map((row) => items.map((i) => getField(row, i.expr)));
    }

    if (unique) {
      const seen = new Set<string>();
      projected = projected.filter((r) => {
        const key = JSON.stringify(r);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    if (limit != null) projected = projected.slice(0, limit);

    return {
      ok: true,
      message: `${projected.length} row${projected.length === 1 ? "" : "s"}`,
      query: { columns, rows: projected },
    };
  }

  private aggregate(
    selectList: string,
    rows: Record<string, ShrimpValue>[],
    groupBy: string[],
    having: string | null,
    unique: boolean,
    limit: number | null,
  ): ShrimpExecResult {
    const items = splitCsv(selectList).map((item) => {
      const asM = item.match(/^(.*?)\s+AS\s+([A-Za-z_][\w]*)$/i);
      if (asM) return { expr: asM[1].trim(), alias: asM[2] };
      return {
        expr: item.trim(),
        alias: /COUNT\s*\(/i.test(item)
          ? "COUNT"
          : item.trim().includes(".")
            ? item.trim().split(".").pop()!
            : item.trim(),
      };
    });

    const groups = new Map<string, Record<string, ShrimpValue>[]>();
    if (groupBy.length === 0) {
      groups.set("{}", rows);
    } else {
      for (const row of rows) {
        const key = JSON.stringify(groupBy.map((g) => getField(row, g)));
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(row);
      }
    }

    const outRows: ShrimpValue[][] = [];
    const columns = items.map((i) => i.alias);

    for (const groupRows of groups.values()) {
      const sample = groupRows[0] ?? {};
      const values = items.map(({ expr }) => {
        const countM = expr.match(/^COUNT\s*\(\s*(\*|[A-Za-z_][\w.]*)\s*\)$/i);
        if (countM) {
          const arg = countM[1];
          if (arg === "*") return groupRows.length;
          return groupRows.filter((r) => getField(r, arg) !== null).length;
        }
        return getField(sample, expr);
      });

      if (having) {
        const havingRow: Record<string, ShrimpValue> = {};
        items.forEach((it, i) => {
          havingRow[it.alias] = values[i];
          havingRow[it.expr] = values[i];
        });
        groupBy.forEach((g) => {
          havingRow[g] = getField(sample, g);
        });
        const hm = having.match(/COUNT\s*\(\s*\*\s*\)\s*>\s*(\d+)/i);
        if (hm) {
          if (!(groupRows.length > Number(hm[1]))) continue;
        } else if (this.evalPredicate(having, havingRow) !== true) {
          continue;
        }
      }

      outRows.push(values);
    }

    let finalRows = outRows;
    if (unique) {
      const seen = new Set<string>();
      finalRows = finalRows.filter((r) => {
        const k = JSON.stringify(r);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
    if (limit != null) finalRows = finalRows.slice(0, limit);

    return {
      ok: true,
      message: `${finalRows.length} row${finalRows.length === 1 ? "" : "s"}`,
      query: { columns, rows: finalRows },
    };
  }

  private evalPredicate(expr: string, row: Record<string, ShrimpValue>): boolean | null {
    const andParts = expr.split(/\s+AND\s+/i);
    if (andParts.length > 1) {
      let unknown = false;
      for (const p of andParts) {
        const v = this.evalPredicate(p.trim(), row);
        if (v === false) return false;
        if (v === null) unknown = true;
      }
      return unknown ? null : true;
    }
    const m = expr.match(/^([A-Za-z_][\w.]*)\s*(=|<>|!=|<=|>=|<|>)\s*(.+)$/);
    if (!m) return false;
    const left = getField(row, m[1]);
    const right = parseLiteral(m[3]);
    return evalSimple(left, m[2], right);
  }
}

export function formatQueryTable(q: ShrimpQueryResult): string {
  const header = q.columns.join(" | ");
  const sep = q.columns.map((c) => "-".repeat(Math.max(3, c.length))).join("-+-");
  const body = q.rows
    .map((r) =>
      r
        .map((v) => {
          if (v === null) return "NULL";
          if (typeof v === "boolean") return v ? "TRUE" : "FALSE";
          return String(v);
        })
        .join(" | "),
    )
    .join("\n");
  return `${header}\n${sep}\n${body || "(empty)"}`;
}
