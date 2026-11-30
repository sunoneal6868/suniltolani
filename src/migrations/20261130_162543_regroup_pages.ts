import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_page_fields_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__page_fields_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_page_media_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__page_media_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_page_writing_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__page_writing_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_page_work_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__page_work_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_page_know_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__page_know_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_headings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__headings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_links_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__links_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "page_fields_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "page_fields" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"_status" "enum_page_fields_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_page_fields_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_fields_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version__status" "enum__page_fields_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "page_media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lede" varchar,
  	"button_label" varchar,
  	"photo_id" integer,
  	"press_heading" varchar,
  	"_status" "enum_page_media_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_page_media_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar,
  	"version_lede" varchar,
  	"version_button_label" varchar,
  	"version_photo_id" integer,
  	"version_press_heading" varchar,
  	"version__status" "enum__page_media_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "page_writing_beliefs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "page_writing" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_status" "enum_page_writing_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_page_writing_v_version_beliefs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_writing_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar,
  	"version__status" "enum__page_writing_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "page_work_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"topics" varchar,
  	"button_label" varchar
  );
  
  CREATE TABLE "page_work" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_status" "enum_page_work_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_page_work_v_version_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"topics" varchar,
  	"button_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_page_work_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar,
  	"version__status" "enum__page_work_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "page_know" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"poster_label" varchar,
  	"poster_title" varchar,
  	"spotify_heading" varchar,
  	"photo_id" integer,
  	"follow_label" varchar,
  	"watch_label" varchar,
  	"consult_label" varchar,
  	"_status" "enum_page_know_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_page_know_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar,
  	"version_intro" varchar,
  	"version_poster_label" varchar,
  	"version_poster_title" varchar,
  	"version_spotify_heading" varchar,
  	"version_photo_id" integer,
  	"version_follow_label" varchar,
  	"version_watch_label" varchar,
  	"version_consult_label" varchar,
  	"version__status" "enum__page_know_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "headings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"voices_heading" varchar,
  	"voices_intro" varchar,
  	"in_action_show" boolean DEFAULT false,
  	"in_action_heading" varchar,
  	"in_action_intro" varchar,
  	"in_action_button_label" varchar,
  	"books_heading" varchar,
  	"books_intro" varchar,
  	"services_heading" varchar,
  	"services_intro" varchar,
  	"products_heading" varchar,
  	"products_intro" varchar,
  	"footer_line" varchar,
  	"_status" "enum_headings_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_headings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_voices_heading" varchar,
  	"version_voices_intro" varchar,
  	"version_in_action_show" boolean DEFAULT false,
  	"version_in_action_heading" varchar,
  	"version_in_action_intro" varchar,
  	"version_in_action_button_label" varchar,
  	"version_books_heading" varchar,
  	"version_books_intro" varchar,
  	"version_services_heading" varchar,
  	"version_services_intro" varchar,
  	"version_products_heading" varchar,
  	"version_products_intro" varchar,
  	"version_footer_line" varchar,
  	"version__status" "enum__headings_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "links_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "links_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "links_writing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "links" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"voices_label" varchar,
  	"voices_url" varchar,
  	"books_foot_label" varchar,
  	"books_foot_url" varchar,
  	"playlist_id" varchar,
  	"spotify_show_id" varchar,
  	"_status" "enum_links_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_links_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_links_v_version_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_links_v_version_writing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_links_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_voices_label" varchar,
  	"version_voices_url" varchar,
  	"version_books_foot_label" varchar,
  	"version_books_foot_url" varchar,
  	"version_playlist_id" varchar,
  	"version_spotify_show_id" varchar,
  	"version__status" "enum__links_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "page_fields_items" ADD CONSTRAINT "page_fields_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_fields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_fields_v_version_items" ADD CONSTRAINT "_page_fields_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_fields_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_media" ADD CONSTRAINT "page_media_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_page_media_v" ADD CONSTRAINT "_page_media_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "page_writing_beliefs" ADD CONSTRAINT "page_writing_beliefs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_writing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_writing_v_version_beliefs" ADD CONSTRAINT "_page_writing_v_version_beliefs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_writing_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_work_panels" ADD CONSTRAINT "page_work_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."page_work"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_page_work_v_version_panels" ADD CONSTRAINT "_page_work_v_version_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_page_work_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "page_know" ADD CONSTRAINT "page_know_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_page_know_v" ADD CONSTRAINT "_page_know_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "links_socials" ADD CONSTRAINT "links_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "links_media" ADD CONSTRAINT "links_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "links_writing" ADD CONSTRAINT "links_writing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_links_v_version_socials" ADD CONSTRAINT "_links_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_links_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_links_v_version_media" ADD CONSTRAINT "_links_v_version_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_links_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_links_v_version_writing" ADD CONSTRAINT "_links_v_version_writing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_links_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "page_fields_items_order_idx" ON "page_fields_items" USING btree ("_order");
  CREATE INDEX "page_fields_items_parent_id_idx" ON "page_fields_items" USING btree ("_parent_id");
  CREATE INDEX "page_fields__status_idx" ON "page_fields" USING btree ("_status");
  CREATE INDEX "_page_fields_v_version_items_order_idx" ON "_page_fields_v_version_items" USING btree ("_order");
  CREATE INDEX "_page_fields_v_version_items_parent_id_idx" ON "_page_fields_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_page_fields_v_version_version__status_idx" ON "_page_fields_v" USING btree ("version__status");
  CREATE INDEX "_page_fields_v_created_at_idx" ON "_page_fields_v" USING btree ("created_at");
  CREATE INDEX "_page_fields_v_updated_at_idx" ON "_page_fields_v" USING btree ("updated_at");
  CREATE INDEX "_page_fields_v_latest_idx" ON "_page_fields_v" USING btree ("latest");
  CREATE INDEX "_page_fields_v_autosave_idx" ON "_page_fields_v" USING btree ("autosave");
  CREATE INDEX "page_media_photo_idx" ON "page_media" USING btree ("photo_id");
  CREATE INDEX "page_media__status_idx" ON "page_media" USING btree ("_status");
  CREATE INDEX "_page_media_v_version_version_photo_idx" ON "_page_media_v" USING btree ("version_photo_id");
  CREATE INDEX "_page_media_v_version_version__status_idx" ON "_page_media_v" USING btree ("version__status");
  CREATE INDEX "_page_media_v_created_at_idx" ON "_page_media_v" USING btree ("created_at");
  CREATE INDEX "_page_media_v_updated_at_idx" ON "_page_media_v" USING btree ("updated_at");
  CREATE INDEX "_page_media_v_latest_idx" ON "_page_media_v" USING btree ("latest");
  CREATE INDEX "_page_media_v_autosave_idx" ON "_page_media_v" USING btree ("autosave");
  CREATE INDEX "page_writing_beliefs_order_idx" ON "page_writing_beliefs" USING btree ("_order");
  CREATE INDEX "page_writing_beliefs_parent_id_idx" ON "page_writing_beliefs" USING btree ("_parent_id");
  CREATE INDEX "page_writing__status_idx" ON "page_writing" USING btree ("_status");
  CREATE INDEX "_page_writing_v_version_beliefs_order_idx" ON "_page_writing_v_version_beliefs" USING btree ("_order");
  CREATE INDEX "_page_writing_v_version_beliefs_parent_id_idx" ON "_page_writing_v_version_beliefs" USING btree ("_parent_id");
  CREATE INDEX "_page_writing_v_version_version__status_idx" ON "_page_writing_v" USING btree ("version__status");
  CREATE INDEX "_page_writing_v_created_at_idx" ON "_page_writing_v" USING btree ("created_at");
  CREATE INDEX "_page_writing_v_updated_at_idx" ON "_page_writing_v" USING btree ("updated_at");
  CREATE INDEX "_page_writing_v_latest_idx" ON "_page_writing_v" USING btree ("latest");
  CREATE INDEX "_page_writing_v_autosave_idx" ON "_page_writing_v" USING btree ("autosave");
  CREATE INDEX "page_work_panels_order_idx" ON "page_work_panels" USING btree ("_order");
  CREATE INDEX "page_work_panels_parent_id_idx" ON "page_work_panels" USING btree ("_parent_id");
  CREATE INDEX "page_work__status_idx" ON "page_work" USING btree ("_status");
  CREATE INDEX "_page_work_v_version_panels_order_idx" ON "_page_work_v_version_panels" USING btree ("_order");
  CREATE INDEX "_page_work_v_version_panels_parent_id_idx" ON "_page_work_v_version_panels" USING btree ("_parent_id");
  CREATE INDEX "_page_work_v_version_version__status_idx" ON "_page_work_v" USING btree ("version__status");
  CREATE INDEX "_page_work_v_created_at_idx" ON "_page_work_v" USING btree ("created_at");
  CREATE INDEX "_page_work_v_updated_at_idx" ON "_page_work_v" USING btree ("updated_at");
  CREATE INDEX "_page_work_v_latest_idx" ON "_page_work_v" USING btree ("latest");
  CREATE INDEX "_page_work_v_autosave_idx" ON "_page_work_v" USING btree ("autosave");
  CREATE INDEX "page_know_photo_idx" ON "page_know" USING btree ("photo_id");
  CREATE INDEX "page_know__status_idx" ON "page_know" USING btree ("_status");
  CREATE INDEX "_page_know_v_version_version_photo_idx" ON "_page_know_v" USING btree ("version_photo_id");
  CREATE INDEX "_page_know_v_version_version__status_idx" ON "_page_know_v" USING btree ("version__status");
  CREATE INDEX "_page_know_v_created_at_idx" ON "_page_know_v" USING btree ("created_at");
  CREATE INDEX "_page_know_v_updated_at_idx" ON "_page_know_v" USING btree ("updated_at");
  CREATE INDEX "_page_know_v_latest_idx" ON "_page_know_v" USING btree ("latest");
  CREATE INDEX "_page_know_v_autosave_idx" ON "_page_know_v" USING btree ("autosave");
  CREATE INDEX "headings__status_idx" ON "headings" USING btree ("_status");
  CREATE INDEX "_headings_v_version_version__status_idx" ON "_headings_v" USING btree ("version__status");
  CREATE INDEX "_headings_v_created_at_idx" ON "_headings_v" USING btree ("created_at");
  CREATE INDEX "_headings_v_updated_at_idx" ON "_headings_v" USING btree ("updated_at");
  CREATE INDEX "_headings_v_latest_idx" ON "_headings_v" USING btree ("latest");
  CREATE INDEX "_headings_v_autosave_idx" ON "_headings_v" USING btree ("autosave");
  CREATE INDEX "links_socials_order_idx" ON "links_socials" USING btree ("_order");
  CREATE INDEX "links_socials_parent_id_idx" ON "links_socials" USING btree ("_parent_id");
  CREATE INDEX "links_media_order_idx" ON "links_media" USING btree ("_order");
  CREATE INDEX "links_media_parent_id_idx" ON "links_media" USING btree ("_parent_id");
  CREATE INDEX "links_writing_order_idx" ON "links_writing" USING btree ("_order");
  CREATE INDEX "links_writing_parent_id_idx" ON "links_writing" USING btree ("_parent_id");
  CREATE INDEX "links__status_idx" ON "links" USING btree ("_status");
  CREATE INDEX "_links_v_version_socials_order_idx" ON "_links_v_version_socials" USING btree ("_order");
  CREATE INDEX "_links_v_version_socials_parent_id_idx" ON "_links_v_version_socials" USING btree ("_parent_id");
  CREATE INDEX "_links_v_version_media_order_idx" ON "_links_v_version_media" USING btree ("_order");
  CREATE INDEX "_links_v_version_media_parent_id_idx" ON "_links_v_version_media" USING btree ("_parent_id");
  CREATE INDEX "_links_v_version_writing_order_idx" ON "_links_v_version_writing" USING btree ("_order");
  CREATE INDEX "_links_v_version_writing_parent_id_idx" ON "_links_v_version_writing" USING btree ("_parent_id");
  CREATE INDEX "_links_v_version_version__status_idx" ON "_links_v" USING btree ("version__status");
  CREATE INDEX "_links_v_created_at_idx" ON "_links_v" USING btree ("created_at");
  CREATE INDEX "_links_v_updated_at_idx" ON "_links_v" USING btree ("updated_at");
  CREATE INDEX "_links_v_latest_idx" ON "_links_v" USING btree ("latest");
  CREATE INDEX "_links_v_autosave_idx" ON "_links_v" USING btree ("autosave");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "page_fields_items" CASCADE;
  DROP TABLE "page_fields" CASCADE;
  DROP TABLE "_page_fields_v_version_items" CASCADE;
  DROP TABLE "_page_fields_v" CASCADE;
  DROP TABLE "page_media" CASCADE;
  DROP TABLE "_page_media_v" CASCADE;
  DROP TABLE "page_writing_beliefs" CASCADE;
  DROP TABLE "page_writing" CASCADE;
  DROP TABLE "_page_writing_v_version_beliefs" CASCADE;
  DROP TABLE "_page_writing_v" CASCADE;
  DROP TABLE "page_work_panels" CASCADE;
  DROP TABLE "page_work" CASCADE;
  DROP TABLE "_page_work_v_version_panels" CASCADE;
  DROP TABLE "_page_work_v" CASCADE;
  DROP TABLE "page_know" CASCADE;
  DROP TABLE "_page_know_v" CASCADE;
  DROP TABLE "headings" CASCADE;
  DROP TABLE "_headings_v" CASCADE;
  DROP TABLE "links_socials" CASCADE;
  DROP TABLE "links_media" CASCADE;
  DROP TABLE "links_writing" CASCADE;
  DROP TABLE "links" CASCADE;
  DROP TABLE "_links_v_version_socials" CASCADE;
  DROP TABLE "_links_v_version_media" CASCADE;
  DROP TABLE "_links_v_version_writing" CASCADE;
  DROP TABLE "_links_v" CASCADE;
  DROP TYPE "public"."enum_page_fields_status";
  DROP TYPE "public"."enum__page_fields_v_version_status";
  DROP TYPE "public"."enum_page_media_status";
  DROP TYPE "public"."enum__page_media_v_version_status";
  DROP TYPE "public"."enum_page_writing_status";
  DROP TYPE "public"."enum__page_writing_v_version_status";
  DROP TYPE "public"."enum_page_work_status";
  DROP TYPE "public"."enum__page_work_v_version_status";
  DROP TYPE "public"."enum_page_know_status";
  DROP TYPE "public"."enum__page_know_v_version_status";
  DROP TYPE "public"."enum_headings_status";
  DROP TYPE "public"."enum__headings_v_version_status";
  DROP TYPE "public"."enum_links_status";
  DROP TYPE "public"."enum__links_v_version_status";`)
}
