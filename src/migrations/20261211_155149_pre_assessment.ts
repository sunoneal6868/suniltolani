import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_documents_type" AS ENUM('quotation', 'invoice');
  CREATE TYPE "public"."enum_documents_status" AS ENUM('draft', 'sent', 'partially_paid', 'paid', 'refunded', 'void', 'expired');
  CREATE TYPE "public"."enum_documents_service_type" AS ENUM('life_coaching', 'business_coaching', 'hypnotherapy', 'counseling', 'consulting', 'advisory', 'training', 'speaking', 'other');
  CREATE TYPE "public"."enum_documents_language" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum_documents_pkg_category" AS ENUM('paid', 'free');
  CREATE TYPE "public"."enum_pre_assessments_status" AS ENUM('ready', 'in_progress', 'completed');
  CREATE TYPE "public"."enum_pre_assessments_kind" AS ENUM('life', 'business', 'hypnotherapy');
  CREATE TYPE "public"."enum_pre_assessments_pkg_category" AS ENUM('paid', 'free');
  CREATE TYPE "public"."enum_pre_assessments_profile_timezone" AS ENUM('WIB', 'WITA', 'WIT', 'Lainnya');
  CREATE TYPE "public"."enum_pre_assessments_profile_support_style" AS ENUM('push', 'challenge', 'listen', 'mixed');
  CREATE TABLE "documents_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"description" varchar NOT NULL,
  	"quantity" numeric DEFAULT 1,
  	"unit_price" numeric,
  	"amount" numeric
  );
  
  CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"type" "enum_documents_type" DEFAULT 'invoice' NOT NULL,
  	"status" "enum_documents_status" DEFAULT 'draft' NOT NULL,
  	"service_type" "enum_documents_service_type" DEFAULT 'life_coaching' NOT NULL,
  	"service_other" varchar,
  	"number" varchar,
  	"language" "enum_documents_language" DEFAULT 'id',
  	"date" timestamp(3) with time zone NOT NULL,
  	"valid_until" timestamp(3) with time zone,
  	"due_date" timestamp(3) with time zone,
  	"client_ref_id" integer,
  	"client_name" varchar NOT NULL,
  	"client_company" varchar,
  	"client_email" varchar,
  	"client_phone" varchar,
  	"client_address" varchar,
  	"use_quantity" boolean DEFAULT false,
  	"pkg_category" "enum_documents_pkg_category" DEFAULT 'paid',
  	"pkg_session_count" numeric DEFAULT 6,
  	"pkg_session_duration_min" numeric DEFAULT 60,
  	"pkg_bonus_duration_min" numeric DEFAULT 30,
  	"pkg_program_duration_days" numeric DEFAULT 90,
  	"discount" numeric DEFAULT 0,
  	"tax_enabled" boolean DEFAULT false,
  	"tax_rate_percent" numeric DEFAULT 11,
  	"subtotal" numeric,
  	"tax_amount" numeric,
  	"total" numeric,
  	"bank_bank_name" varchar,
  	"bank_bank_branch" varchar,
  	"bank_account_name" varchar,
  	"bank_account_number" varchar,
  	"notes" varchar,
  	"terms" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "billing_clients" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"company" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"address" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "pre_assessments_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"number" numeric,
  	"date" timestamp(3) with time zone,
  	"note" varchar
  );
  
  CREATE TABLE "pre_assessments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"code" varchar,
  	"status" "enum_pre_assessments_status" DEFAULT 'ready',
  	"kind" "enum_pre_assessments_kind",
  	"invoice_id" integer NOT NULL,
  	"screening_flag" boolean,
  	"risk_flag" boolean,
  	"reviewed" boolean,
  	"risk_note" varchar,
  	"invoice_number" varchar,
  	"client_name" varchar,
  	"client_whatsapp" varchar,
  	"client_email" varchar,
  	"pkg_category" "enum_pre_assessments_pkg_category",
  	"pkg_session_count" numeric,
  	"pkg_session_duration_min" numeric,
  	"pkg_bonus_duration_min" numeric,
  	"pkg_program_duration_days" numeric,
  	"template" jsonb,
  	"answers" jsonb,
  	"screening" jsonb,
  	"profile_full_name" varchar,
  	"profile_nickname" varchar,
  	"profile_whatsapp" varchar,
  	"profile_timezone" "enum_pre_assessments_profile_timezone",
  	"profile_support_style" "enum_pre_assessments_profile_support_style",
  	"expectations_want_feel" varchar,
  	"expectations_from_coach" varchar,
  	"expectations_avoid" varchar,
  	"first_session_at" timestamp(3) with time zone,
  	"program_ended_at" timestamp(3) with time zone,
  	"consent_privacy_accepted_at" timestamp(3) with time zone,
  	"consent_disclaimer_accepted_at" timestamp(3) with time zone,
  	"consent_privacy_version" varchar,
  	"agreement_accepted_at" timestamp(3) with time zone,
  	"agreement_version" varchar,
  	"agreement_signature_name" varchar,
  	"testimonial_text" varchar,
  	"testimonial_display_name" varchar,
  	"testimonial_profession" varchar,
  	"testimonial_reflections" jsonb,
  	"testimonial_submitted_at" timestamp(3) with time zone,
  	"testimonial_consent_at" timestamp(3) with time zone,
  	"testimonial_consent_version" varchar,
  	"testimonial_approved_for_publish" boolean,
  	"testimonial_withdrawn" boolean,
  	"coach_brief" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "billing_profile" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"personal_name" varchar DEFAULT 'Sunil Tolani' NOT NULL,
  	"personal_address" varchar,
  	"personal_email" varchar,
  	"personal_phone" varchar,
  	"npwp" varchar,
  	"bank_name" varchar,
  	"bank_branch" varchar,
  	"account_name" varchar,
  	"account_number" varchar,
  	"default_terms_id" varchar,
  	"default_terms_en" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "pre_assessment_templates_life_wheel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "pre_assessment_templates_life_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"options" varchar
  );
  
  CREATE TABLE "pre_assessment_templates_business_wheel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "pre_assessment_templates_business_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"options" varchar
  );
  
  CREATE TABLE "pre_assessment_templates_hypnotherapy_wheel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL
  );
  
  CREATE TABLE "pre_assessment_templates_hypnotherapy_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL,
  	"options" varchar
  );
  
  CREATE TABLE "pre_assessment_templates_hypnotherapy_screening" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "pre_assessment_templates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"life_wheel_title" varchar DEFAULT 'Roda kehidupan',
  	"life_priority" varchar DEFAULT 'Area mana yang ingin Anda naikkan skornya lebih dahulu, dan mengapa?',
  	"business_wheel_title" varchar DEFAULT 'Roda bisnis',
  	"business_priority" varchar DEFAULT 'Area bisnis mana yang ingin Anda naikkan skornya lebih dahulu, dan mengapa?',
  	"hypnotherapy_wheel_title" varchar DEFAULT 'Kondisi Anda saat ini',
  	"hypnotherapy_priority" varchar DEFAULT 'Dari area di atas, mana yang paling ingin Anda perbaiki lebih dahulu, dan mengapa?',
  	"shared" varchar DEFAULT 'Apa yang sudah Anda ketahui harus dilakukan, tetapi belum berani Anda lakukan?',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "documents_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "billing_clients_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "pre_assessments_id" integer;
  ALTER TABLE "documents_items" ADD CONSTRAINT "documents_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "documents" ADD CONSTRAINT "documents_client_ref_id_billing_clients_id_fk" FOREIGN KEY ("client_ref_id") REFERENCES "public"."billing_clients"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pre_assessments_sessions" ADD CONSTRAINT "pre_assessments_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pre_assessments" ADD CONSTRAINT "pre_assessments_invoice_id_documents_id_fk" FOREIGN KEY ("invoice_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pre_assessment_templates_life_wheel" ADD CONSTRAINT "pre_assessment_templates_life_wheel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessment_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pre_assessment_templates_life_questions" ADD CONSTRAINT "pre_assessment_templates_life_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessment_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pre_assessment_templates_business_wheel" ADD CONSTRAINT "pre_assessment_templates_business_wheel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessment_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pre_assessment_templates_business_questions" ADD CONSTRAINT "pre_assessment_templates_business_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessment_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pre_assessment_templates_hypnotherapy_wheel" ADD CONSTRAINT "pre_assessment_templates_hypnotherapy_wheel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessment_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pre_assessment_templates_hypnotherapy_questions" ADD CONSTRAINT "pre_assessment_templates_hypnotherapy_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessment_templates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pre_assessment_templates_hypnotherapy_screening" ADD CONSTRAINT "pre_assessment_templates_hypnotherapy_screening_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pre_assessment_templates"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "documents_items_order_idx" ON "documents_items" USING btree ("_order");
  CREATE INDEX "documents_items_parent_id_idx" ON "documents_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "documents_number_idx" ON "documents" USING btree ("number");
  CREATE INDEX "documents_client_ref_idx" ON "documents" USING btree ("client_ref_id");
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE INDEX "billing_clients_updated_at_idx" ON "billing_clients" USING btree ("updated_at");
  CREATE INDEX "billing_clients_created_at_idx" ON "billing_clients" USING btree ("created_at");
  CREATE INDEX "pre_assessments_sessions_order_idx" ON "pre_assessments_sessions" USING btree ("_order");
  CREATE INDEX "pre_assessments_sessions_parent_id_idx" ON "pre_assessments_sessions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pre_assessments_code_idx" ON "pre_assessments" USING btree ("code");
  CREATE INDEX "pre_assessments_invoice_idx" ON "pre_assessments" USING btree ("invoice_id");
  CREATE INDEX "pre_assessments_updated_at_idx" ON "pre_assessments" USING btree ("updated_at");
  CREATE INDEX "pre_assessments_created_at_idx" ON "pre_assessments" USING btree ("created_at");
  CREATE INDEX "pre_assessment_templates_life_wheel_order_idx" ON "pre_assessment_templates_life_wheel" USING btree ("_order");
  CREATE INDEX "pre_assessment_templates_life_wheel_parent_id_idx" ON "pre_assessment_templates_life_wheel" USING btree ("_parent_id");
  CREATE INDEX "pre_assessment_templates_life_questions_order_idx" ON "pre_assessment_templates_life_questions" USING btree ("_order");
  CREATE INDEX "pre_assessment_templates_life_questions_parent_id_idx" ON "pre_assessment_templates_life_questions" USING btree ("_parent_id");
  CREATE INDEX "pre_assessment_templates_business_wheel_order_idx" ON "pre_assessment_templates_business_wheel" USING btree ("_order");
  CREATE INDEX "pre_assessment_templates_business_wheel_parent_id_idx" ON "pre_assessment_templates_business_wheel" USING btree ("_parent_id");
  CREATE INDEX "pre_assessment_templates_business_questions_order_idx" ON "pre_assessment_templates_business_questions" USING btree ("_order");
  CREATE INDEX "pre_assessment_templates_business_questions_parent_id_idx" ON "pre_assessment_templates_business_questions" USING btree ("_parent_id");
  CREATE INDEX "pre_assessment_templates_hypnotherapy_wheel_order_idx" ON "pre_assessment_templates_hypnotherapy_wheel" USING btree ("_order");
  CREATE INDEX "pre_assessment_templates_hypnotherapy_wheel_parent_id_idx" ON "pre_assessment_templates_hypnotherapy_wheel" USING btree ("_parent_id");
  CREATE INDEX "pre_assessment_templates_hypnotherapy_questions_order_idx" ON "pre_assessment_templates_hypnotherapy_questions" USING btree ("_order");
  CREATE INDEX "pre_assessment_templates_hypnotherapy_questions_parent_id_idx" ON "pre_assessment_templates_hypnotherapy_questions" USING btree ("_parent_id");
  CREATE INDEX "pre_assessment_templates_hypnotherapy_screening_order_idx" ON "pre_assessment_templates_hypnotherapy_screening" USING btree ("_order");
  CREATE INDEX "pre_assessment_templates_hypnotherapy_screening_parent_id_idx" ON "pre_assessment_templates_hypnotherapy_screening" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_billing_clients_fk" FOREIGN KEY ("billing_clients_id") REFERENCES "public"."billing_clients"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pre_assessments_fk" FOREIGN KEY ("pre_assessments_id") REFERENCES "public"."pre_assessments"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");
  CREATE INDEX "payload_locked_documents_rels_billing_clients_id_idx" ON "payload_locked_documents_rels" USING btree ("billing_clients_id");
  CREATE INDEX "payload_locked_documents_rels_pre_assessments_id_idx" ON "payload_locked_documents_rels" USING btree ("pre_assessments_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "documents_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "documents" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "billing_clients" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessments_sessions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessments" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "billing_profile" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates_life_wheel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates_life_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates_business_wheel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates_business_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates_hypnotherapy_wheel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates_hypnotherapy_questions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates_hypnotherapy_screening" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pre_assessment_templates" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "documents_items" CASCADE;
  DROP TABLE "documents" CASCADE;
  DROP TABLE "billing_clients" CASCADE;
  DROP TABLE "pre_assessments_sessions" CASCADE;
  DROP TABLE "pre_assessments" CASCADE;
  DROP TABLE "billing_profile" CASCADE;
  DROP TABLE "pre_assessment_templates_life_wheel" CASCADE;
  DROP TABLE "pre_assessment_templates_life_questions" CASCADE;
  DROP TABLE "pre_assessment_templates_business_wheel" CASCADE;
  DROP TABLE "pre_assessment_templates_business_questions" CASCADE;
  DROP TABLE "pre_assessment_templates_hypnotherapy_wheel" CASCADE;
  DROP TABLE "pre_assessment_templates_hypnotherapy_questions" CASCADE;
  DROP TABLE "pre_assessment_templates_hypnotherapy_screening" CASCADE;
  DROP TABLE "pre_assessment_templates" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_documents_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_billing_clients_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_pre_assessments_fk";
  
  DROP INDEX "payload_locked_documents_rels_documents_id_idx";
  DROP INDEX "payload_locked_documents_rels_billing_clients_id_idx";
  DROP INDEX "payload_locked_documents_rels_pre_assessments_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "documents_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "billing_clients_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "pre_assessments_id";
  DROP TYPE "public"."enum_documents_type";
  DROP TYPE "public"."enum_documents_status";
  DROP TYPE "public"."enum_documents_service_type";
  DROP TYPE "public"."enum_documents_language";
  DROP TYPE "public"."enum_documents_pkg_category";
  DROP TYPE "public"."enum_pre_assessments_status";
  DROP TYPE "public"."enum_pre_assessments_kind";
  DROP TYPE "public"."enum_pre_assessments_pkg_category";
  DROP TYPE "public"."enum_pre_assessments_profile_timezone";
  DROP TYPE "public"."enum_pre_assessments_profile_support_style";`)
}
