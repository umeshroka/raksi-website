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

// "PreOrder" rather than "InStock": there's no checkout yet (see
// api/interest/route.ts), so InStock would overstate what the site can do.
const PRODUCT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: PRODUCT.name,
  image: `${SITE_URL}/images/raksi-bottle.png`,
  description: PRODUCT.notes,
  sku: PRODUCT.id,
  brand: { "@type": "Brand", name: "RAKSI" },
  offers: {
    "@type": "Offer",
    url: SITE_URL,
    priceCurrency: "USD",
    price: PRODUCT.price,
    availability: "https://schema.org/PreOrder",
  },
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
