import users from "../sampledata";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  // Get params for dynamic routes
  const { id } = await context.params;
  const user = users.find((user) => user.id == Number(id));
  if (user) {
    return new Response(JSON.stringify(user), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } else {
    return new Response(JSON.stringify({ msg: "User not found" }), {
      headers: { "Content-Type": "application/json" },
      status: 404,
    });
  }
}
