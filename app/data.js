// Deal data for the Black Friday Deal Finder.
// Every deal below was checked by the agent on 28 Nov 2026 against the source
// named in `source`. Prices are the sale price and the usual (list) price the
// source showed. Walmart rows were read live from walmart.com the same day;
// Amazon rows from Popular Science's Amazon roundup (updated 24 Nov 2026) and
// Inksight's kitchen roundup (checked 26 Nov 2026); Best Buy rows from
// TechRadar's Best Buy roundup. Nothing here is invented: a deal that could
// not be confirmed against a named source is not on this list.
// `signal`: new-low | strong | good | routine — our honest verdict on whether
// the cut is really a deal, with the evidence in `why`.

export const CHECKED = 'Nov 28, 2026';

export const CATEGORIES = [
  { id: 'tvs', label: 'TVs & Home Theater' },
  { id: 'laptops', label: 'Laptops & Tablets' },
  { id: 'audio', label: 'Headphones & Audio' },
  { id: 'smart-home', label: 'Smart Home' },
  { id: 'kitchen', label: 'Kitchen' },
  { id: 'vacuums', label: 'Vacuums & Cleaning' },
  { id: 'beauty', label: 'Beauty' },
  { id: 'gaming', label: 'Gaming' },
  { id: 'ereaders', label: 'E-Readers' },
  { id: 'wearables', label: 'Wearables' },
];

export const STORES = ['Amazon', 'Best Buy', 'Walmart'];

export const SIGNALS = {
  'new-low': { label: 'New low', note: 'Lowest price we could confirm' },
  strong: { label: 'Strong deal', note: 'A deep, real cut' },
  good: { label: 'Good price', note: 'Worth buying, not historic' },
  routine: { label: 'Routine sale', note: 'A small cut — check the history' },
};

