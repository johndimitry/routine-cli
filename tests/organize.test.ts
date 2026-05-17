import { describe, expect, it } from "vitest";
import { createOrganizePlan } from "../src/lib/organize.js";

describe("createOrganizePlan", () => {
  it("returns a plan grouped by extension", async () => {
    const plan = await createOrganizePlan("tests/fixtures", {
      documents: ["txt"],
      images: ["png"],
    });

    expect(plan).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          group: "documents",
          extension: "txt",
        }),
        expect.objectContaining({
          group: "images",
          extension: "png",
        }),
      ]),
    );
  });
});
