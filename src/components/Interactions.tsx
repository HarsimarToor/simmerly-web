"use client";

import { useEffect } from "react";
import { initInteractions } from "@/lib/interactions";
import { site, signatureDemos } from "@/site.config";

export default function Interactions() {
  useEffect(
    () =>
      initInteractions({
        messenger: site.messenger,
        showcase: signatureDemos.map((d) => d.name),
      }),
    []
  );
  return null;
}
