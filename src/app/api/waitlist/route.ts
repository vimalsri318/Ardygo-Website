export function POST() {
  return Response.json(
    {
      error: "Waitlist storage is not configured yet.",
      code: "SERVICE_NOT_CONFIGURED",
    },
    { status: 503 },
  );
}
