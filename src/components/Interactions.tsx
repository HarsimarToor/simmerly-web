"use client";

import { useEffect } from "react";
import { initInteractions } from "@/lib/interactions";
import { site, demos, signatureDemos } from "@/site.config";

export default function Interactions() {
  useEffect(
    () =>
      initInteractions({
        messenger: site.messenger,
        trailImages: [...demos, ...signatureDemos].map((d) => d.image),
        showcase: [...demos, ...signatureDemos].map((d) => d.name),
      }),
    []
  );
  return null;
}
