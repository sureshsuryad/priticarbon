import { guardAdmin, json } from "@/lib/api";
import { listLeads } from "@/lib/admin-queries";

/** GET /api/admin/leads?type=&status=&q=&page= — leads for authorised admins. */
export async function GET(request: Request) {
  const g = await guardAdmin(request);
  if (!g.ok) return g.response;
  const p = new URL(request.url).searchParams;
  const result = await listLeads({
    type: p.get("type") ?? undefined,
    status: p.get("status") ?? undefined,
    q: p.get("q") ?? undefined,
    page: Number(p.get("page") ?? 1) || 1,
  });
  return json(result);
}
