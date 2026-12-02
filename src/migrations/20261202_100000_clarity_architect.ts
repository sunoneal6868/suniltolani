import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Content change, no schema change: "Mindset Hacker" becomes "Clarity Architect" everywhere in the content,
 * saved versions included, so the Studio and any restored version show the new name.
 * Every text column of the content tables is checked, so the phrase is caught in whichever field it was typed.
 * Only text that contains the phrase changes. System tables (accounts, sign-in links, settings) are left alone.
 * "Mindset *Hacker.*" is the emphasised form a heading uses.
 */
const rename = (pairs: [string, string][], match: string) => {
  const replaced = pairs.reduce((expr, [from, to]) => `replace(${expr}, '${from}', '${to}')`, '%I')
  return sql.raw(`
DO $$
DECLARE col record;
BEGIN
  FOR col IN
    SELECT c.table_name, c.column_name
    FROM information_schema.columns c
    JOIN information_schema.tables t
      ON t.table_schema = c.table_schema AND t.table_name = c.table_name AND t.table_type = 'BASE TABLE'
    WHERE c.table_schema = current_schema()
      AND c.data_type IN ('character varying', 'text')
      AND c.table_name NOT LIKE 'payload\\_%'
      AND c.table_name NOT LIKE 'users%'
      AND c.table_name NOT LIKE 'login\\_links%'
  LOOP
    EXECUTE format('UPDATE %I SET %I = ${replaced.replace(/'/g, "''")} WHERE %I LIKE ''${match.replace(/%/g, '%%')}''',
      col.table_name, col.column_name, col.column_name, col.column_name);
  END LOOP;
END $$;`)
}

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(rename([['Mindset *Hacker.*', 'Clarity *Architect.*'], ['Mindset Hacker', 'Clarity Architect']], '%Mindset%Hacker%'))
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(rename([['Clarity *Architect.*', 'Mindset *Hacker.*'], ['Clarity Architect', 'Mindset Hacker']], '%Clarity%Architect%'))
}
