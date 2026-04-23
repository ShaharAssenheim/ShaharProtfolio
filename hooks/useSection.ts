"use client";

import { useRef } from "react";
import { useInView, type UseInViewOptions } from "framer-motion";

export function useSection(margin: UseInViewOptions["margin"] = "-80px") {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin });
  return { ref, isInView };
}
