import users from "./sampledata";
export async function GET() {
  return new Response(JSON.stringify(users));
}
