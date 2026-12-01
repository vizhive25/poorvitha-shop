// Client-safe shared types and helpers.
export type Category = { slug: string; name: string; blurb: string; guide?: string[] }; // guide: short buying advice shown under the products
export type Product = {
  slug: string; name: string; brand: string; category: string;
  price: number; mrp: number; stock: number; featured?: boolean;
  highlights: string[]; description: string;
  priceOnRequest?: boolean; // no price set yet: shown as "Price on request", cannot be ordered
  images?: string[]; // files in public/products/, first is the main image
  videos?: string[]; // YouTube or Instagram post links, shown as embedded players on the product page
};

export const categories: Category[] = [
  { slug: "smartphones", name: "Smartphones", blurb: "Android smartphones, 4G and 5G", guide: [
    "Poorvitha Mobiles sells smartphones from itel, Ringme and Snexian, with delivery across India from our shop in Bangalore.",
    "Compare RAM and storage, battery capacity, display size and camera. More RAM and storage keep apps and photos smooth, and a bigger battery lasts longer between charges.",
    "Phones carry the manufacturer's warranty. You can pay online, or choose Cash on Delivery on smaller orders. Not sure which phone to pick? Call us or message us on WhatsApp.",
  ] },
  { slug: "feature-phones", name: "Feature Phones", blurb: "Keypad phones with big batteries", guide: [
    "Feature (keypad) phones are simple phones for calls and messages. They have long battery life, loud speakers, a torch and FM radio, and are easy to use.",
    "They suit elders, a backup phone, a work phone or children. Compare battery capacity, display size, dual or multiple SIM slots, Bluetooth and Type-C charging.",
    "Phones carry a warranty. You can pay online, or choose Cash on Delivery on smaller orders. Not sure which one to pick? Call us or message us on WhatsApp.",
  ] },
  { slug: "smartwatches", name: "Smartwatches", blurb: "Bluetooth calling & fitness watches", guide: [
    "Smartwatches here include Bluetooth calling watches and fitness watches from itel, Oraimo and Noise. They show calls and messages on your wrist and can track steps, heart rate and sleep.",
    "Before you buy, check the display type and size, battery life, water resistance and whether the watch works with your phone (Android or iPhone). Read each product page for the exact features.",
  ] },
  { slug: "chargers-cables", name: "Chargers & Cables", blurb: "Fast chargers, car chargers, cables", guide: [
    "Pick a charger that matches your phone: check the wattage and the port type (USB-A or Type-C). A cable should support the same charging power as the charger to get fast charging.",
    "Type-C to Type-C cables suit newer phones and many laptops. Car chargers charge your phone on the move. Use brand cables and chargers, as poor-quality ones can heat up or charge slowly.",
  ] },
  { slug: "wireless-audio", name: "Wireless Audio", blurb: "TWS earbuds & neckbands", guide: [
    "TWS earbuds are fully wireless and charge in a small case. Neckbands sit around your neck and usually give longer playtime.",
    "Compare playtime, Bluetooth version, call quality (ENC) or noise cancellation (ANC), and water resistance. All products here are from brands we sell with warranty.",
  ] },
  { slug: "wired-earphones", name: "Wired Earphones", blurb: "Earphones with mic", guide: [
    "Wired earphones need no charging and work every time you plug them in. Check which port your phone has, a 3.5 mm jack or a Type-C port, before you buy. Choose a model with a microphone if you take calls.",
  ] },
  { slug: "home-kitchen", name: "Home & Kitchen", blurb: "Induction stoves and infrared cooktops", guide: [
    "Induction stoves heat the pan directly and need flat, magnetic-base cookware. Infrared cooktops work with a wider range of cookware. Compare power in watts, cooking modes and safety features such as auto shut-off.",
    "Home appliances carry the manufacturer's warranty. Ask us if you want help choosing.",
  ] },
  { slug: "solar-lights", name: "Solar Lights", blurb: "Rechargeable solar flood lights", guide: [
    "Solar flood lights charge from sunlight during the day and light up at night, so there is no electricity bill. Put the panel where it gets direct sun for most of the day.",
    "Compare the panel size, battery capacity, light output and how many hours the light works after a full charge.",
  ] },
  { slug: "smart-gadgets", name: "Smart Gadgets", blurb: "AI recorders and home appliances", guide: [
    "A mix of smart devices and home appliances, such as AI voice recorders and washing machines. Open a product to see its features, and call or message us if you want help choosing.",
  ] },
  { slug: "speakers-powerbanks", name: "Speakers & Power Banks", blurb: "Bluetooth speakers and power banks", guide: [
    "For a Bluetooth speaker, compare power output, battery life and water resistance. For a power bank, the capacity in mAh tells you roughly how many times it can charge your phone.",
    "Choose a power bank whose output matches your phone's charging speed, and check its size and weight if you carry it every day.",
  ] },
];

/** The old single "Mobile Phones" category was split in two; its address now goes to Smartphones. */
export const LEGACY_CATEGORY: Record<string, string> = { "mobile-phones": "smartphones" };

/** Decides whether a phone is a feature (keypad) phone, from its name and features. Used when loading the starter catalogue. */
export const isFeaturePhone = (name: string, highlights: string[] = []): boolean =>
  /feature phone|keypad|king voice|flip|circle 1|2165|\bit\d{4}|ace \d|super guru|guru|rock |bravo|bold 777|bold 40k|\bcare\b|tough|muzik|aqua|king signal|power 450|supreme|\br\d{3,4}\b|royal|legend|jumbo|bold z|bold x|\b31\dc|\b316|mini \d|micro \d|bold 70c/i.test(`${name} ${highlights.join(" ")}`);

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
/** Trims a product to what a product card needs, so listing pages don't ship long descriptions to the browser. */
export const slim = (p: Product): Product => ({ ...p, highlights: [], description: "", images: p.images?.slice(0, 1), videos: undefined });

/** Small (480px) copy of a catalogue photo, for cards and tiles. Other images (e.g. admin uploads) are returned unchanged. */
export const thumb = (src: string): string =>
  src.startsWith("/products/") && !src.startsWith("/products/_t/") ? `/products/_t/${src.slice("/products/".length)}.webp` : src;

/**
 * Turns a pasted YouTube or Instagram link into a safe embed address (anything else returns null).
 * Only these two sites are allowed, and the link itself is never used as the embed address.
 */
export function videoEmbed(url: string): { kind: "youtube" | "instagram"; src: string; link: string } | null {
  let u: URL;
  try { u = new URL(url.trim()); } catch { return null; }
  if (u.protocol !== "https:") return null;
  const host = u.hostname.replace(/^(www|m)\./, "");
  if (host === "youtu.be" || host === "youtube.com") {
    const m = host === "youtu.be" ? u.pathname.match(/^\/([\w-]{11})/) : (u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/) ?? (u.pathname === "/watch" ? ["", u.searchParams.get("v") ?? ""] : null));
    return m && /^[\w-]{11}$/.test(m[1]) ? { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${m[1]}`, link: `https://www.youtube.com/watch?v=${m[1]}` } : null;
  }
  if (host === "instagram.com") {
    const m = u.pathname.match(/^\/(?:[\w.]+\/)?(p|reel|tv)\/([\w-]+)/);
    return m ? { kind: "instagram", src: `https://www.instagram.com/${m[1]}/${m[2]}/embed`, link: `https://www.instagram.com/${m[1]}/${m[2]}/` } : null;
  }
  return null;
}

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
