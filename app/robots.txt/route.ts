export const dynamic = "force-static";

export function GET() {
  const text = `# hello, crawler. everything here is public. be nice.
User-agent: *
Allow: /

# humans: /humans.txt
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
