import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";

export default function Layout() {
  return (
    <div className="h-screen w-screen flex flex-col gap-4 bg-gray-950">
      <div className="flex-none bg-gray-800 h-15">
        <Navbar />
      </div>
      <div className="flex-1 grow bg-gray-800">
        <main className="p-4">
          <Outlet />
        </main>
      </div>
      <div className="flex-initial bg-gray-800">
        <footer className="text-center py-2">Since 2025</footer>
      </div>
    </div>
  );
}
