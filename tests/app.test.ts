import { describe, expect, it } from "vitest";
import { app } from "../src/app.js";

describe("Root Server Endpoints", () => {
  it("GET / should return 200 OK", async () => {
    const response = await app.handle(new Request("http://localhost/"));
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text).toBe("OK");
  });

  it("GET /unmatched-route should return 404", async () => {
    const response = await app.handle(new Request("http://localhost/unmatched-route"));
    expect(response.status).toBe(404);
    const body = (await response.json()) as { success: boolean; error: string };
    expect(body.success).toBe(false);
    expect(body.error).toBe("Route Not Found");
  });
});
