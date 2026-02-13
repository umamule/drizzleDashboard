CREATE TABLE "cost_centers" (
	"id" serial PRIMARY KEY NOT NULL,
	"plant_id" integer,
	"dep_id" integer,
	"cost_center_name" varchar(255) NOT NULL,
	"cost_center_code" varchar(255),
	"description" text,
	CONSTRAINT "cost_centers_cost_center_code_unique" UNIQUE("cost_center_code")
);
--> statement-breakpoint
ALTER TABLE "cost_center" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "cost_center" CASCADE;--> statement-breakpoint
ALTER TABLE "work_center" DROP CONSTRAINT "work_center_cost_center_id_cost_center_id_fk";
--> statement-breakpoint
ALTER TABLE "cost_centers" ADD CONSTRAINT "cost_centers_plant_id_plant_id_fk" FOREIGN KEY ("plant_id") REFERENCES "public"."plant"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cost_centers" ADD CONSTRAINT "cost_centers_dep_id_department_id_fk" FOREIGN KEY ("dep_id") REFERENCES "public"."department"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "work_center" ADD CONSTRAINT "work_center_cost_center_id_cost_centers_id_fk" FOREIGN KEY ("cost_center_id") REFERENCES "public"."cost_centers"("id") ON DELETE no action ON UPDATE no action;