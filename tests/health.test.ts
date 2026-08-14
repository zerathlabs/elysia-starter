import { describe, expect, it } from "vitest";
import { app } from "../src/app.js";

describe("Health Check Endpoint", () => {
  it("GET /api/health should return system status", async () => {
    const response = await app.handle(new Request("http://localhost/api/health"));
    expect(response.status).toBe(200);
    const body = (await response.json()) as {
      success: boolean;
      data: { status: string; uptime: number; database: string };
    };
    expect(body.success).toBe(true);
    expect(body.data.status).toBe("ok");
    expect(typeof body.data.uptime).toBe("number");
  });
});
