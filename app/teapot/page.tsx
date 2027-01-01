import type { Metadata } from "next";
import { HttpResponse } from "@/components/http-response";

export const metadata: Metadata = { title: "418 I’m a teapot", robots: { index: false } };

export default function TeapotPage() {
  return (
    <HttpResponse status={418} reason="I’m a teapot" egg="teapot">
      <p>
        You asked for coffee. This server is a teapot and refuses to brew it, as{" "}
        <a href="https://www.rfc-editor.org/rfc/rfc2324">RFC 2324</a> says it should.
      </p>
      <pre className="teapot" aria-hidden="true">{`           ;,'
     _o_    ;:;'
 ,-.'---\`.__ ;
((j\`=====',-'
 \`-\\     /
    \`-=-'`}</pre>
    </HttpResponse>
  );
}
