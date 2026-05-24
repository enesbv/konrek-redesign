"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { usePathname } from "next/navigation";
import ScaleWrapper from "@/components/layout/ScaleWrapper";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <ScaleWrapper>
      <div className={`flex flex-col h-full relative ${isHome ? 'bg-transparent' : 'bg-slate-50'}`}>
        <Header />
        <main className="flex-grow flex flex-col relative z-10">{children}</main>
        {!isHome && <Footer />}
      </div>
    </ScaleWrapper>
  );
}
