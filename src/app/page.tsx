import { AgeGate } from "@/components/AgeGate";
import { CartDrawer } from "@/components/CartDrawer";
import { ElevationRail } from "@/components/ElevationRail";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { FieldNotes } from "@/components/sections/FieldNotes";
import { Terraces } from "@/components/sections/Terraces";
import { Serve } from "@/components/sections/Serve";
import { Bottle } from "@/components/sections/Bottle";
import { Press } from "@/components/sections/Press";
import { Newsletter } from "@/components/sections/Newsletter";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <AgeGate />
      <ElevationRail />
      <Nav />
      <main id="top">
        <Hero />
        <Statement />
        <FieldNotes />
        <Terraces />
        <Serve />
        <Bottle />
        <Press />
        <Newsletter />
        <Footer />
      </main>
      <CartDrawer />
    </>
  );
}
