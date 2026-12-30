import { describe, it, expect } from "vitest";
import { shouldEscalate, computeSupportStats, canSendSupportReply } from "../lib/support.logic";

describe("support rules", () => {
  it("flags configured escalation terms regardless of case", () => {
    expect(shouldEscalate("My item is DAMAGED", ["refund", " damaged "])).toBe(true);
    expect(shouldEscalate("Which tee size should I pick?", ["refund", "damaged", ""])).toBe(false);
  });
  it("requires approval of AI drafts before sending", () => {
    expect(canSendSupportReply("Hello", true, false)).toBe(false);
    expect(canSendSupportReply("Hello", true, true)).toBe(true);
    expect(canSendSupportReply("Human reply", false, false)).toBe(true);
    expect(canSendSupportReply("   ", false, true)).toBe(false);
  });
  it("calculates open, resolved, response time and AI-assisted resolutions", () => {
    const rows = [
      { status: "resolved", ai_assisted: true, created_at: "2026-12-30T09:00:00Z", first_response_at: "2026-12-30T09:02:00Z", resolved_at: "2026-12-30T09:05:00Z" },
      { status: "escalated", ai_assisted: false, created_at: "2026-12-30T09:00:00Z", first_response_at: "2026-12-30T09:04:00Z", resolved_at: null },
      { status: "open", ai_assisted: false, created_at: "2026-12-30T09:00:00Z", first_response_at: null, resolved_at: null },
    ];
    expect(computeSupportStats(rows)).toEqual({ total: 3, open: 2, resolved: 1, escalated: 1, resolutionRate: 33, aiAssistedResolutions: 1, avgFirstResponseMin: 3 });
    expect(computeSupportStats([]).resolutionRate).toBe(0);
  });
});
