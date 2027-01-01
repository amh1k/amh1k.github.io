import type { Metadata } from "next";
import { HttpResponse } from "@/components/http-response";

export const metadata: Metadata = { title: "404 Not Found" };

export default function NotFound() {
  return (
    <HttpResponse status={404} reason="Not Found" egg="notfound">
      <p>There is nothing at this address. It may have moved when the site was rebuilt.</p>
    </HttpResponse>
  );
}
