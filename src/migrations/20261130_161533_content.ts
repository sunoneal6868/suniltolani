import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_testimonials_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonials_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_books_lang" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum_books_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__books_v_version_lang" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum__books_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_ventures_kind" AS ENUM('service', 'product');
  CREATE TYPE "public"."enum_ventures_look" AS ENUM('logo', 'sukha', 'kinerja', 'photo', 'word');
  CREATE TYPE "public"."enum_ventures_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ventures_v_version_kind" AS ENUM('service', 'product');
  CREATE TYPE "public"."enum__ventures_v_version_look" AS ENUM('logo', 'sukha', 'kinerja', 'photo', 'word');
  CREATE TYPE "public"."enum__ventures_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_press_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__press_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_essays_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__essays_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_gallery_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__gallery_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_home_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__home_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_profile_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__profile_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_sections_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__sections_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_engage_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__engage_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_navigation_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__navigation_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_site_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__site_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"relation" varchar,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_testimonials_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_testimonials_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_quote" varchar,
  	"version_name" varchar,
  	"version_role" varchar,
  	"version_relation" varchar,
  	"version_order" numeric DEFAULT 10,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__testimonials_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "books_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "books" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"lang" "enum_books_lang" DEFAULT 'id',
  	"cover_id" integer,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_books_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_books_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_books_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_lang" "enum__books_v_version_lang" DEFAULT 'id',
  	"version_cover_id" integer,
  	"version_featured" boolean DEFAULT false,
  	"version_order" numeric DEFAULT 10,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__books_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "ventures" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum_ventures_kind" DEFAULT 'product',
  	"name" varchar,
  	"role" varchar,
  	"description" varchar,
  	"url" varchar,
  	"look" "enum_ventures_look" DEFAULT 'logo',
  	"logo_id" integer,
  	"wordmark_tagline" varchar,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_ventures_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_ventures_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_kind" "enum__ventures_v_version_kind" DEFAULT 'product',
  	"version_name" varchar,
  	"version_role" varchar,
  	"version_description" varchar,
  	"version_url" varchar,
  	"version_look" "enum__ventures_v_version_look" DEFAULT 'logo',
  	"version_logo_id" integer,
  	"version_wordmark_tagline" varchar,
  	"version_order" numeric DEFAULT 10,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__ventures_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "press" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_press_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_press_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_url" varchar,
  	"version_order" numeric DEFAULT 10,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__press_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "essays" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"url" varchar,
  	"category" varchar,
  	"date" timestamp(3) with time zone,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_essays_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_essays_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_url" varchar,
  	"version_category" varchar,
  	"version_date" timestamp(3) with time zone,
  	"version_order" numeric DEFAULT 10,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__essays_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "gallery" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"photo_id" integer,
  	"title" varchar,
  	"type" varchar,
  	"place" varchar,
  	"order" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_gallery_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_gallery_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_photo_id" integer,
  	"version_title" varchar,
  	"version_type" varchar,
  	"version_place" varchar,
  	"version_order" numeric DEFAULT 10,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__gallery_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "home_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "home_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar
  );
  
  CREATE TABLE "home_roles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"area" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "home_mirror_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"label" varchar,
  	"area" varchar
  );
  
  CREATE TABLE "home_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tagline" varchar,
  	"intro" varchar,
  	"proof" varchar,
  	"hero_word" varchar,
  	"portrait_id" integer,
  	"badge" varchar,
  	"roles_heading" varchar,
  	"roles_intro" varchar,
  	"mirror_heading" varchar,
  	"mirror_intro" varchar,
  	"_status" "enum_home_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_home_v_version_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_roles_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"area" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_mirror_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"label" varchar,
  	"area" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_name" varchar,
  	"version_tagline" varchar,
  	"version_intro" varchar,
  	"version_proof" varchar,
  	"version_hero_word" varchar,
  	"version_portrait_id" integer,
  	"version_badge" varchar,
  	"version_roles_heading" varchar,
  	"version_roles_intro" varchar,
  	"version_mirror_heading" varchar,
  	"version_mirror_intro" varchar,
  	"version__status" "enum__home_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "profile_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "profile_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "profile" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"lede" varchar,
  	"quote" varchar,
  	"signoff" varchar,
  	"certifications" varchar,
  	"photo_id" integer,
  	"_status" "enum_profile_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_profile_v_version_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_profile_v_version_values" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_profile_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_heading" varchar,
  	"version_lede" varchar,
  	"version_quote" varchar,
  	"version_signoff" varchar,
  	"version_certifications" varchar,
  	"version_photo_id" integer,
  	"version__status" "enum__profile_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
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
  
  CREATE TABLE "engage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"consult_dialog_title" varchar,
  	"consult_dialog_subtitle" varchar,
  	"consult_header" varchar,
  	"consult_opening" varchar,
  	"speak_dialog_title" varchar,
  	"speak_dialog_subtitle" varchar,
  	"speak_header" varchar,
  	"speak_opening" varchar,
  	"collaborate_dialog_title" varchar,
  	"collaborate_dialog_subtitle" varchar,
  	"collaborate_header" varchar,
  	"collaborate_opening" varchar,
  	"_status" "enum_engage_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_engage_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_consult_dialog_title" varchar,
  	"version_consult_dialog_subtitle" varchar,
  	"version_consult_header" varchar,
  	"version_consult_opening" varchar,
  	"version_speak_dialog_title" varchar,
  	"version_speak_dialog_subtitle" varchar,
  	"version_speak_header" varchar,
  	"version_speak_opening" varchar,
  	"version_collaborate_dialog_title" varchar,
  	"version_collaborate_dialog_subtitle" varchar,
  	"version_collaborate_header" varchar,
  	"version_collaborate_opening" varchar,
  	"version__status" "enum__engage_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_label" varchar,
  	"_status" "enum_navigation_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_navigation_v_version_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_cta_label" varchar,
  	"version__status" "enum__navigation_v_version_status" DEFAULT 'draft',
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
  
  CREATE TABLE "site" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"share_title" varchar,
  	"share_description" varchar,
  	"share_image_alt" varchar,
  	"share_image_id" integer,
  	"whatsapp" varchar,
  	"footer_line" varchar,
  	"_status" "enum_site_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_site_v_version_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"version_share_title" varchar,
  	"version_share_description" varchar,
  	"version_share_image_alt" varchar,
  	"version_share_image_id" integer,
  	"version_whatsapp" varchar,
  	"version_footer_line" varchar,
  	"version__status" "enum__site_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  ALTER TABLE "media" ADD COLUMN "original_asset" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "testimonials_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "books_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "ventures_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "press_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "essays_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "gallery_id" integer;
  ALTER TABLE "_testimonials_v" ADD CONSTRAINT "_testimonials_v_parent_id_testimonials_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonials"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "books_links" ADD CONSTRAINT "books_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "books" ADD CONSTRAINT "books_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v_version_links" ADD CONSTRAINT "_books_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_books_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_parent_id_books_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."books"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_books_v" ADD CONSTRAINT "_books_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ventures" ADD CONSTRAINT "ventures_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ventures_v" ADD CONSTRAINT "_ventures_v_parent_id_ventures_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ventures"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ventures_v" ADD CONSTRAINT "_ventures_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_press_v" ADD CONSTRAINT "_press_v_parent_id_press_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."press"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_essays_v" ADD CONSTRAINT "_essays_v_parent_id_essays_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."essays"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "gallery" ADD CONSTRAINT "gallery_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gallery_v" ADD CONSTRAINT "_gallery_v_parent_id_gallery_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."gallery"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_gallery_v" ADD CONSTRAINT "_gallery_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_headline" ADD CONSTRAINT "home_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_actions" ADD CONSTRAINT "home_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_roles_items" ADD CONSTRAINT "home_roles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_mirror_items" ADD CONSTRAINT "home_mirror_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_band" ADD CONSTRAINT "home_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_portrait_id_media_id_fk" FOREIGN KEY ("portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_headline" ADD CONSTRAINT "_home_v_version_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_actions" ADD CONSTRAINT "_home_v_version_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_roles_items" ADD CONSTRAINT "_home_v_version_roles_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_mirror_items" ADD CONSTRAINT "_home_v_version_mirror_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_band" ADD CONSTRAINT "_home_v_version_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_portrait_id_media_id_fk" FOREIGN KEY ("version_portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "profile_paragraphs" ADD CONSTRAINT "profile_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile_values" ADD CONSTRAINT "profile_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile" ADD CONSTRAINT "profile_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_profile_v_version_paragraphs" ADD CONSTRAINT "_profile_v_version_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_profile_v_version_values" ADD CONSTRAINT "_profile_v_version_values_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_profile_v" ADD CONSTRAINT "_profile_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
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
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_v_version_items" ADD CONSTRAINT "_navigation_v_version_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_socials" ADD CONSTRAINT "site_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_share_image_id_media_id_fk" FOREIGN KEY ("share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_socials" ADD CONSTRAINT "_site_v_version_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_share_image_id_media_id_fk" FOREIGN KEY ("version_share_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "testimonials__status_idx" ON "testimonials" USING btree ("_status");
  CREATE INDEX "_testimonials_v_parent_idx" ON "_testimonials_v" USING btree ("parent_id");
  CREATE INDEX "_testimonials_v_version_version_updated_at_idx" ON "_testimonials_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonials_v_version_version_created_at_idx" ON "_testimonials_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonials_v_version_version__status_idx" ON "_testimonials_v" USING btree ("version__status");
  CREATE INDEX "_testimonials_v_created_at_idx" ON "_testimonials_v" USING btree ("created_at");
  CREATE INDEX "_testimonials_v_updated_at_idx" ON "_testimonials_v" USING btree ("updated_at");
  CREATE INDEX "_testimonials_v_latest_idx" ON "_testimonials_v" USING btree ("latest");
  CREATE INDEX "_testimonials_v_autosave_idx" ON "_testimonials_v" USING btree ("autosave");
  CREATE INDEX "books_links_order_idx" ON "books_links" USING btree ("_order");
  CREATE INDEX "books_links_parent_id_idx" ON "books_links" USING btree ("_parent_id");
  CREATE INDEX "books_cover_idx" ON "books" USING btree ("cover_id");
  CREATE INDEX "books_updated_at_idx" ON "books" USING btree ("updated_at");
  CREATE INDEX "books_created_at_idx" ON "books" USING btree ("created_at");
  CREATE INDEX "books__status_idx" ON "books" USING btree ("_status");
  CREATE INDEX "_books_v_version_links_order_idx" ON "_books_v_version_links" USING btree ("_order");
  CREATE INDEX "_books_v_version_links_parent_id_idx" ON "_books_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_books_v_parent_idx" ON "_books_v" USING btree ("parent_id");
  CREATE INDEX "_books_v_version_version_cover_idx" ON "_books_v" USING btree ("version_cover_id");
  CREATE INDEX "_books_v_version_version_updated_at_idx" ON "_books_v" USING btree ("version_updated_at");
  CREATE INDEX "_books_v_version_version_created_at_idx" ON "_books_v" USING btree ("version_created_at");
  CREATE INDEX "_books_v_version_version__status_idx" ON "_books_v" USING btree ("version__status");
  CREATE INDEX "_books_v_created_at_idx" ON "_books_v" USING btree ("created_at");
  CREATE INDEX "_books_v_updated_at_idx" ON "_books_v" USING btree ("updated_at");
  CREATE INDEX "_books_v_latest_idx" ON "_books_v" USING btree ("latest");
  CREATE INDEX "_books_v_autosave_idx" ON "_books_v" USING btree ("autosave");
  CREATE INDEX "ventures_logo_idx" ON "ventures" USING btree ("logo_id");
  CREATE INDEX "ventures_updated_at_idx" ON "ventures" USING btree ("updated_at");
  CREATE INDEX "ventures_created_at_idx" ON "ventures" USING btree ("created_at");
  CREATE INDEX "ventures__status_idx" ON "ventures" USING btree ("_status");
  CREATE INDEX "_ventures_v_parent_idx" ON "_ventures_v" USING btree ("parent_id");
  CREATE INDEX "_ventures_v_version_version_logo_idx" ON "_ventures_v" USING btree ("version_logo_id");
  CREATE INDEX "_ventures_v_version_version_updated_at_idx" ON "_ventures_v" USING btree ("version_updated_at");
  CREATE INDEX "_ventures_v_version_version_created_at_idx" ON "_ventures_v" USING btree ("version_created_at");
  CREATE INDEX "_ventures_v_version_version__status_idx" ON "_ventures_v" USING btree ("version__status");
  CREATE INDEX "_ventures_v_created_at_idx" ON "_ventures_v" USING btree ("created_at");
  CREATE INDEX "_ventures_v_updated_at_idx" ON "_ventures_v" USING btree ("updated_at");
  CREATE INDEX "_ventures_v_latest_idx" ON "_ventures_v" USING btree ("latest");
  CREATE INDEX "_ventures_v_autosave_idx" ON "_ventures_v" USING btree ("autosave");
  CREATE INDEX "press_updated_at_idx" ON "press" USING btree ("updated_at");
  CREATE INDEX "press_created_at_idx" ON "press" USING btree ("created_at");
  CREATE INDEX "press__status_idx" ON "press" USING btree ("_status");
  CREATE INDEX "_press_v_parent_idx" ON "_press_v" USING btree ("parent_id");
  CREATE INDEX "_press_v_version_version_updated_at_idx" ON "_press_v" USING btree ("version_updated_at");
  CREATE INDEX "_press_v_version_version_created_at_idx" ON "_press_v" USING btree ("version_created_at");
  CREATE INDEX "_press_v_version_version__status_idx" ON "_press_v" USING btree ("version__status");
  CREATE INDEX "_press_v_created_at_idx" ON "_press_v" USING btree ("created_at");
  CREATE INDEX "_press_v_updated_at_idx" ON "_press_v" USING btree ("updated_at");
  CREATE INDEX "_press_v_latest_idx" ON "_press_v" USING btree ("latest");
  CREATE INDEX "_press_v_autosave_idx" ON "_press_v" USING btree ("autosave");
  CREATE INDEX "essays_updated_at_idx" ON "essays" USING btree ("updated_at");
  CREATE INDEX "essays_created_at_idx" ON "essays" USING btree ("created_at");
  CREATE INDEX "essays__status_idx" ON "essays" USING btree ("_status");
  CREATE INDEX "_essays_v_parent_idx" ON "_essays_v" USING btree ("parent_id");
  CREATE INDEX "_essays_v_version_version_updated_at_idx" ON "_essays_v" USING btree ("version_updated_at");
  CREATE INDEX "_essays_v_version_version_created_at_idx" ON "_essays_v" USING btree ("version_created_at");
  CREATE INDEX "_essays_v_version_version__status_idx" ON "_essays_v" USING btree ("version__status");
  CREATE INDEX "_essays_v_created_at_idx" ON "_essays_v" USING btree ("created_at");
  CREATE INDEX "_essays_v_updated_at_idx" ON "_essays_v" USING btree ("updated_at");
  CREATE INDEX "_essays_v_latest_idx" ON "_essays_v" USING btree ("latest");
  CREATE INDEX "_essays_v_autosave_idx" ON "_essays_v" USING btree ("autosave");
  CREATE INDEX "gallery_photo_idx" ON "gallery" USING btree ("photo_id");
  CREATE INDEX "gallery_updated_at_idx" ON "gallery" USING btree ("updated_at");
  CREATE INDEX "gallery_created_at_idx" ON "gallery" USING btree ("created_at");
  CREATE INDEX "gallery__status_idx" ON "gallery" USING btree ("_status");
  CREATE INDEX "_gallery_v_parent_idx" ON "_gallery_v" USING btree ("parent_id");
  CREATE INDEX "_gallery_v_version_version_photo_idx" ON "_gallery_v" USING btree ("version_photo_id");
  CREATE INDEX "_gallery_v_version_version_updated_at_idx" ON "_gallery_v" USING btree ("version_updated_at");
  CREATE INDEX "_gallery_v_version_version_created_at_idx" ON "_gallery_v" USING btree ("version_created_at");
  CREATE INDEX "_gallery_v_version_version__status_idx" ON "_gallery_v" USING btree ("version__status");
  CREATE INDEX "_gallery_v_created_at_idx" ON "_gallery_v" USING btree ("created_at");
  CREATE INDEX "_gallery_v_updated_at_idx" ON "_gallery_v" USING btree ("updated_at");
  CREATE INDEX "_gallery_v_latest_idx" ON "_gallery_v" USING btree ("latest");
  CREATE INDEX "_gallery_v_autosave_idx" ON "_gallery_v" USING btree ("autosave");
  CREATE INDEX "home_headline_order_idx" ON "home_headline" USING btree ("_order");
  CREATE INDEX "home_headline_parent_id_idx" ON "home_headline" USING btree ("_parent_id");
  CREATE INDEX "home_actions_order_idx" ON "home_actions" USING btree ("_order");
  CREATE INDEX "home_actions_parent_id_idx" ON "home_actions" USING btree ("_parent_id");
  CREATE INDEX "home_roles_items_order_idx" ON "home_roles_items" USING btree ("_order");
  CREATE INDEX "home_roles_items_parent_id_idx" ON "home_roles_items" USING btree ("_parent_id");
  CREATE INDEX "home_mirror_items_order_idx" ON "home_mirror_items" USING btree ("_order");
  CREATE INDEX "home_mirror_items_parent_id_idx" ON "home_mirror_items" USING btree ("_parent_id");
  CREATE INDEX "home_band_order_idx" ON "home_band" USING btree ("_order");
  CREATE INDEX "home_band_parent_id_idx" ON "home_band" USING btree ("_parent_id");
  CREATE INDEX "home_portrait_idx" ON "home" USING btree ("portrait_id");
  CREATE INDEX "home__status_idx" ON "home" USING btree ("_status");
  CREATE INDEX "_home_v_version_headline_order_idx" ON "_home_v_version_headline" USING btree ("_order");
  CREATE INDEX "_home_v_version_headline_parent_id_idx" ON "_home_v_version_headline" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_actions_order_idx" ON "_home_v_version_actions" USING btree ("_order");
  CREATE INDEX "_home_v_version_actions_parent_id_idx" ON "_home_v_version_actions" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_roles_items_order_idx" ON "_home_v_version_roles_items" USING btree ("_order");
  CREATE INDEX "_home_v_version_roles_items_parent_id_idx" ON "_home_v_version_roles_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_mirror_items_order_idx" ON "_home_v_version_mirror_items" USING btree ("_order");
  CREATE INDEX "_home_v_version_mirror_items_parent_id_idx" ON "_home_v_version_mirror_items" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_band_order_idx" ON "_home_v_version_band" USING btree ("_order");
  CREATE INDEX "_home_v_version_band_parent_id_idx" ON "_home_v_version_band" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_version_portrait_idx" ON "_home_v" USING btree ("version_portrait_id");
  CREATE INDEX "_home_v_version_version__status_idx" ON "_home_v" USING btree ("version__status");
  CREATE INDEX "_home_v_created_at_idx" ON "_home_v" USING btree ("created_at");
  CREATE INDEX "_home_v_updated_at_idx" ON "_home_v" USING btree ("updated_at");
  CREATE INDEX "_home_v_latest_idx" ON "_home_v" USING btree ("latest");
  CREATE INDEX "_home_v_autosave_idx" ON "_home_v" USING btree ("autosave");
  CREATE INDEX "profile_paragraphs_order_idx" ON "profile_paragraphs" USING btree ("_order");
  CREATE INDEX "profile_paragraphs_parent_id_idx" ON "profile_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "profile_values_order_idx" ON "profile_values" USING btree ("_order");
  CREATE INDEX "profile_values_parent_id_idx" ON "profile_values" USING btree ("_parent_id");
  CREATE INDEX "profile_photo_idx" ON "profile" USING btree ("photo_id");
  CREATE INDEX "profile__status_idx" ON "profile" USING btree ("_status");
  CREATE INDEX "_profile_v_version_paragraphs_order_idx" ON "_profile_v_version_paragraphs" USING btree ("_order");
  CREATE INDEX "_profile_v_version_paragraphs_parent_id_idx" ON "_profile_v_version_paragraphs" USING btree ("_parent_id");
  CREATE INDEX "_profile_v_version_values_order_idx" ON "_profile_v_version_values" USING btree ("_order");
  CREATE INDEX "_profile_v_version_values_parent_id_idx" ON "_profile_v_version_values" USING btree ("_parent_id");
  CREATE INDEX "_profile_v_version_version_photo_idx" ON "_profile_v" USING btree ("version_photo_id");
  CREATE INDEX "_profile_v_version_version__status_idx" ON "_profile_v" USING btree ("version__status");
  CREATE INDEX "_profile_v_created_at_idx" ON "_profile_v" USING btree ("created_at");
  CREATE INDEX "_profile_v_updated_at_idx" ON "_profile_v" USING btree ("updated_at");
  CREATE INDEX "_profile_v_latest_idx" ON "_profile_v" USING btree ("latest");
  CREATE INDEX "_profile_v_autosave_idx" ON "_profile_v" USING btree ("autosave");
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
  CREATE INDEX "engage__status_idx" ON "engage" USING btree ("_status");
  CREATE INDEX "_engage_v_version_version__status_idx" ON "_engage_v" USING btree ("version__status");
  CREATE INDEX "_engage_v_created_at_idx" ON "_engage_v" USING btree ("created_at");
  CREATE INDEX "_engage_v_updated_at_idx" ON "_engage_v" USING btree ("updated_at");
  CREATE INDEX "_engage_v_latest_idx" ON "_engage_v" USING btree ("latest");
  CREATE INDEX "_engage_v_autosave_idx" ON "_engage_v" USING btree ("autosave");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation__status_idx" ON "navigation" USING btree ("_status");
  CREATE INDEX "_navigation_v_version_items_order_idx" ON "_navigation_v_version_items" USING btree ("_order");
  CREATE INDEX "_navigation_v_version_items_parent_id_idx" ON "_navigation_v_version_items" USING btree ("_parent_id");
  CREATE INDEX "_navigation_v_version_version__status_idx" ON "_navigation_v" USING btree ("version__status");
  CREATE INDEX "_navigation_v_created_at_idx" ON "_navigation_v" USING btree ("created_at");
  CREATE INDEX "_navigation_v_updated_at_idx" ON "_navigation_v" USING btree ("updated_at");
  CREATE INDEX "_navigation_v_latest_idx" ON "_navigation_v" USING btree ("latest");
  CREATE INDEX "_navigation_v_autosave_idx" ON "_navigation_v" USING btree ("autosave");
  CREATE INDEX "site_socials_order_idx" ON "site_socials" USING btree ("_order");
  CREATE INDEX "site_socials_parent_id_idx" ON "site_socials" USING btree ("_parent_id");
  CREATE INDEX "site_share_image_idx" ON "site" USING btree ("share_image_id");
  CREATE INDEX "site__status_idx" ON "site" USING btree ("_status");
  CREATE INDEX "_site_v_version_socials_order_idx" ON "_site_v_version_socials" USING btree ("_order");
  CREATE INDEX "_site_v_version_socials_parent_id_idx" ON "_site_v_version_socials" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_version_share_image_idx" ON "_site_v" USING btree ("version_share_image_id");
  CREATE INDEX "_site_v_version_version__status_idx" ON "_site_v" USING btree ("version__status");
  CREATE INDEX "_site_v_created_at_idx" ON "_site_v" USING btree ("created_at");
  CREATE INDEX "_site_v_updated_at_idx" ON "_site_v" USING btree ("updated_at");
  CREATE INDEX "_site_v_latest_idx" ON "_site_v" USING btree ("latest");
  CREATE INDEX "_site_v_autosave_idx" ON "_site_v" USING btree ("autosave");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_books_fk" FOREIGN KEY ("books_id") REFERENCES "public"."books"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ventures_fk" FOREIGN KEY ("ventures_id") REFERENCES "public"."ventures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_press_fk" FOREIGN KEY ("press_id") REFERENCES "public"."press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_essays_fk" FOREIGN KEY ("essays_id") REFERENCES "public"."essays"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_gallery_fk" FOREIGN KEY ("gallery_id") REFERENCES "public"."gallery"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "media_original_asset_idx" ON "media" USING btree ("original_asset");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_books_id_idx" ON "payload_locked_documents_rels" USING btree ("books_id");
  CREATE INDEX "payload_locked_documents_rels_ventures_id_idx" ON "payload_locked_documents_rels" USING btree ("ventures_id");
  CREATE INDEX "payload_locked_documents_rels_press_id_idx" ON "payload_locked_documents_rels" USING btree ("press_id");
  CREATE INDEX "payload_locked_documents_rels_essays_id_idx" ON "payload_locked_documents_rels" USING btree ("essays_id");
  CREATE INDEX "payload_locked_documents_rels_gallery_id_idx" ON "payload_locked_documents_rels" USING btree ("gallery_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "testimonials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_testimonials_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "books_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "books" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_books_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_books_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ventures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_ventures_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "press" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_press_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "essays" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_essays_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "gallery" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_gallery_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_headline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_roles_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_mirror_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_headline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_actions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_roles_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_mirror_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_band" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_profile_v_version_paragraphs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_profile_v_version_values" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_profile_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sections_areas_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sections_media_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sections_writing_beliefs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sections_writing_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sections_work_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sections_v_version_areas_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sections_v_version_media_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sections_v_version_writing_beliefs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sections_v_version_writing_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sections_v_version_work_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_sections_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "engage" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_engage_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "navigation" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v_version_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_navigation_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_socials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_socials" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "_testimonials_v" CASCADE;
  DROP TABLE "books_links" CASCADE;
  DROP TABLE "books" CASCADE;
  DROP TABLE "_books_v_version_links" CASCADE;
  DROP TABLE "_books_v" CASCADE;
  DROP TABLE "ventures" CASCADE;
  DROP TABLE "_ventures_v" CASCADE;
  DROP TABLE "press" CASCADE;
  DROP TABLE "_press_v" CASCADE;
  DROP TABLE "essays" CASCADE;
  DROP TABLE "_essays_v" CASCADE;
  DROP TABLE "gallery" CASCADE;
  DROP TABLE "_gallery_v" CASCADE;
  DROP TABLE "home_headline" CASCADE;
  DROP TABLE "home_actions" CASCADE;
  DROP TABLE "home_roles_items" CASCADE;
  DROP TABLE "home_mirror_items" CASCADE;
  DROP TABLE "home_band" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "_home_v_version_headline" CASCADE;
  DROP TABLE "_home_v_version_actions" CASCADE;
  DROP TABLE "_home_v_version_roles_items" CASCADE;
  DROP TABLE "_home_v_version_mirror_items" CASCADE;
  DROP TABLE "_home_v_version_band" CASCADE;
  DROP TABLE "_home_v" CASCADE;
  DROP TABLE "profile_paragraphs" CASCADE;
  DROP TABLE "profile_values" CASCADE;
  DROP TABLE "profile" CASCADE;
  DROP TABLE "_profile_v_version_paragraphs" CASCADE;
  DROP TABLE "_profile_v_version_values" CASCADE;
  DROP TABLE "_profile_v" CASCADE;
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
  DROP TABLE "engage" CASCADE;
  DROP TABLE "_engage_v" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "_navigation_v_version_items" CASCADE;
  DROP TABLE "_navigation_v" CASCADE;
  DROP TABLE "site_socials" CASCADE;
  DROP TABLE "site" CASCADE;
  DROP TABLE "_site_v_version_socials" CASCADE;
  DROP TABLE "_site_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_testimonials_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_books_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_ventures_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_press_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_essays_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_gallery_fk";
  
  DROP INDEX "media_original_asset_idx";
  DROP INDEX "payload_locked_documents_rels_testimonials_id_idx";
  DROP INDEX "payload_locked_documents_rels_books_id_idx";
  DROP INDEX "payload_locked_documents_rels_ventures_id_idx";
  DROP INDEX "payload_locked_documents_rels_press_id_idx";
  DROP INDEX "payload_locked_documents_rels_essays_id_idx";
  DROP INDEX "payload_locked_documents_rels_gallery_id_idx";
  ALTER TABLE "media" DROP COLUMN "original_asset";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "books_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "ventures_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "press_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "essays_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "gallery_id";
  DROP TYPE "public"."enum_testimonials_status";
  DROP TYPE "public"."enum__testimonials_v_version_status";
  DROP TYPE "public"."enum_books_lang";
  DROP TYPE "public"."enum_books_status";
  DROP TYPE "public"."enum__books_v_version_lang";
  DROP TYPE "public"."enum__books_v_version_status";
  DROP TYPE "public"."enum_ventures_kind";
  DROP TYPE "public"."enum_ventures_look";
  DROP TYPE "public"."enum_ventures_status";
  DROP TYPE "public"."enum__ventures_v_version_kind";
  DROP TYPE "public"."enum__ventures_v_version_look";
  DROP TYPE "public"."enum__ventures_v_version_status";
  DROP TYPE "public"."enum_press_status";
  DROP TYPE "public"."enum__press_v_version_status";
  DROP TYPE "public"."enum_essays_status";
  DROP TYPE "public"."enum__essays_v_version_status";
  DROP TYPE "public"."enum_gallery_status";
  DROP TYPE "public"."enum__gallery_v_version_status";
  DROP TYPE "public"."enum_home_status";
  DROP TYPE "public"."enum__home_v_version_status";
  DROP TYPE "public"."enum_profile_status";
  DROP TYPE "public"."enum__profile_v_version_status";
  DROP TYPE "public"."enum_sections_status";
  DROP TYPE "public"."enum__sections_v_version_status";
  DROP TYPE "public"."enum_engage_status";
  DROP TYPE "public"."enum__engage_v_version_status";
  DROP TYPE "public"."enum_navigation_status";
  DROP TYPE "public"."enum__navigation_v_version_status";
  DROP TYPE "public"."enum_site_status";
  DROP TYPE "public"."enum__site_v_version_status";`)
}
