import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Particles } from "./ui/particles";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative bg-background">
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <Particles
          className="w-full h-full"
          quantity={120}
          ease={70}
          color="#6366f1"
          refresh
        />
      </div>
      <Navbar />
      <main className="flex-1 pt-16 relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
