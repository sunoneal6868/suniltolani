import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" ADD COLUMN "opening_english_title" varchar DEFAULT 'Slow down. *See clearly. Then decide.*';
  ALTER TABLE "home" ADD COLUMN "opening_english_body" varchar DEFAULT 'I work with people facing a crossroads and founders facing tough calls. Together, we look at what’s shaping the decision and what you can change next.';
  ALTER TABLE "home" ADD COLUMN "opening_indonesian_title" varchar DEFAULT 'Pelan dulu. *Lihat dengan jernih, lalu putuskan.*';
  ALTER TABLE "home" ADD COLUMN "opening_indonesian_body" varchar DEFAULT 'Saya mendampingi orang yang sedang berada di persimpangan dan founder yang menghadapi keputusan sulit. Bersama, kita melihat apa yang membentuk keputusan itu dan apa yang bisa Anda ubah berikutnya.';
  ALTER TABLE "_home_v" ADD COLUMN "version_opening_english_title" varchar DEFAULT 'Slow down. *See clearly. Then decide.*';
  ALTER TABLE "_home_v" ADD COLUMN "version_opening_english_body" varchar DEFAULT 'I work with people facing a crossroads and founders facing tough calls. Together, we look at what’s shaping the decision and what you can change next.';
  ALTER TABLE "_home_v" ADD COLUMN "version_opening_indonesian_title" varchar DEFAULT 'Pelan dulu. *Lihat dengan jernih, lalu putuskan.*';
  ALTER TABLE "_home_v" ADD COLUMN "version_opening_indonesian_body" varchar DEFAULT 'Saya mendampingi orang yang sedang berada di persimpangan dan founder yang menghadapi keputusan sulit. Bersama, kita melihat apa yang membentuk keputusan itu dan apa yang bisa Anda ubah berikutnya.';
  ALTER TABLE "profile" ADD COLUMN "about_english_heading" varchar DEFAULT 'The man *behind the mind*';
  ALTER TABLE "profile" ADD COLUMN "about_english_bio" varchar DEFAULT 'I’ve spent over 25 years building software, systems and businesses. Over time, the question that held my attention moved from how a system runs to why the people inside it decide the way they do.

Today I help people notice the patterns they’ve stopped seeing, question the beliefs that hold them back, and choose their next step on purpose. I do that through coaching, books, conversations and Satori Triveka, the firm I founded.';
  ALTER TABLE "profile" ADD COLUMN "about_indonesian_heading" varchar DEFAULT 'Orang *di balik pikirannya*';
  ALTER TABLE "profile" ADD COLUMN "about_indonesian_bio" varchar DEFAULT 'Lebih dari 25 tahun saya membangun software, sistem, dan bisnis. Seiring waktu, pertanyaan yang paling menarik perhatian saya bergeser dari bagaimana sebuah sistem berjalan menjadi kenapa orang-orang di dalamnya memutuskan seperti yang mereka lakukan.

Sekarang saya membantu orang melihat pola yang sudah tidak mereka sadari, mempertanyakan keyakinan yang menahan mereka, dan memilih langkah berikutnya dengan sadar. Saya melakukannya lewat coaching, buku, percakapan, dan Satori Triveka, perusahaan yang saya dirikan.';
  ALTER TABLE "_profile_v" ADD COLUMN "version_about_english_heading" varchar DEFAULT 'The man *behind the mind*';
  ALTER TABLE "_profile_v" ADD COLUMN "version_about_english_bio" varchar DEFAULT 'I’ve spent over 25 years building software, systems and businesses. Over time, the question that held my attention moved from how a system runs to why the people inside it decide the way they do.

Today I help people notice the patterns they’ve stopped seeing, question the beliefs that hold them back, and choose their next step on purpose. I do that through coaching, books, conversations and Satori Triveka, the firm I founded.';
  ALTER TABLE "_profile_v" ADD COLUMN "version_about_indonesian_heading" varchar DEFAULT 'Orang *di balik pikirannya*';
  ALTER TABLE "_profile_v" ADD COLUMN "version_about_indonesian_bio" varchar DEFAULT 'Lebih dari 25 tahun saya membangun software, sistem, dan bisnis. Seiring waktu, pertanyaan yang paling menarik perhatian saya bergeser dari bagaimana sebuah sistem berjalan menjadi kenapa orang-orang di dalamnya memutuskan seperti yang mereka lakukan.

Sekarang saya membantu orang melihat pola yang sudah tidak mereka sadari, mempertanyakan keyakinan yang menahan mereka, dan memilih langkah berikutnya dengan sadar. Saya melakukannya lewat coaching, buku, percakapan, dan Satori Triveka, perusahaan yang saya dirikan.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" DROP COLUMN "opening_english_title";
  ALTER TABLE "home" DROP COLUMN "opening_english_body";
  ALTER TABLE "home" DROP COLUMN "opening_indonesian_title";
  ALTER TABLE "home" DROP COLUMN "opening_indonesian_body";
  ALTER TABLE "_home_v" DROP COLUMN "version_opening_english_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_opening_english_body";
  ALTER TABLE "_home_v" DROP COLUMN "version_opening_indonesian_title";
  ALTER TABLE "_home_v" DROP COLUMN "version_opening_indonesian_body";
  ALTER TABLE "profile" DROP COLUMN "about_english_heading";
  ALTER TABLE "profile" DROP COLUMN "about_english_bio";
  ALTER TABLE "profile" DROP COLUMN "about_indonesian_heading";
  ALTER TABLE "profile" DROP COLUMN "about_indonesian_bio";
  ALTER TABLE "_profile_v" DROP COLUMN "version_about_english_heading";
  ALTER TABLE "_profile_v" DROP COLUMN "version_about_english_bio";
  ALTER TABLE "_profile_v" DROP COLUMN "version_about_indonesian_heading";
  ALTER TABLE "_profile_v" DROP COLUMN "version_about_indonesian_bio";`)
}