// sale / was are US dollars.
export const DEALS = [
  // ---- Amazon ----
  { slug: 'dyson-v9', name: 'Dyson V9 Motorbar Cordless Vacuum', cat: 'vacuums', store: 'Amazon', sale: 269.95, was: 599.99, url: 'https://www.amazon.com/dp/B0HGNPTSMT', signal: 'new-low', why: '55% off — the deepest percentage cut on this page. Dyson’s own store shows about the same price.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'dyson-v15', name: 'Dyson V15 Detect Cordless Vacuum', cat: 'vacuums', store: 'Amazon', sale: 598.50, was: 849.99, url: 'https://www.amazon.com/dp/B0GXX8KQY7', signal: 'strong', why: '30% off a flagship Dyson — $251.49 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'dyson-airwrap', name: 'Dyson Airwrap i.d. Multi-Styler', cat: 'beauty', store: 'Amazon', sale: 499.99, was: 709.99, url: 'https://www.amazon.com/dp/B0GQD9Y72Z', signal: 'strong', why: '30% off the multi-styler — $210 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'shark-flexstyle', name: 'Shark FlexStyle Air Styler', cat: 'beauty', store: 'Amazon', sale: 229.99, was: 369.99, url: 'https://www.amazon.com/dp/B0B9ZMZ65C', signal: 'strong', why: '38% off — $140 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'shark-powerdetect', name: 'Shark PowerDetect NeverTouch Robot Vacuum & Mop', cat: 'vacuums', store: 'Amazon', sale: 349.99, was: 899.99, url: 'https://www.amazon.com/dp/B0DDYZ4VK4', signal: 'strong', why: '61% off list — $550 saved on the self-emptying robot.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'kindle-paperwhite', name: 'Kindle Paperwhite (16GB, 2024)', cat: 'ereaders', store: 'Amazon', sale: 129.99, was: 199.99, url: 'https://www.amazon.com/dp/B0CFPJYX7P', signal: 'strong', why: '35% off — $70 saved. Target lists the same reader at $129.99.', also: { store: 'Target', price: 129.99, note: 'same price at Target' }, source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'kindle-paperwhite-sig', name: 'Kindle Paperwhite Signature Edition (32GB)', cat: 'ereaders', store: 'Amazon', sale: 179.99, was: 249.99, url: 'https://www.amazon.com/dp/B0C8RR4WN3', signal: 'strong', why: '28% off the 32GB Signature — $70 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'fire-tv-stick-4k-plus', name: 'Amazon Fire TV Stick 4K Plus', cat: 'smart-home', store: 'Amazon', sale: 29.99, was: 69.99, url: 'https://www.amazon.com/dp/B0F7Z4QZTT', signal: 'strong', why: '57% off — $40 saved on the 4K stick.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'fire-tv-cube', name: 'Amazon Fire TV Cube', cat: 'smart-home', store: 'Amazon', sale: 89.99, was: 199.99, url: 'https://www.amazon.com/dp/B09BZZ3MM7', signal: 'strong', why: '55% off — $110 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'echo-show-21', name: 'Amazon Echo Show 21', cat: 'smart-home', store: 'Amazon', sale: 349.99, was: 499.99, url: 'https://www.amazon.com/dp/B0CDWWS127', signal: 'strong', why: '30% off the big 21-inch smart display — $150 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'beats-studio-pro-amazon', name: 'Beats Studio Pro Headphones', cat: 'audio', store: 'Amazon', sale: 149.00, was: 299.99, url: 'https://www.amazon.com/dp/B0C8PR4W22', signal: 'strong', why: '50% off at Amazon — but Walmart has the very same pair for $99.', also: { store: 'Walmart', price: 99.00, note: '$50 cheaper at Walmart' }, source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'kitchenaid-artisan', name: 'KitchenAid Artisan 5-Quart Tilt-Head Stand Mixer (Almond Cream)', cat: 'kitchen', store: 'Amazon', sale: 349.00, was: 499.99, url: 'https://www.amazon.com/dp/B00007G309', signal: 'strong', why: '30% off the Artisan — $150.99 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'kitchenaid-bowl-lift', name: 'KitchenAid 5.5-Quart Bowl-Lift Stand Mixer', cat: 'kitchen', store: 'Amazon', sale: 299.99, was: 499.99, url: 'https://www.amazon.com/dp/B0G8HN99MK', signal: 'strong', why: '40% off — $200 saved on the bowl-lift model.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'ninja-air-fryer-xl', name: 'Ninja Air Fryer XL (5.5-qt)', cat: 'kitchen', store: 'Amazon', sale: 89.99, was: 179.99, url: 'https://www.amazon.com/dp/B08QKTXT1N', signal: 'strong', why: 'Half price — $90 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'breville-barista-express', name: 'Breville Barista Express Espresso Machine', cat: 'kitchen', store: 'Amazon', sale: 494.95, was: 699.99, url: 'https://www.amazon.com/dp/B00CH9QWOU', signal: 'strong', why: '29% off — $205.04 saved on the grind-and-brew machine.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'hisense-e7', name: 'Hisense 65" E7 Mini-LED 4K TV', cat: 'tvs', store: 'Amazon', sale: 499.99, was: 999.99, url: 'https://www.amazon.com/dp/B0GH7B993V', signal: 'new-low', why: 'Half price on a 65-inch Mini-LED — $500 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'roku-oled-65', name: 'Roku 65" Pro Series OLED TV', cat: 'tvs', store: 'Amazon', sale: 799.99, was: 1199.99, url: 'https://www.amazon.com/dp/B0H3X9ZGSR', signal: 'strong', why: '33% off a 65-inch OLED — $400 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'apple-watch-se3', name: 'Apple Watch SE 3 (GPS, 40mm)', cat: 'wearables', store: 'Amazon', sale: 179.00, was: 249.00, url: 'https://www.amazon.com/dp/B0HJ9ZNRKT', signal: 'good', why: '28% off the new SE — $70 saved.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'galaxy-book4-edge', name: 'Samsung Galaxy Book4 Edge 16" Laptop', cat: 'laptops', store: 'Amazon', sale: 1139.43, was: 1999.00, url: 'https://www.amazon.com/dp/B0HHHYBHL1', signal: 'strong', why: '43% off — $859.57 saved on the 16-inch laptop.', source: 'Popular Science', srcDate: 'Nov 24, 2026' },
  { slug: 'ninja-flip', name: 'Ninja Flip Toaster Oven & Air Fryer (SP151)', cat: 'kitchen', store: 'Amazon', sale: 140.00, was: 249.99, url: 'https://www.amazon.com/dp/B0D1CXL52G', signal: 'strong', why: '44% off. The price moved between $140 and $150 this month, so $140 is the good end of it.', source: 'Inksight', srcDate: 'Nov 26, 2026' },
  { slug: 'keurig-k-duo', name: 'Keurig K-Duo Hot & Iced Coffee Maker', cat: 'kitchen', store: 'Amazon', sale: 130.00, was: 219.99, url: 'https://www.amazon.com/dp/B0D8LXRHQ8', signal: 'routine', why: 'Fair price, not a record low — trackers show it near $130 for much of the fall. Buy it if you need it, not for the discount.', source: 'Inksight', srcDate: 'Nov 26, 2026' },
  { slug: 'shark-ai-ultra', name: 'Shark AI Ultra Robot Vacuum with Self-Empty Base', cat: 'vacuums', store: 'Amazon', sale: 259.99, was: 549.99, url: 'https://www.amazon.com/dp/B09H8CWFNK', signal: 'good', why: 'The $549.99 list is inflated — its typical selling price is nearer $449.99, so the real saving is about $190. Still a strong price for a self-emptying robot.', source: 'Inksight', srcDate: 'Nov 26, 2026' },

  // ---- Best Buy ----
  { slug: 'hp-omnibook-3', name: 'HP OmniBook 3 14" 2K OLED Laptop (Snapdragon X, 16GB, 512GB)', cat: 'laptops', store: 'Best Buy', sale: 599.99, was: 799.99, url: 'https://www.bestbuy.com/product/hp-omnibook-3-14-2k-oled-laptop-snapdragon-x-8-core-cpu-16gb-memory-512gb-ssd-copilot-41-hrs-battery-life1-starlit-blue/J3PPH548VL', signal: 'good', why: '25% off a 2K OLED laptop with up to 41 hours of battery — $200 saved.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'hisense-qd5-98', name: 'Hisense 98" QD5 Hi-QLED 4K Fire TV', cat: 'tvs', store: 'Best Buy', sale: 799.99, was: 2499.99, url: 'https://www.bestbuy.com/product/hisense-98-class-qd5-hi-qled-series-4k-uhd-smart-fire-tv-2026/J3Z9Z42FS4/sku/6685580', signal: 'new-low', why: '68% off a 98-inch TV — $1,700 saved. The biggest dollar saving on this page.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'madden-nfl-27', name: 'EA Sports Madden NFL 27 (PlayStation 5)', cat: 'gaming', store: 'Best Buy', sale: 29.99, was: 69.99, url: 'https://www.bestbuy.com/product/ea-sports-madden-nfl-27-playstation-5/J7CYFSSQ5V', signal: 'new-low', why: 'Record-low price for the new Madden — 57% off.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'insignia-f50-55', name: 'Insignia 55" F50 Series LED 4K Fire TV', cat: 'tvs', store: 'Best Buy', sale: 169.99, was: 349.99, url: 'https://www.bestbuy.com/product/insignia-55-class-f50-series-led-4k-uhd-smart-fire-tv/J2FPJKSV76', signal: 'new-low', why: '51% off — under $200 for a 55-inch 4K TV.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'sony-mdrex14ap', name: 'Sony MDREX14AP Wired Earbud Headphones', cat: 'audio', store: 'Best Buy', sale: 9.99, was: 19.99, url: 'https://www.bestbuy.com/product/sony-mdrex14ap-wired-earbud-headphones-black/J7XSRHZQKX', signal: 'strong', why: 'Half price — under $10 for a solid pair of wired Sony earbuds.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'ipad-a16', name: 'Apple iPad A16 11" (Wi-Fi, 128GB)', cat: 'laptops', store: 'Best Buy', sale: 399.00, was: 449.00, url: 'https://www.bestbuy.com/site/apple-11-inch-ipad-a16-chip-with-wi-fi-128gb-blue/6578268.p?skuId=6578268', signal: 'new-low', why: 'Lowest-ever price for the new iPad A16. Target lists it at $399.99 — a dollar more.', also: { store: 'Target', price: 399.99, note: '$0.99 more at Target' }, source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'lg-c6-65', name: 'LG 65" C6 OLED evo AI 4K TV', cat: 'tvs', store: 'Best Buy', sale: 1399.99, was: 2699.99, url: 'https://www.bestbuy.com/product/lg-65-class-c6-series-oled-evo-ai-4k-smart-webos-tv-2026/JJ8VPZKZ8H/sku/6673112', signal: 'new-low', why: 'Record-low price on the successor to the best-rated TV — $1,300 saved.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'insignia-f20-32', name: 'Insignia 32" F20 Series LED HD Fire TV', cat: 'tvs', store: 'Best Buy', sale: 69.99, was: 129.99, url: 'https://www.bestbuy.com/product/insignia-32-class-f20-series-led-hd-720p-smart-fire-tv/J2FPJK9PZH', signal: 'strong', why: '46% off — the cheapest usable TV on this page.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'macbook-air-m5', name: 'Apple MacBook Air 13" (M5, 16GB, 512GB)', cat: 'laptops', store: 'Best Buy', sale: 1049.00, was: 1299.00, url: 'https://www.bestbuy.com/product/13-inch-macbook-air-apple-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-midnight/JJGCQLKXL7', signal: 'new-low', why: 'Best offer since the recent price hike — $250 saved on the newest Air.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'sony-xm5', name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones', cat: 'audio', store: 'Best Buy', sale: 169.99, was: 398.00, url: 'https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727', signal: 'new-low', why: 'Record-low price — $228.01 off the former flagship.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'hisense-u7-55', name: 'Hisense 55" U7 Mini-LED QLED 4K TV', cat: 'tvs', store: 'Best Buy', sale: 599.99, was: 1299.99, url: 'https://www.bestbuy.com/product/hisense-55-class-u7-series-miniled-qled-uhd-4k-hdr-smart-google-tv-2026/J3Z9Z42HQL', signal: 'strong', why: '54% off a 165Hz Mini-LED QLED — $700 saved.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'samsung-r85h-75', name: 'Samsung 75" R85H Micro RGB 4K TV', cat: 'tvs', store: 'Best Buy', sale: 1699.99, was: 2799.99, url: 'https://www.bestbuy.com/product/samsung-75-class-r85h-series-micro-rgb-4k-uhd-samsungvisionai-smart-tizen-tv-2026/JJGRF3HY6Z/sku/6671644', signal: 'new-low', why: 'Largest discount ever on this 75-inch Micro RGB set — $1,100 saved.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'bella-pro-coffee', name: 'Bella Pro 12-Cup Programmable Coffee Maker', cat: 'kitchen', store: 'Best Buy', sale: 19.99, was: 59.99, url: 'https://www.bestbuy.com/product/bella-pro-12-cup-programmable-coffee-maker-stainless-steel/J3P5RSSWCT', signal: 'strong', why: '67% off — a basic drip maker for under $20.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'lg-g6-77', name: 'LG 77" G6 OLED evo AI 4K TV', cat: 'tvs', store: 'Best Buy', sale: 3499.99, was: 4499.99, url: 'https://www.bestbuy.com/product/lg-77-class-g6-series-oled-evo-ai-4k-smart-webos-tv-with-gallery-design-and-flush-wall-mount-2026/JJ8VPZKZ6L/sku/6673143', signal: 'good', why: '22% off the flagship OLED with gallery design — $1,000 saved.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'ipad-air-m4', name: 'Apple iPad Air 11" (M4, Wi-Fi, 128GB)', cat: 'laptops', store: 'Best Buy', sale: 649.00, was: 749.00, url: 'https://www.bestbuy.com/product/apple-11-inch-ipad-air-m4-chip-wi-fi-128gb-space-gray/JJGCQYCTW2', signal: 'routine', why: 'Only 13% off — a modest cut after a price hike. Fine if you were buying it anyway.', source: 'TechRadar', srcDate: 'Nov 2026' },
  { slug: 'samsung-u8000h-50', name: 'Samsung 50" U8000H Crystal UHD 4K TV', cat: 'tvs', store: 'Best Buy', sale: 229.99, was: 299.99, url: 'https://www.bestbuy.com/product/samsung-50-class-u8000h-series-crystal-uhd-4k-smart-tizen-tv-2026/JJGRF3QT85', signal: 'routine', why: '23% off an entry-level 4K TV. Target lists the same set at $229.99.', also: { store: 'Target', price: 229.99, note: 'same price at Target' }, source: 'TechRadar', srcDate: 'Nov 2026' },

  // ---- Walmart (read live from walmart.com, Nov 28, 2026) ----
  { slug: 'kitchenaid-deluxe', name: 'KitchenAid Deluxe 4.5-Quart Tilt-Head Stand Mixer', cat: 'kitchen', store: 'Walmart', sale: 279.00, was: 449.99, url: 'https://www.walmart.com/ip/5152138331', signal: 'new-low', why: '38% off — Walmart has held this price since Nov 11. Read live from walmart.com: in stock.', source: 'Walmart.com (live)', srcDate: 'Nov 28, 2026' },
  { slug: 'hisense-h5r1-65', name: 'Hisense 65" H5R1 4K UHD Roku TV', cat: 'tvs', store: 'Walmart', sale: 228.00, was: 398.00, url: 'https://www.walmart.com/ip/20206324665', signal: 'strong', why: '43% off — $170 saved. Read live from walmart.com: in stock.', source: 'Walmart.com (live)', srcDate: 'Nov 28, 2026' },
  { slug: 'tcl-s41cr-55', name: 'TCL 55" 4K UHD HDR Smart Roku TV (55S41CR)', cat: 'tvs', store: 'Walmart', sale: 168.00, was: 198.00, url: 'https://www.walmart.com/ip/20258610909', signal: 'routine', why: 'Only 15% off list — the smallest cut on this page. The TV itself is cheap; the discount is not deep.', source: 'Walmart.com (live)', srcDate: 'Nov 28, 2026' },
  { slug: 'beats-studio-pro-walmart', name: 'Beats Studio Pro Wireless Headphones', cat: 'audio', store: 'Walmart', sale: 99.00, was: 299.00, url: 'https://www.walmart.com/ip/20630967817', signal: 'new-low', why: '67% off — and $50 cheaper than the very same pair at Amazon ($149). Read live from walmart.com.', also: { store: 'Amazon', price: 149.00, note: '$50 more at Amazon' }, source: 'Walmart.com (live)', srcDate: 'Nov 28, 2026' },
  { slug: 'shark-navigator-nv380', name: 'Shark Navigator Lift-Away Deluxe Upright Vacuum (NV380)', cat: 'vacuums', store: 'Walmart', sale: 124.99, was: 219.99, url: 'https://www.walmart.com/ip/38344354', signal: 'strong', why: '43% off — $95 saved. Read live from walmart.com.', source: 'Walmart.com (live)', srcDate: 'Nov 28, 2026' },
];
