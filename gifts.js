// Gift ideas shown on gifts.html. Edit this list to add, remove or reorder items.
// Prices were checked on each shop's site on 13 Dec 2026 and may change.

export const HOW_TO_PICK = [
  { t: "Start with allergies", d: "Read your match's allergies and 'please avoid' first. If you're unsure about food, choose a toy." },
  { t: "Match the size", d: "Small dogs need smaller toys and chews; big or strong chewers need tougher ones." },
  { t: "Think about how they play", d: "Sniffers love snuffle toys, chewers love chews, and lazy loungers love comfort." },
  { t: "Mix and match", d: "A toy plus a small pack of treats fits neatly into ₹500–₹1,000." }
];

export const GIFT_GROUPS = [
  {
    title: "Treats & meals",
    note: "Always check allergies before buying food.",
    items: [
      { name: "Fresh treats & meals", by: "The Barking Spoon", price: "DM for prices", url: "https://www.instagram.com/thebarkingspoon/", featured: true,
        why: "Freshly made dog treats and meals. Message on Instagram to order, and mention your match's allergies.",
        good: ["Dogs", "Food lovers"] }
    ]
  },
  {
    title: "Sniffing & puzzle toys",
    note: "Sniffing tires dogs out mentally. Great for busy minds and rainy days. Dog toys from For The Love Of Dog.",
    items: [
      { name: "Snuffle Pouch", by: "For The Love Of Dog", price: "₹699", url: "https://fortheloveofdog.co.in/",
        why: "Hide treats inside and let them sniff them out. Easy for beginners.", good: ["Dogs", "Sniffers", "Within budget"] },
      { name: "SniffMas Reindeer", by: "For The Love Of Dog", price: "₹999", url: "https://fortheloveofdog.co.in/collections/christmas-specials",
        why: "A Christmas reindeer with fleece folds to tuck treats into. Festive and enriching.", good: ["Dogs", "Christmas special", "Sniffers"] },
      { name: "Snuffle Pupcakes", by: "For The Love Of Dog", price: "From ₹479", url: "https://fortheloveofdog.co.in/",
        why: "Small snuffle toy at a lower price. Pair it with treats to fill the budget.", good: ["Dogs", "Small dogs", "Pairs well with treats"] },
      { name: "Sniffer Mat", by: "For The Love Of Dog", price: "₹1,499", url: "https://fortheloveofdog.co.in/",
        why: "A full snuffle mat for scattering kibble or treats. A bigger, go-overboard gift.", good: ["Dogs", "Fast eaters", "Above budget"] }
    ]
  },
  {
    title: "Chew & play toys",
    items: [
      { name: "The Chew Sneaker", by: "Two and a Half Tails", price: "₹899", url: "https://www.twoandahalftails.com/products/the-chew-sneaker?variant=58671724429637",
        why: "A canvas sneaker with rope laces and a hidden treat pocket. Lets them 'chew a shoe' safely. The laces fray with heavy chewing.", good: ["Dogs", "Shoe and lace chewers", "Supervise puppies"] },
      { name: "Balloon Tug & Squeaky Gift Combo", by: "For The Love Of Dog", price: "₹629", url: "https://fortheloveofdog.co.in/collections/christmas-specials",
        why: "A tug toy plus a squeaky gift-box toy, both festive. Good value as a pair.", good: ["Dogs", "Tug lovers", "Christmas special"] },
      { name: "Santa's Squeak Sack", by: "For The Love Of Dog", price: "₹349", url: "https://fortheloveofdog.co.in/collections/christmas-specials",
        why: "A small festive squeaky toy. Add treats or a second toy to reach the budget.", good: ["Dogs", "Squeak lovers", "Add-on"] },
      { name: "Yak chews", by: "For The Love Of Dog", price: "See site", url: "https://fortheloveofdog.co.in/products/yak-chews",
        why: "Long-lasting natural chews made from milk. Pick a size bigger than you think for strong chewers.", good: ["Dogs", "Strong chewers", "Pick by size"] }
    ]
  },
  {
    title: "Comfort",
    items: [
      { name: "Trixie Cooling Mat", by: "Heads Up For Tails", price: "From ₹1,395 (M)", url: "https://headsupfortails.com/products/trixie-cooling-mat-blue-65-50-cm",
        why: "A pressure-activated gel mat that cools when they lie on it. No water, ice or electricity needed. Comes in M (40×30 cm) up to XXL; pick by the pet's size. Not recommended for puppies without asking a vet.",
        good: ["Dogs", "Cats too", "Above budget", "Pick by size"] }
    ]
  },
  {
    title: "For the pet parent",
    note: "Optional extra, just for fun.",
    items: [
      { name: "Pet hair keepsake keychain", by: "Talking Dog Club", price: "₹299", url: "https://www.talkingdogclub.com/products/dog-hair-keepsake-capsule-key-chain-christmas-decoration-shih-tzu",
        why: "A clear resin keychain that holds a few strands of their pet's hair. This one is Shih Tzu-shaped and was sold out when we checked.", good: ["Pet parents", "Keepsake", "Check stock"] }
    ]
  }
];
