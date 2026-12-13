// Pure draw logic (no Firebase), shared by admin.html and the tests.

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// households: [{id, name, pets:[...]}]
// Each household buys as many gifts as it has pets; every pet receives exactly one;
// nobody buys for their own pets.
export function drawMatches(households) {
  const slots = [], pets = [];
  households.forEach((h, hi) => h.pets.forEach((p, pi) => { slots.push(hi); pets.push({ hi, pi }); }));
  if (households.length < 2) return { error: "You need at least 2 households to draw." };
  const counts = {};
  pets.forEach(p => counts[p.hi] = (counts[p.hi] || 0) + 1);
  if (Object.values(counts).some(c => c > pets.length / 2))
    return { error: "One household has more than half of all the pets, so a fair draw is impossible. Wait for more signups." };

  let ok = null;
  for (let t = 0; t < 50000 && !ok; t++) {
    const s = shuffle(pets.slice());
    if (s.every((p, i) => p.hi !== slots[i])) ok = s;
  }
  if (!ok) return { error: "Couldn't find a valid draw. Please try again." };

  const gives = households.map(() => []);
  ok.forEach((p, i) => gives[slots[i]].push(p));

  return { gives };
}

export function makeToken(len = 24) {
  const abc = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const r = new Uint8Array(len); crypto.getRandomValues(r);
  return [...r].map(x => abc[x % abc.length]).join("");
}

export function phoneForWa(p) {
  let d = String(p || "").replace(/\D/g, "");
  if (d.length === 10) d = "91" + d;
  return d;
}

