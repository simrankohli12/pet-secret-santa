// Gift ideas shown on gifts.html. Optional per item: info (shop note), code + codeNote (discount).
// Edit this list to add, remove or reorder items.
// Prices were checked on each shop's site on 13 Dec 2026 and may change.

export const HOW_TO_PICK = [
  { t: "Start with allergies", d: "Read your match's allergies and 'please avoid' first. If you're unsure about food, choose a toy." },
  { t: "Match the size", d: "Small dogs need smaller toys and chews; big or strong chewers need tougher ones." },
  { t: "Think about how they play", d: "Sniffers love snuffle toys, chewers love chews, and lazy loungers love comfort." },
  { t: "Mix and match", d: "A toy plus a small pack of treats fits neatly into ₹500–₹1,000." }
];

export const GIFT_GROUPS = [
  {
    title: "Fresh meals",
    note: "Freshly cooked food. Check your match's allergies first.",
    items: [
      { name: "Homemade Chicken Steak", by: "The Barking Spoon", info: "Lodha NCP based", price: "DM for prices", cta: "Order on Instagram →", url: "https://www.instagram.com/thebarkingspoon/", img: "img/tbs-steak.webp",
        why: "High-quality protein from simple, whole ingredients. Baked, not fried.", good: ["Dogs & cats", "Contains chicken"] },
      { name: "Chicken Salami", by: "The Barking Spoon", info: "Lodha NCP based", price: "DM for prices", cta: "Order on Instagram →", url: "https://www.instagram.com/thebarkingspoon/", img: "img/tbs-salami.webp",
        why: "A protein-rich, flavourful meal, infused with herbs and bell peppers.", good: ["Dogs & cats", "Contains chicken"] },
      { name: "Classic Chicken Bone", by: "The Barking Spoon", info: "Lodha NCP based", price: "DM for prices", cta: "Order on Instagram →", url: "https://www.instagram.com/thebarkingspoon/", img: "img/tbs-bone.webp",
        why: "A hearty chicken bowl, topped with chicken feet.", good: ["Dogs & cats", "Contains chicken"] }
    ]
  },
  {
    title: "Treats",
    note: "Packaged treats that keep well. Check the protein against allergies.",
    items: [
      { name: "Duck Minis", by: "Canine India", info: "Free shipping across India above ₹2,000", price: "From ₹169", url: "https://canineindia.in/products/duck-minis", img: "https://canineindia.in/cdn/shop/files/A4D1B6BC-C43B-42EE-8F02-4C1F53BF3F84.jpg?v=1792137292&width=600",
        why: "Bite-sized duck treats. Duck is a good change for dogs who are bored of chicken.", good: ["Dogs & cats", "Contains duck", "Within budget"] },
      { name: "Chicken Minis", by: "Canine India", info: "Free shipping across India above ₹2,000", price: "From ₹169", url: "https://canineindia.in/products/chicken-minis", img: "https://canineindia.in/cdn/shop/files/96ED575D-60BB-4DBE-961A-C444AA7BE5C6.jpg?v=1783504293&width=600",
        why: "Bite-sized chicken treats, handy for training and rewards. Mix two or three flavours to fill the budget.", good: ["Dogs & cats", "Contains chicken", "Mix flavours"] },
      { name: "Pork Liver (special)", by: "Canine India", info: "Free shipping across India above ₹2,000", price: "From ₹799", url: "https://canineindia.in/products/pork-liver", img: "https://canineindia.in/cdn/shop/files/A2C4DA7A-8004-4549-983B-C45C2B2EEC32.jpg?v=1764246120&width=600",
        why: "A special pork liver treat. A rich, high-value reward that fills most of the budget on its own.", good: ["Dogs & cats", "Contains pork", "Within budget"] },
      { name: "Ocean Mix – Small Fish Variety", by: "Canine India", info: "Free shipping across India above ₹2,000", price: "From ₹89", url: "https://canineindia.in/products/ocean-mix-small-fish-variety", img: "https://canineindia.in/cdn/shop/files/58627FE0-6049-4CEF-A471-A3A9F722C925.jpg?v=1756985423&width=600",
        why: "A mix of small fish. A low-cost add-on, and a chicken-free option.", good: ["Dogs & cats", "Contains fish", "Chicken-free", "Add-on"] },
      { name: "Air-dried Chicken & Strawberry Jerky (50 g)", by: "Benny's Bowl on Amazon", price: "₹249 (3 for ₹699 on their site)", url: "https://www.amazon.in/dp/B0D97ZTKX3", img: "https://cdn.shopify.com/s/files/1/0625/4483/8826/files/ProductImage1_1.png?v=1720719403",
        why: "Air-dried chicken jerky with strawberries. Chicken gives lean protein, and the strawberries add antioxidants. A small, sweet-ish add-on treat.", good: ["Dogs", "Contains chicken", "Add-on"] },
      { name: "Sara's Dehydrated Chicken Jerky (70 g)", by: "Heads Up For Tails", price: "₹332 · ₹643 for 2", url: "https://headsupfortails.com/products/saras-doggie-treats-chicken-jerky-70-g", img: "https://cdn.shopify.com/s/files/1/0086/0795/7054/files/DSC_3323.jpg?v=1784541106",
        why: "Single-ingredient jerky: just chicken breast, dehydrated in small batches. Grain-free, high-protein and low-fat, with no preservatives. Keeps up to a month in the fridge once opened.", good: ["Dogs", "Contains chicken", "Puppies & seniors"] }
    ]
  },
  {
    title: "Sniffing & puzzle toys",
    note: "Sniffing tires dogs out mentally. Great for busy minds and rainy days. Dog toys from For The Love Of Dog.",
    items: [
      { name: "Snuffle Pouch", by: "For The Love Of Dog", info: "Mumbai-based · delivers in 2 days", code: "OFF10", codeNote: "10% off", price: "₹699", url: "https://fortheloveofdog.co.in/products/snuffle-pouch", img: "https://fortheloveofdog.co.in/cdn/shop/files/SNUFFLEPOUCH.gif?v=1730040269&width=600",
        why: "Hide treats inside and let them sniff them out. Easy for beginners.", good: ["Dogs", "Sniffers", "Within budget"] },
      { name: "SniffMas Reindeer", by: "For The Love Of Dog", info: "Mumbai-based · delivers in 2 days", code: "OFF10", codeNote: "10% off", price: "₹999", url: "https://fortheloveofdog.co.in/products/snuffle-reindeer", img: "https://fortheloveofdog.co.in/cdn/shop/files/1_cc31367a-48ca-4ba9-acf8-f9620bbb8dc8.png?v=1796379443&width=600",
        why: "A Christmas reindeer with fleece folds to tuck treats into. Festive and enriching.", good: ["Dogs", "Christmas special", "Sniffers"] },
      { name: "Snuffle Pupcakes", by: "For The Love Of Dog", info: "Mumbai-based · delivers in 2 days", code: "OFF10", codeNote: "10% off", price: "From ₹479", url: "https://fortheloveofdog.co.in/products/snuffle-pupcakes", img: "https://fortheloveofdog.co.in/cdn/shop/files/Cupcake-Snuffles-1-500x500.png?v=1712427328&width=600",
        why: "Small snuffle toy at a lower price. Pair it with treats to fill the budget.", good: ["Dogs", "Small dogs", "Pairs well with treats"] },
      { name: "Sniffer Mat", by: "For The Love Of Dog", info: "Mumbai-based · delivers in 2 days", code: "OFF10", codeNote: "10% off", price: "₹1,499", url: "https://fortheloveofdog.co.in/products/sniffer-mats", img: "https://fortheloveofdog.co.in/cdn/shop/files/Sniffer-Mat-1-600x600.png?v=1711994161&width=600",
        why: "A full snuffle mat for scattering kibble or treats. A bigger, go-overboard gift.", good: ["Dogs", "Fast eaters", "Above budget"] },
      { name: "Sniffmas Tree snuffle toy", by: "Two and a Half Tails", code: "TBS10", codeNote: "at checkout", price: "₹1,299", url: "https://www.twoandahalftails.com/products/sniffmas-tree-snuffle-toy", img: "https://cdn.shopify.com/s/files/1/1076/3655/6101/files/Artboard_15_20.webp?v=1797171311",
        why: "A plush Christmas tree that comes with three little plush Santas. Tuck treats into the tree and let them sniff them out. Not a chew toy, so supervise play.", good: ["Dogs", "Christmas special", "Sniffers", "Above budget"] },
      { name: "The Sniffari Lunch Box", by: "Two and a Half Tails", code: "TBS10", codeNote: "at checkout", price: "₹1,299", url: "https://www.twoandahalftails.com/products/the-sniffari-lunch-box?variant=58671722070341", img: "https://cdn.shopify.com/s/files/1/1076/3655/6101/files/Using_the_attached_reference_p_Nano_Banana_2_98182.webp?v=1787859317",
        why: "A fabric lunch box with six hidden compartments to fill with treats or kibble, so they sniff out each one. Great for gulpers and dogs left home alone. Not a chew toy, so supervise at first.", good: ["Dogs", "Sniffers", "Above budget"] }
    ]
  },
  {
    title: "Chew & play toys",
    items: [
      { name: "The Chew Sneaker", by: "Two and a Half Tails", code: "TBS10", codeNote: "at checkout", price: "₹899", url: "https://www.twoandahalftails.com/products/the-chew-sneaker?variant=58671724429637", img: "https://www.twoandahalftails.com/cdn/shop/files/Replace_the_show_in_img1_with__Nano_Banana_2_71297.webp?v=1788979720",
        why: "A canvas sneaker with rope laces and a hidden treat pocket. Lets them 'chew a shoe' safely. The laces fray with heavy chewing.", good: ["Dogs", "Shoe and lace chewers", "Supervise puppies"] },
      { name: "Balloon Tug & Squeaky Gift Combo", by: "For The Love Of Dog", info: "Mumbai-based · delivers in 2 days", code: "OFF10", codeNote: "10% off", price: "₹629", url: "https://fortheloveofdog.co.in/products/balloon-tug", img: "https://fortheloveofdog.co.in/cdn/shop/files/6_f3495a77-2fce-4772-b759-21cd5a01e0b3.png?v=1729824328&width=600",
        why: "A tug toy plus a squeaky gift-box toy, both festive. Good value as a pair.", good: ["Dogs", "Tug lovers", "Christmas special"] },
      { name: "Santa's Squeak Sack", by: "For The Love Of Dog", info: "Mumbai-based · delivers in 2 days", code: "OFF10", codeNote: "10% off", price: "₹349", url: "https://fortheloveofdog.co.in/products/santas-squeak-sack", img: "https://fortheloveofdog.co.in/cdn/shop/files/1_54b6f49f-ad73-4a7c-a849-c4495218d780.png?v=1796500971&width=600",
        why: "A small festive squeaky toy. Add treats or a second toy to reach the budget.", good: ["Dogs", "Squeak lovers", "Add-on"] },
      { name: "Flavoured yak chews", by: "For The Love Of Dog", info: "Mumbai-based · delivers in 2 days", code: "OFF10", codeNote: "10% off", price: "₹299 S · ₹599 M · ₹849 L", url: "https://fortheloveofdog.co.in/products/yak-chews", img: "https://cdn.shopify.com/s/files/1/0687/7744/3573/files/1_31e4b428-ba95-463d-8a43-de73d1e6814f.png?v=1731852624",
        why: "Long-lasting chews in blueberry, strawberry or mango (mango in medium only). Go a size up for strong chewers.", good: ["Dogs", "Strong chewers", "Pick by size"] }
    ]
  },
  {
    title: "Cat toys",
    note: "Catnip toys from Supertails. Great as an add-on or bundled together.",
    items: [
      { name: "Rattle Mouse chew toy", by: "Barkbutler x Fofos · Supertails", price: "₹122", url: "https://supertails.com/products/barkbutler-x-fofos-rattle-mouse-chew-toy-for-cats", img: "https://cdn.shopify.com/s/files/1/0565/8021/0861/files/Frame10919.png?v=1696427533",
        why: "A soft mouse with a bell, catnip inside and a shiny tail. For kittens over 6 months and grown cats.", good: ["Cats", "Catnip", "Add-on"] },
      { name: "Cig catnip toy", by: "Skatrs · Supertails", price: "₹149", url: "https://supertails.com/products/skatrs-cig-catnip-toy-for-cats", img: "https://cdn.shopify.com/s/files/1/0565/8021/0861/files/pet-image-gen-1775662528775-2.png?v=1775725435",
        why: "A cheeky plush 'cigarette' filled with catnip, made for batting, kicking and pouncing.", good: ["Cats", "Catnip", "Add-on"] },
      { name: "Umbrella catnip toy", by: "Skatrs · Supertails", price: "₹149", url: "https://supertails.com/products/skatrs-umbrella-toy-for-cats-and-kittens", img: "https://cdn.shopify.com/s/files/1/0565/8021/0861/files/pet-image-edit-1786098219042.png?v=1786097814",
        why: "A soft, light catnip toy for pouncing and batting. Suits kittens through to senior cats.", good: ["Cats", "Kittens too", "Add-on"] }
    ]
  },
  {
    title: "Cat beds & scratchers",
    items: [
      { name: "UTSÅDD cat house", by: "IKEA", price: "₹999", url: "https://www.ikea.com/in/en/p/utsadd-cat-house-grey-felt-30572106/", img: "https://www.ikea.com/in/en/images/products/utsadd-cat-house-grey-felt__1227184_pe915570_s5.jpg?f=u",
        why: "A small grey felt tent (36 × 40 × 43 cm) for napping and hiding, on a solid acacia frame. A cushion is sold separately.", good: ["Cats", "Within budget"] },
      { name: "The Purrr Bar scratcher", by: "Skatrs · Supertails", price: "₹1,299 (sale)", url: "https://supertails.com/products/skatrs-the-purrr-bar-scratcher-for-cats", img: "https://cdn.shopify.com/s/files/1/0565/8021/0861/files/WhatsAppImage2026-09-18at11.25.01AM.jpg?v=1789711015",
        why: "A sturdy scratcher with a textured surface (36 × 22 × 51 cm). Saves the sofa!", good: ["Cats", "Above budget"] }
    ]
  },
  {
    title: "Wear",
    note: "Ask your match's parent for the size, or check the size guide on each shop's page.",
    items: [
      { name: "\"I Ate Santa's Cookies\" bandana", by: "Heads Up For Tails", price: "₹359", url: "https://headsupfortails.com/products/huft-i-ate-santas-cookies-bandana-for-dog-red", img: "https://cdn.shopify.com/s/files/1/0086/0795/7054/files/DSC_5424_d4f58893-6c74-493f-b352-11f232acc905.jpg?v=1757402504",
        why: "A red Christmas bandana with a printed quote and white pom-pom trim. Ties at the neck to fit, in S, M or L. Machine washable. Pair it with treats to fill the budget.", good: ["Dogs", "Christmas special", "Add-on"] },
      { name: "Red cotton t-shirt with pocket", by: "PoochMate", price: "From ₹248 (sale)", url: "https://www.poochmate.com/products/poochmate-red-t-shirt-with-pocket", img: "https://cdn.shopify.com/s/files/1/2150/0093/products/RedTShirt_dc67f04b-40fe-468c-8ccc-f588d9430fcb.png?v=1642763007",
        why: "A stretchy 100% cotton tee with a striped pocket and elastic ties at the bottom for a snug fit. Machine washable. Sizes are numbered, so check their size guide.", good: ["Dogs", "Check size", "Add-on"] },
      { name: "All About Xmas dog shirt", by: "The Pet Closet Co", price: "From ₹1,299 (XXS)", url: "https://www.thepetclosetco.com/products/all-about-xmas-dog-shirt", img: "https://cdn.shopify.com/s/files/1/0650/0781/2770/files/WhatsApp_Image_2026-11-17_at_12.52.58.jpg?v=1794903683",
        why: "A soft brushed-cotton shirt in red and pink stripes with candy canes, gingerbread, trees and stars, plus a white collar. Opens at the front, so it's easy to put on. Perfect for the exchange-day photos. Limited stock.", good: ["Dogs", "Christmas special", "Above budget", "Check size"] }
    ]
  },
  {
    title: "Walks & travel",
    items: [
      { name: "Portable water bottle (285 ml)", by: "KINKHAP on Amazon", price: "See Amazon", url: "https://www.amazon.in/dp/B0H8SZNQS6", img: "img/kinkhap-bottle.webp",
        why: "A light, leak-proof 285 ml water dispenser with a silicone sleeve and carry strap. Made for walks, hikes and travel. Comes in pink or blue.", good: ["Small dogs", "Walks", "Check price on Amazon"] },
      { name: "Hydrate stainless steel travel bottle (750 ml)", by: "Talking Dog Club", price: "₹1,478", url: "https://www.talkingdogclub.com/products/hydrate-stainless-steel-travel-water-bottle-for-dogs", img: "https://cdn.shopify.com/s/files/1/0577/6356/1634/files/PhotoRoom_20230803_181531.jpg?v=1692722874",
        why: "A 750 ml rust-resistant steel bottle whose lid flips out into a drinking bowl. Leak-proof, with a loop handle to clip onto a bag.", good: ["Medium & big dogs", "Walks", "Above budget"] },
      { name: "Pocket bottle with built-in bowl", by: "Two and a Half Tails", code: "TBS10", codeNote: "at checkout", price: "₹999", url: "https://www.twoandahalftails.com/products/pocket-bottle?variant=59843461906757", img: "https://cdn.shopify.com/s/files/1/1076/3655/6101/files/pocket-bottle-1-front.webp?v=1792957785",
        why: "Press a button to fill the silicone bowl on top. Leftover water drains back in, and the bowl folds and straps shut. Comes apart for cleaning. Blue or grey.", good: ["Dogs", "Walks", "Within budget"] }
    ]
  },
  {
    title: "Comfort",
    items: [
      { name: "Trixie Cooling Mat", by: "Heads Up For Tails", price: "From ₹1,395 (M)", url: "https://headsupfortails.com/products/trixie-cooling-mat-blue-65-50-cm", img: "https://cdn.shopify.com/s/files/1/0086/0795/7054/products/TrixieCoolingMatForDogs-Blue_d759af17-38c7-4cd8-9497-5d1acc36b8c2.jpg?v=1757406183",
        why: "A pressure-activated gel mat that cools when they lie on it. No water, ice or electricity needed. Comes in M (40×30 cm) up to XXL; pick by the pet's size. Not recommended for puppies without asking a vet.",
        good: ["Dogs", "Cats too", "Above budget", "Pick by size"] }
    ]
  },
  {
    title: "For the pet parent",
    note: "Optional extra, just for fun.",
    items: [
      { name: "Pet hair keepsake keychain", by: "Talking Dog Club", price: "₹299", url: "https://www.talkingdogclub.com/products/dog-hair-keepsake-capsule-key-chain-christmas-decoration-shih-tzu", img: "https://www.talkingdogclub.com/cdn/shop/files/9E9707FF-FBF5-4298-9E13-8C307E0F567E.png?v=1780244291",
        why: "A clear resin keychain that holds a few strands of their pet's hair. This one is Shih Tzu-shaped and was sold out when we checked.", good: ["Pet parents", "Keepsake", "Check stock"] },
      { name: "Embroidered pet-parent caps", by: "Hoomans", price: "₹940", url: "https://www.hoomans.in/collections/caps", img: "https://www.hoomans.in/cdn/shop/files/EDCap.png?v=1775833955&width=480",
        why: "Embroidered caps for dog and cat people, like 'Easily distracted by DOGS' and 'Dog Walking is My Cardio'. Pick the one that suits your match.", good: ["Pet parents", "Dog & cat designs"] },
      { name: "Inkless paw print kit with photo frames", by: "Nabance on Amazon", price: "See Amazon", url: "https://www.amazon.in/dp/B0CSD75CB8",
        why: "A mess-free inkless pad to capture their pet's paw print, with imprint cards and photo frames to display it. A sweet keepsake.", good: ["Pet parents", "Keepsake", "Check price on Amazon"] }
    ]
  }
];
