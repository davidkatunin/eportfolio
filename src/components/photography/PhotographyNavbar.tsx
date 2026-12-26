"use client";

import { usePathname, useRouter } from "next/navigation";

const photoshoots = [
  { title: "Japan 2026", redirect: "/photography/japan2026" }
];

export default function PhotographyNavbar() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <>
      <nav className="md:hidden sticky top-16 z-40 w-full overflow-x-auto border-b border-[#00f5ff]/30 bg-[#0a0e27]">
        <div className="flex w-max min-w-full items-center gap-6 whitespace-nowrap px-6 py-3">
          <button
            onClick={() => router.push("/photography")}
            aria-current={pathname === "/photography" ? "page" : undefined}
            className={`transition-colors ${
              pathname === "/photography"
                ? "text-[#00f5ff]"
                : "text-gray-300 hover:text-[#00f5ff]"
            }`}
          >
            Overview
          </button>
          {photoshoots.map((shoot) => {
            const isSelected = pathname === shoot.redirect;
            return (
              <button
                key={shoot.redirect}
                onClick={() => router.push(shoot.redirect)}
                aria-current={isSelected ? "page" : undefined}
                className={`transition-colors ${
                  isSelected
                    ? "text-[#00f5ff]"
                    : "text-gray-300 hover:text-[#00f5ff]"
                }`}
              >
                {shoot.title}
              </button>
            );
          })}
        </div>
      </nav>

      <aside className="hidden md:block sticky top-16 z-40 self-start h-[calc(100vh-4rem)] overflow-y-auto w-60 shrink-0 border-r border-[#00f5ff]/30 bg-[#0a0e27] p-6">
        <h2 className="text-[#00f5ff] text-md">
          <button
            onClick={() => router.push("/photography")}
            className={`text-left transition-colors ${
              pathname === "/photography"
                ? "text-[#00f5ff]"
                : "text-gray-300 hover:text-[#00f5ff]"
            }`}
          >
            Overview
          </button>
        </h2>

        <hr className="border-0 border-t border-[#00f5ff]/30 my-5 -mx-6" />

        <nav className="flex flex-col gap-1 text-md">
          {photoshoots.map((shoot) => {
            const isSelected = pathname === shoot.redirect;
            return (
              <button
                key={shoot.redirect}
                onClick={() => router.push(shoot.redirect)}
                className={`text-left transition-colors ${
                  isSelected
                    ? "text-[#00f5ff]"
                    : "text-gray-300 hover:text-[#00f5ff]"
                }`}
              >
                {shoot.title}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
