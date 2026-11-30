import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "sections_areas_items" CASCADE;
  DROP TABLE "sections_media_links" CASCADE;
  DROP TABLE "sections_writing_beliefs" CASCADE;
  DROP TABLE "sections_writing_links" CASCADE;
  DROP TABLE "sections_work_panels" CASCADE;
  DROP TABLE "sections" CASCADE;
  DROP TABLE "_sections_v_version_areas_items" CASCADE;
  DROP TABLE "_sections_v_version_media_links" CASCADE;
  DROP TABLE "_sections_v_version_writing_beliefs" CASCADE;
  DROP TABLE "_sections_v_version_writing_links" CASCADE;
  DROP TABLE "_sections_v_version_work_panels" CASCADE;
  DROP TABLE "_sections_v" CASCADE;
  DROP TABLE "site_socials" CASCADE;
  DROP TABLE "_site_v_version_socials" CASCADE;
  ALTER TABLE "site" DROP COLUMN "footer_line";
  ALTER TABLE "_site_v" DROP COLUMN "version_footer_line";
  DROP TYPE "public"."enum_sections_status";
  DROP TYPE "public"."enum__sections_v_version_status";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_sections_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__sections_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "sections_areas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "sections_media_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "sections_writing_beliefs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "sections_writing_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "sections_work_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"topics" varchar,
  	"button_label" varchar
  );
  
  CREATE TABLE "sections" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"areas_heading" varchar,
  	"areas_intro" varchar,
  	"voices_heading" varchar,
  	"voices_intro" varchar,
  	"voices_link_label" varchar,
  	"voices_link_url" varchar,
  	"in_action_show" boolean DEFAULT false,
  	"in_action_heading" varchar,
  	"in_action_intro" varchar,
  	"in_action_button_label" varchar,
  	"books_heading" varchar,
  	"books_intro" varchar,
  	"books_foot_link_label" varchar,
  	"books_foot_link_url" varchar,
  	"services_heading" varchar,
  	"services_intro" varchar,
  	"products_heading" varchar,
  	"products_intro" varchar,
  	"media_heading" varchar,
  	"media_lede" varchar,
  	"media_button_label" varchar,
  	"media_photo_id" integer,
  	"media_press_heading" varchar,
  	"writing_heading" varchar,
  	"work_heading" varchar,
  	"know_heading" varchar,
  	"know_intro" varchar,
  	"know_poster_label" varchar,
  	"know_poster_title" varchar,
  	"know_playlist_id" varchar,
  	"know_spotify_show_id" varchar,
  	"know_spotify_heading" varchar,
  	"know_photo_id" integer,
  	"know_follow_label" varchar,
  	"know_watch_label" varchar,
  	"know_consult_label" varchar,
  	"_status" "enum_sections_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_sections_v_version_areas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sections_v_version_media_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sections_v_version_writing_beliefs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sections_v_version_writing_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sections_v_version_work_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"topics" varchar,
  	"button_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_sections_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_areas_heading" varchar,
  	"version_areas_intro" varchar,
  	"version_voices_heading" varchar,
  	"version_voices_intro" varchar,
  	"version_voices_link_label" varchar,
  	"version_voices_link_url" varchar,
  	"version_in_action_show" boolean DEFAULT false,
  	"version_in_action_heading" varchar,
  	"version_in_action_intro" varchar,
  	"version_in_action_button_label" varchar,
  	"version_books_heading" varchar,
  	"version_books_intro" varchar,
  	"version_books_foot_link_label" varchar,
  	"version_books_foot_link_url" varchar,
  	"version_services_heading" varchar,
  	"version_services_intro" varchar,
  	"version_products_heading" varchar,
  	"version_products_intro" varchar,
  	"version_media_heading" varchar,
  	"version_media_lede" varchar,
  	"version_media_button_label" varchar,
  	"version_media_photo_id" integer,
  	"version_media_press_heading" varchar,
  	"version_writing_heading" varchar,
  	"version_work_heading" varchar,
  	"version_know_heading" varchar,
  	"version_know_intro" varchar,
  	"version_know_poster_label" varchar,
  	"version_know_poster_title" varchar,
  	"version_know_playlist_id" varchar,
  	"version_know_spotify_show_id" varchar,
  	"version_know_spotify_heading" varchar,
  	"version_know_photo_id" integer,
  	"version_know_follow_label" varchar,
  	"version_know_watch_label" varchar,
  	"version_know_consult_label" varchar,
  	"version__status" "enum__sections_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "site_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "_site_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "site" ADD COLUMN "footer_line" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_footer_line" varchar;
  ALTER TABLE "sections_areas_items" ADD CONSTRAINT "sections_areas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sections_media_links" ADD CONSTRAINT "sections_media_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sections_writing_beliefs" ADD CONSTRAINT "sections_writing_beliefs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sections_writing_links" ADD CONSTRAINT "sections_writing_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sections_work_panels" ADD CONSTRAINT "sections_work_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sections" ADD CONSTRAINT "sections_media_photo_id_media_id_fk" FOREIGN KEY ("media_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "sections" ADD CONSTRAINT "sections_know_photo_id_media_id_fk" FOREIGN KEY ("know_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sections_v_version_areas_items" ADD CONSTRAINT "_sections_v_version_areas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sections_v_version_media_links" ADD CONSTRAINT "_sections_v_version_media_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sections_v_version_writing_beliefs" ADD CONSTRAINT "_sections_v_version_writing_beliefs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sections_v_version_writing_links" ADD CONSTRAINT "_sections_v_version_writing_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sections_v_version_work_panels" ADD CONSTRAINT "_sections_v_version_work_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_sections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sections_v" ADD CONSTRAINT "_sections_v_version_media_photo_id_media_id_fk" FOREIGN KEY ("version_media_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sections_v" ADD CONSTRAINT "_sections_v_version_know_photo_id_media_id_fk" FOREIGN KEY ("version_know_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_socials" ADD CONSTRAINT "site_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_socials" ADD CONSTRAINT "_site_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "sections_areas_items_order_idx" ON "sections_areas_items" USING btree ("_order");
  CREATE INDEX "sections_areas_items_parent_id_idx" ON "sections_areas_items" USING btree ("_parent_id");
  CREATE INDEX "sections_media_links_order_idx" ON "sections_media_links" USING btree ("_order");
  CREATE INDEX "sections_media_links_parent_id_idx" ON "sections_media_links" USING btree ("_parent_id");
  CREATE INDEX "sections_writing_beliefs_order_idx" ON "sections_writing_beliefs" USING btree ("_order");
  CREATE INDEX "sections_writing_beliefs_parent_id_idx" ON "sections_writing_beliefs" USING btree ("_parent_id");
  CREATE INDEX "sections_writing_links_order_idx" ON "sections_writing_links" USING btree ("_order");
  CREATE INDEX "sections_writing_links_parent_id_idx" ON "sections_writing_links" USING btree ("_parent_id");
  CREATE INDEX "sections_work_panels_order_idx" ON "sections_work_panels" USING btree ("_order");
  CREATE INDEX "sections_work_panels_parent_id_idx" ON "sections_work_panels" USING btree ("_parent_id");
  CREATE INDEX "sections_media_media_photo_idx" ON "sections" USING btree ("media_photo_id");
  CREATE INDEX "sections_know_know_photo_idx" ON "sections" USING btree ("know_photo_id");
  CREATE INDEX "sections__status_idx" ON "sections" USING btree ("_status");
  CREATE INDEX "_sections_v_version_areas_items_order_idx" ON "_sections_v_version_areas_items" USING btree ("_order");
  CREATE INDEX "_sections_v_version_areas_items_parent_id_idx" ON "_sections_v_version_areas_items" USING btree ("_parent_id");
  CREATE INDEX "_sections_v_version_media_links_order_idx" ON "_sections_v_version_media_links" USING btree ("_order");
  CREATE INDEX "_sections_v_version_media_links_parent_id_idx" ON "_sections_v_version_media_links" USING btree ("_parent_id");
  CREATE INDEX "_sections_v_version_writing_beliefs_order_idx" ON "_sections_v_version_writing_beliefs" USING btree ("_order");
  CREATE INDEX "_sections_v_version_writing_beliefs_parent_id_idx" ON "_sections_v_version_writing_beliefs" USING btree ("_parent_id");
  CREATE INDEX "_sections_v_version_writing_links_order_idx" ON "_sections_v_version_writing_links" USING btree ("_order");
  CREATE INDEX "_sections_v_version_writing_links_parent_id_idx" ON "_sections_v_version_writing_links" USING btree ("_parent_id");
  CREATE INDEX "_sections_v_version_work_panels_order_idx" ON "_sections_v_version_work_panels" USING btree ("_order");
  CREATE INDEX "_sections_v_version_work_panels_parent_id_idx" ON "_sections_v_version_work_panels" USING btree ("_parent_id");
  CREATE INDEX "_sections_v_version_media_version_media_photo_idx" ON "_sections_v" USING btree ("version_media_photo_id");
  CREATE INDEX "_sections_v_version_know_version_know_photo_idx" ON "_sections_v" USING btree ("version_know_photo_id");
  CREATE INDEX "_sections_v_version_version__status_idx" ON "_sections_v" USING btree ("version__status");
  CREATE INDEX "_sections_v_created_at_idx" ON "_sections_v" USING btree ("created_at");
  CREATE INDEX "_sections_v_updated_at_idx" ON "_sections_v" USING btree ("updated_at");
  CREATE INDEX "_sections_v_latest_idx" ON "_sections_v" USING btree ("latest");
  CREATE INDEX "_sections_v_autosave_idx" ON "_sections_v" USING btree ("autosave");
  CREATE INDEX "site_socials_order_idx" ON "site_socials" USING btree ("_order");
  CREATE INDEX "site_socials_parent_id_idx" ON "site_socials" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_socials_order_idx" ON "_site_v_version_socials" USING btree ("_order");
  CREATE INDEX "_site_v_version_socials_parent_id_idx" ON "_site_v_version_socials" USING btree ("_parent_id");`)
}
