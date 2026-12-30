/** Client-safe support rules, shared with regression tests. */
export function shouldEscalate(text: string, keywords: string[]) {
  const t = text.toLowerCase();
  return keywords.some((k) => k.trim() && t.includes(k.trim().toLowerCase()));
}

export function computeSupportStats(
  rows: { status: string; ai_assisted: boolean; created_at: string; first_response_at: string | null; resolved_at: string | null }[],
) {
  const resolved = rows.filter((r) => r.status === "resolved");
  const responded = rows.filter((r) => r.first_response_at);
  const avgFirstResponseMin = responded.length
    ? responded.reduce((s, r) => s + (new Date(r.first_response_at!).getTime() - new Date(r.created_at).getTime()), 0) /
      responded.length /
      60000
    : 0;
  return {
    total: rows.length,
    open: rows.filter((r) => r.status !== "resolved").length,
    resolved: resolved.length,
    escalated: rows.filter((r) => r.status === "escalated").length,
    resolutionRate: rows.length ? Math.round((resolved.length / rows.length) * 100) : 0,
    aiAssistedResolutions: resolved.filter((r) => r.ai_assisted).length,
    avgFirstResponseMin: Math.round(avgFirstResponseMin * 10) / 10,
  };
}


export function canSendSupportReply(content: string, aiDrafted: boolean, approved: boolean) {
  return Boolean(content.trim()) && (!aiDrafted || approved);
}
