import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_page_program_cards_tilt_direction" AS ENUM('auto', 'left', 'right');
  CREATE TABLE "home_page_program_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_mobile_id" integer,
  	"tilt_direction" "enum_home_page_program_cards_tilt_direction" DEFAULT 'auto' NOT NULL,
  	"fallback_slug" varchar,
  	"fallback_image_path" varchar
  );
  
  CREATE TABLE "home_page_program_cards_locales" (
  	"title_line1" varchar,
  	"title_line2" varchar,
  	"description" varchar,
  	"image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_page" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"hero_image_id" integer,
  	"hero_image_mobile_id" integer,
  	"about_image_id" integer,
  	"about_image_mobile_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_page_locales" (
  	"hero_heading" varchar,
  	"hero_description" varchar,
  	"hero_image_alt" varchar,
  	"about_heading" varchar,
  	"about_description" varchar,
  	"about_image_alt" varchar,
  	"programs_heading" varchar,
  	"news_heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "programs" DROP CONSTRAINT "programs_homepage_image_id_media_id_fk";
  
  DROP INDEX "programs_homepage_image_idx";
  ALTER TABLE "stories" ALTER COLUMN "short_date" DROP DEFAULT;
  ALTER TABLE "stories_locales" ALTER COLUMN "date" DROP DEFAULT;
  ALTER TABLE "stories_locales" ALTER COLUMN "author_role" SET DEFAULT 'Catatan Lapangan & Edukasi';
  ALTER TABLE "stories_locales" ALTER COLUMN "duration_or_read_time" SET DEFAULT '5 menit baca';
  ALTER TABLE "home_page_program_cards" ADD CONSTRAINT "home_page_program_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_program_cards" ADD CONSTRAINT "home_page_program_cards_image_mobile_id_media_id_fk" FOREIGN KEY ("image_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_program_cards" ADD CONSTRAINT "home_page_program_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page_program_cards_locales" ADD CONSTRAINT "home_page_program_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page_program_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_hero_image_mobile_id_media_id_fk" FOREIGN KEY ("hero_image_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_about_image_id_media_id_fk" FOREIGN KEY ("about_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page" ADD CONSTRAINT "home_page_about_image_mobile_id_media_id_fk" FOREIGN KEY ("about_image_mobile_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_page_locales" ADD CONSTRAINT "home_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_page_program_cards_order_idx" ON "home_page_program_cards" USING btree ("_order");
  CREATE INDEX "home_page_program_cards_parent_id_idx" ON "home_page_program_cards" USING btree ("_parent_id");
  CREATE INDEX "home_page_program_cards_image_idx" ON "home_page_program_cards" USING btree ("image_id");
  CREATE INDEX "home_page_program_cards_image_mobile_idx" ON "home_page_program_cards" USING btree ("image_mobile_id");
  CREATE UNIQUE INDEX "home_page_program_cards_locales_locale_parent_id_unique" ON "home_page_program_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_page_program_cards_locales_parent_id_idx" ON "home_page_program_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "home_page_hero_image_idx" ON "home_page" USING btree ("hero_image_id");
  CREATE INDEX "home_page_hero_image_mobile_idx" ON "home_page" USING btree ("hero_image_mobile_id");
  CREATE INDEX "home_page_about_image_idx" ON "home_page" USING btree ("about_image_id");
  CREATE INDEX "home_page_about_image_mobile_idx" ON "home_page" USING btree ("about_image_mobile_id");
  CREATE UNIQUE INDEX "home_page_locales_locale_parent_id_unique" ON "home_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_page_locales_parent_id_idx" ON "home_page_locales" USING btree ("_parent_id");
  ALTER TABLE "programs" DROP COLUMN "show_on_homepage";
  ALTER TABLE "programs" DROP COLUMN "homepage_image_id";
  ALTER TABLE "programs" DROP COLUMN "fallback_home_image";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_page_program_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_page_program_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_page" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_page_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "home_page_program_cards" CASCADE;
  DROP TABLE "home_page_program_cards_locales" CASCADE;
  DROP TABLE "home_page" CASCADE;
  DROP TABLE "home_page_locales" CASCADE;
  ALTER TABLE "stories" ALTER COLUMN "short_date" SET DEFAULT '13/11/2026';
  ALTER TABLE "stories_locales" ALTER COLUMN "author_role" SET DEFAULT 'Field Notes & Kemitraan';
  ALTER TABLE "stories_locales" ALTER COLUMN "duration_or_read_time" SET DEFAULT '5 min read';
  ALTER TABLE "stories_locales" ALTER COLUMN "date" SET DEFAULT 'November 13, 2026';
  ALTER TABLE "programs" ADD COLUMN "show_on_homepage" boolean DEFAULT true;
  ALTER TABLE "programs" ADD COLUMN "homepage_image_id" integer;
  ALTER TABLE "programs" ADD COLUMN "fallback_home_image" varchar;
  ALTER TABLE "programs" ADD CONSTRAINT "programs_homepage_image_id_media_id_fk" FOREIGN KEY ("homepage_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "programs_homepage_image_idx" ON "programs" USING btree ("homepage_image_id");
  DROP TYPE "public"."enum_home_page_program_cards_tilt_direction";`)
}
