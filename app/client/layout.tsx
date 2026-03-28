import Starfield from "@/components/effects/Starfield";
import GlowCursor from "@/components/effects/GlowCursor";
import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative min-h-screen">
            <Starfield />
            <GlowCursor />
            <Navigation />
            <main className="relative z-10 pt-20">{children}</main>
            <Footer />
        </div>
    );
}