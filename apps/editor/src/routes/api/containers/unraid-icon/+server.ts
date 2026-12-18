import { json } from "#lib/server/editor.ts";
// ADR-0027 (2026-12-18): a container's Unraid icon picked in the icon finder, downloaded into Glance's assets folder.
// The container is named (`sock`: the widget's sock-path); its address comes from Docker's list, never from here.
export const POST = async ({ request }: { request: Request }) => {
  const body = (await request.json().catch(() => ({}))) as { sock?: unknown; name?: unknown };
  const name = typeof body.name === "string" ? body.name : "";
  return json((e) => e.containerUnraidIcon(typeof body.sock === "string" && body.sock ? body.sock : undefined, name));
};
