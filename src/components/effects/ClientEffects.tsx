"use client";

import dynamic from "next/dynamic";

const CustomCursor = dynamic(() => import("@/components/effects/CustomCursor"), {
  ssr: false,
});
const MouseSpotlight = dynamic(
  () => import("@/components/effects/MouseSpotlight"),
  { ssr: false }
);
const FloatingParticles = dynamic(
  () => import("@/components/effects/FloatingParticles"),
  { ssr: false }
);

export default function ClientEffects() {
  return (
    <>
      <CustomCursor />
      <MouseSpotlight />
      <FloatingParticles />
    </>
  );
}
