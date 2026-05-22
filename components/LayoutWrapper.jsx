"use client";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { usePathname } from "next/navigation";

export default function LayoutWrapper({ children }) {

  const pathname = usePathname();

  const authPages = [
    "/login",
  ];

  const isAuthPage = authPages.includes(pathname);

  if (isAuthPage) {
    return children;
  }

  return (

    <div className="min-h-screen flex main-bg animated-bg overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN */}
      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">

        {/* NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">

          <div className="w-full max-w-[1720px] mx-auto px-4 md:px-6 xl:px-8 py-6 space-y-6">

            {children}

          </div>

        </main>

      </div>

    </div>

  );

}