import { AgeGate } from "@/components/AgeGate";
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
import { PRODUCT } from "@/lib/product";
import { SITE_URL } from "@/lib/site";

// No "offers" block: the price is not shown anywhere until Batch Nº 1 launches.
const PRODUCT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: PRODUCT.name,
  image: `${SITE_URL}/images/raksi-bottle.png`,
  description: PRODUCT.notes,
  sku: PRODUCT.id,
  brand: { "@type": "Brand", name: "RAKSI" },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_JSON_LD) }}
      />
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
    </>
  );
}
