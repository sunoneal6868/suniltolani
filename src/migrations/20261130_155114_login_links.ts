import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "login_links" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"token_hash" varchar NOT NULL,
  	"user_id" integer,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"used_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "login_links_id" integer;
  ALTER TABLE "login_links" ADD CONSTRAINT "login_links_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  CREATE UNIQUE INDEX "login_links_token_hash_idx" ON "login_links" USING btree ("token_hash");
  CREATE INDEX "login_links_user_idx" ON "login_links" USING btree ("user_id");
  CREATE INDEX "login_links_updated_at_idx" ON "login_links" USING btree ("updated_at");
  CREATE INDEX "login_links_created_at_idx" ON "login_links" USING btree ("created_at");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_login_links_fk" FOREIGN KEY ("login_links_id") REFERENCES "public"."login_links"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_login_links_id_idx" ON "payload_locked_documents_rels" USING btree ("login_links_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "login_links" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "login_links" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_login_links_fk";
  
  DROP INDEX "payload_locked_documents_rels_login_links_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "login_links_id";`)
}
