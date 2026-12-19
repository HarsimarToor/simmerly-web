"use client";

import { useEffect } from "react";
import { initInteractions } from "@/lib/interactions";
import { site, demos } from "@/site.config";

export default function Interactions() {
  useEffect(() => initInteractions({ messenger: site.messenger, trailImages: demos.map((d) => d.image) }), []);
  return null;
}
