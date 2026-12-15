import { describe, expect, it } from "vitest";
import config from "../../v0-cms.config";

const flagship = {
  title: "Budget explorer",
  status: "published",
  order: 0,
  headline: "Explore where public funds go",
  problem: "Budget data is hard to navigate.",
  role: "Product engineer",
  deliverable: "An interactive budget explorer",
  outcome: "Readers can compare allocations.",
  award: "Best civic prototype",
};

const image = {
  image: "/v0-cms/flagships/budget.webp",
  imageAlt: "  Budget explorer showing spending by category  ",
  imageWidth: 1200,
  imageHeight: 800,
};

const validate = config.collections.flagships.schema["~standard"].validate;

describe("flagship image metadata", () => {
  it.each(["imageAlt", "imageWidth", "imageHeight"])(
    "rejects an image missing %s",
    async (field) => {
      const result = await validate({ ...flagship, ...image, [field]: undefined });
      expect(result.issues?.map(({ path }) => path)).toEqual([[field]]);
    },
  );

  it("identifies every missing field when only an image is set", async () => {
    const result = await validate({ ...flagship, image: image.image });
    expect(result.issues?.map(({ path }) => path)).toEqual([
      ["imageAlt"],
      ["imageWidth"],
      ["imageHeight"],
    ]);
  });

  it("accepts an image with alt text and dimensions but no caption", async () => {
    const result = await validate({ ...flagship, ...image });
    expect(result).toMatchObject({
      value: { imageAlt: "Budget explorer showing spending by category" },
    });
  });

  it("accepts a flagship without an image or image metadata", async () => {
    const result = await validate(flagship);
    expect(result.issues).toBeUndefined();
  });
});
