import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Content change, no schema change: the large word behind the homepage photo becomes "Clarity Architect".
 * Only rows still holding the old word change, so an edit made in the Studio is never overwritten.
 * The latest version is updated too, so the Studio shows the new word and a later publish keeps it.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "home" SET "hero_word" = 'Clarity Architect' WHERE "hero_word" = 'Mindset Hacker';
  UPDATE "_home_v" SET "version_hero_word" = 'Clarity Architect' WHERE "latest" = true AND "version_hero_word" = 'Mindset Hacker';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "home" SET "hero_word" = 'Mindset Hacker' WHERE "hero_word" = 'Clarity Architect';
  UPDATE "_home_v" SET "version_hero_word" = 'Mindset Hacker' WHERE "latest" = true AND "version_hero_word" = 'Clarity Architect';`)
}
