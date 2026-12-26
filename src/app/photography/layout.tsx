import PhotographyNavbar from "../../components/photography/PhotographyNavbar";

export default function PhotographyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full pt-16 min-h-screen bg-[#0a0e27] text-white">
      <div className="flex w-full min-h-[calc(100vh-4rem)] flex-col md:flex-row">
        <PhotographyNavbar />
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}