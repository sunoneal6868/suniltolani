import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Content change, no schema change: the hero portrait file was replaced with a 1199 x 1312 photo.
 * The page writes the photo's size into the HTML, so the stored size follows the new file.
 * Only the original upload still holding the old size changes.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "media" SET "width" = 1199, "height" = 1312 WHERE "original_asset" = 'portrait.jpg' AND "width" = 1536 AND "height" = 1229;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  UPDATE "media" SET "width" = 1536, "height" = 1229 WHERE "original_asset" = 'portrait.jpg' AND "width" = 1199 AND "height" = 1312;`)
}
