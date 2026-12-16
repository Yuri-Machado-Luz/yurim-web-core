import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("GET /og/[kind]", () => {
  it.each(["toString.png", "constructor.png", "__proto__.png", "nope.png"])(
    "retorna 404 para kind inválido %s",
    async (kind) => {
      const response = await GET(new Request("http://localhost/og"), {
        params: Promise.resolve({ kind }),
      });

      expect(response.status).toBe(404);
    },
  );
});
