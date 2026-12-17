CREATE TABLE "app_private"."whatsapp_application" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"social_links" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"building" text NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"reviewed_by" text,
	"reviewed_at" timestamp with time zone,
	"invite_sent_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "whatsapp_application_status_check" CHECK ("app_private"."whatsapp_application"."status" in ('pending', 'approved', 'rejected'))
);
--> statement-breakpoint
ALTER TABLE "app_private"."whatsapp_application" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "app_private"."whatsapp_application" ADD CONSTRAINT "whatsapp_application_reviewed_by_user_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "app_private"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "whatsapp_application_email_uidx" ON "app_private"."whatsapp_application" USING btree ("email");--> statement-breakpoint
CREATE INDEX "whatsapp_application_status_created_idx" ON "app_private"."whatsapp_application" USING btree ("status","created_at");