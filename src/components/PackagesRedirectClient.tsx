"use client";

import { useRouter } from "next/navigation";
import PackagesSection from "./PackagesSection";

export default function PackagesRedirectClient() {
  const router = useRouter();
  return <PackagesSection onSelectPackage={() => router.push("/#booking")} />;
}
