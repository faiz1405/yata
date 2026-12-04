import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum_contact_submissions_locale" AS ENUM('id', 'en');
  CREATE TABLE "stories_locales" (
  	"title" varchar NOT NULL,
  	"excerpt" varchar NOT NULL,
  	"date" varchar DEFAULT 'November 13, 2026' NOT NULL,
  	"author_role" varchar DEFAULT 'Field Notes & Kemitraan',
  	"duration_or_read_time" varchar DEFAULT '5 min read' NOT NULL,
  	"image_alt" varchar NOT NULL,
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "programs_locales" (
  	"title_line1" varchar NOT NULL,
  	"title_line2" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"image_alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "team_members_locales" (
  	"role" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_locales" (
  	"tagline" varchar DEFAULT 'Inclusive Education, Family Care & Community Roots.',
  	"address_city" varchar DEFAULT 'Jakarta Selatan, DKI Jakarta 12730' NOT NULL,
  	"jbc_section_jbc_description" varchar DEFAULT 'Kenali Applied Behavior Analysis lebih dekat dan temukan bagaimana pendekatan ini mendukung tumbuh kembang anak Anda.' NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "programs_bullets" ADD COLUMN "_locale" "_locales" DEFAULT 'id' NOT NULL;
  ALTER TABLE "programs_bullets" ALTER COLUMN "_locale" DROP DEFAULT;
  ALTER TABLE "contact_submissions" ADD COLUMN "locale" "enum_contact_submissions_locale" DEFAULT 'id';
  ALTER TABLE "stories_locales" ADD CONSTRAINT "stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_locales" ADD CONSTRAINT "programs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_members_locales" ADD CONSTRAINT "team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "stories_locales_locale_parent_id_unique" ON "stories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "stories_locales_parent_id_idx" ON "stories_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "programs_locales_locale_parent_id_unique" ON "programs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "programs_locales_parent_id_idx" ON "programs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "team_members_locales_locale_parent_id_unique" ON "team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "team_members_locales_parent_id_idx" ON "team_members_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "media_locales_parent_id_idx" ON "media_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_locales_parent_id_idx" ON "site_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "programs_bullets_locale_idx" ON "programs_bullets" USING btree ("_locale");

  INSERT INTO "stories_locales" ("title", "excerpt", "date", "author_role", "duration_or_read_time", "image_alt", "content", "_locale", "_parent_id")
  SELECT "title", "excerpt", "date", "author_role", "duration_or_read_time", "image_alt", "content", 'id'::"_locales", "id"
  FROM "stories";

  INSERT INTO "programs_locales" ("title_line1", "title_line2", "description", "image_alt", "_locale", "_parent_id")
  SELECT "title_line1", "title_line2", "description", "image_alt", 'id'::"_locales", "id"
  FROM "programs";

  INSERT INTO "team_members_locales" ("role", "_locale", "_parent_id")
  SELECT "role", 'id'::"_locales", "id"
  FROM "team_members";

  INSERT INTO "media_locales" ("alt", "_locale", "_parent_id")
  SELECT "alt", 'id'::"_locales", "id"
  FROM "media";

  INSERT INTO "site_settings_locales" ("tagline", "address_city", "jbc_section_jbc_description", "_locale", "_parent_id")
  SELECT "tagline", "address_city", "jbc_section_jbc_description", 'id'::"_locales", "id"
  FROM "site_settings";

  ALTER TABLE "stories" DROP COLUMN "title";
  ALTER TABLE "stories" DROP COLUMN "excerpt";
  ALTER TABLE "stories" DROP COLUMN "date";
  ALTER TABLE "stories" DROP COLUMN "author_role";
  ALTER TABLE "stories" DROP COLUMN "duration_or_read_time";
  ALTER TABLE "stories" DROP COLUMN "image_alt";
  ALTER TABLE "stories" DROP COLUMN "content";
  ALTER TABLE "programs" DROP COLUMN "title_line1";
  ALTER TABLE "programs" DROP COLUMN "title_line2";
  ALTER TABLE "programs" DROP COLUMN "description";
  ALTER TABLE "programs" DROP COLUMN "image_alt";
  ALTER TABLE "team_members" DROP COLUMN "role";
  ALTER TABLE "media" DROP COLUMN "alt";
  ALTER TABLE "site_settings" DROP COLUMN "tagline";
  ALTER TABLE "site_settings" DROP COLUMN "address_city";
  ALTER TABLE "site_settings" DROP COLUMN "jbc_section_jbc_description";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "stories_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "programs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "team_members_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "stories_locales" CASCADE;
  DROP TABLE "programs_locales" CASCADE;
  DROP TABLE "team_members_locales" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP INDEX "programs_bullets_locale_idx";
  ALTER TABLE "stories" ADD COLUMN "title" varchar NOT NULL;
  ALTER TABLE "stories" ADD COLUMN "excerpt" varchar NOT NULL;
  ALTER TABLE "stories" ADD COLUMN "date" varchar DEFAULT 'November 13, 2026' NOT NULL;
  ALTER TABLE "stories" ADD COLUMN "author_role" varchar DEFAULT 'Field Notes & Kemitraan';
  ALTER TABLE "stories" ADD COLUMN "duration_or_read_time" varchar DEFAULT '5 min read' NOT NULL;
  ALTER TABLE "stories" ADD COLUMN "image_alt" varchar NOT NULL;
  ALTER TABLE "stories" ADD COLUMN "content" jsonb;
  ALTER TABLE "programs" ADD COLUMN "title_line1" varchar NOT NULL;
  ALTER TABLE "programs" ADD COLUMN "title_line2" varchar NOT NULL;
  ALTER TABLE "programs" ADD COLUMN "description" varchar NOT NULL;
  ALTER TABLE "programs" ADD COLUMN "image_alt" varchar NOT NULL;
  ALTER TABLE "team_members" ADD COLUMN "role" varchar NOT NULL;
  ALTER TABLE "media" ADD COLUMN "alt" varchar NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "tagline" varchar DEFAULT 'Inclusive Education, Family Care & Community Roots.';
  ALTER TABLE "site_settings" ADD COLUMN "address_city" varchar DEFAULT 'Jakarta Selatan, DKI Jakarta 12730' NOT NULL;
  ALTER TABLE "site_settings" ADD COLUMN "jbc_section_jbc_description" varchar DEFAULT 'Kenali Applied Behavior Analysis lebih dekat dan temukan bagaimana pendekatan ini mendukung tumbuh kembang anak Anda.' NOT NULL;
  ALTER TABLE "programs_bullets" DROP COLUMN "_locale";
  ALTER TABLE "contact_submissions" DROP COLUMN "locale";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_contact_submissions_locale";`)
}
