import { z } from "zod";
import { defineCollection, defineConfig, fields } from "v0-cms/config";

const text = () => z.string().trim().min(1);
const paragraph = () => fields.textarea().min(1);
const requiredImageMetadata = ["imageAlt", "imageWidth", "imageHeight"] as const;

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: "Portfolio copy",
      body: false,
      schema: z.object({
        title: text(),
        offer: text(),
        description: paragraph(),
        processTitle: text(),
        scopeTitle: text(),
        scopeDescription: paragraph(),
        buildTitle: text(),
        buildDescription: paragraph(),
        shipTitle: text(),
        shipDescription: paragraph(),
        contactTitle: text(),
        contactDescription: paragraph(),
        contactEmail: fields.email(),
        workTitle: text(),
        workIntro: paragraph(),
      }),
    }),
    flagships: defineCollection({
      label: "Selected case studies",
      body: false,
      schema: z.object({
        title: text(),
        status: z.enum(["draft", "published"]),
        order: z.number().int().nonnegative(),
        headline: text(),
        problem: paragraph(),
        role: paragraph(),
        deliverable: paragraph(),
        outcome: paragraph(),
        award: text(),
        image: fields.image().regex(/^\/(?:images|v0-cms)\/(?:[a-z0-9_-]+\/)*[a-z0-9_.-]+\.(?:webp|png|jpe?g|avif)$/i).optional(),
        imageAlt: text().optional(),
        imageCaption: text().optional(),
        imageWidth: z.number().int().positive().optional(),
        imageHeight: z.number().int().positive().optional(),
      }).superRefine((entry, ctx) => {
        if (!entry.image) return;

        for (const field of requiredImageMetadata) {
          if (entry[field] === undefined) {
            ctx.addIssue({
              code: "custom",
              path: [field],
              message: "Required when an image is set.",
            });
          }
        }
      }),
    }),
  },
});
