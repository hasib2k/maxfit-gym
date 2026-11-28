// All business facts come from the gym's Google Maps listing, Facebook page
// and its own offer posters. Edit here to update the site.

export const gym = {
  name: "MaxFit Gym",
  nameBn: "ম্যাক্সফিট জিম",
  tagline: "Commit to be fit",
  rating: 4.6,
  reviews: 77,
  phone: "+880 1829-853534",
  phoneHref: "tel:+8801829853534",
  whatsappNumber: "8801829853534",
  whatsappHref: "https://wa.me/8801829853534",
  facebook: "https://www.facebook.com/MAXFITGYMBD/",
  maps: "https://maps.google.com/?cid=1257225386900407838",
  mapEmbed: "https://www.google.com/maps?q=23.7854192,90.4264183&z=17&output=embed",
  address: "Sha-72/2, GM Plaza (1st floor), Tetultola Road",
  area: "Uttor Badda, Kacha Bazar, Dhaka 1212",
  hours: { open: "7:00 AM", close: "11:00 PM", days: "Saturday to Thursday", closed: "Friday" },
};

/* Prices from the gym's recent posters and a Google review. Offers are time-limited. */
export const plans = [
  { name: "Monthly", tag: "Pay as you go", regular: 2000, offer: 1500 },
  { name: "6 months", tag: "Big offer · limited seats", regular: 12500, offer: 6500 },
  { name: "Yearly", tag: "Best value", regular: 24000, offer: 14000, best: true },
];
export const admission = 1500;
export const taka = (n: number) => `৳${n.toLocaleString("en-US")}`;
export const off = (p: { regular: number; offer: number }) => Math.round((1 - p.offer / p.regular) * 100);

export const services = [
  {
    title: "Muscle gain",
    tag: "Size",
    body: "Plate-loaded SHUA machines, selectorized stations and racks of free weights. Everything you need to build size.",
    points: ["Plate-loaded SHUA machines", "Full dumbbell and barbell racks", "Trainers on the floor"],
    image: "/gym/shua-row.jpg",
  },
  {
    title: "Strength",
    tag: "Power",
    body: "Squat racks, a leg press, heavy plates and a dedicated free-weight room with cable crossover.",
    points: ["Squat and power racks", "Plate-loaded leg press", "Free-weight room with cable crossover"],
    image: "/gym/dumbbell-room.jpg",
  },
  {
    title: "Fat loss",
    tag: "Burn",
    body: "Strength and cardio combined into a plan that takes the weight off, in a cool, fully air-conditioned space.",
    points: ["Strength plus cardio", "HIIT sessions", "Fully AC, so you can push harder"],
    image: "/gym/cardio-neon.jpg",
  },
  {
    title: "Cardio",
    tag: "Engine",
    body: "Treadmills, ellipticals and spin bikes under the neon lights, for warm-ups, intervals or long steady sessions.",
    points: ["Commercial treadmills", "Ellipticals with heart-rate consoles", "Spin bikes"],
    image: "/gym/cardio-corner.jpg",
  },
  {
    title: "HIIT classes",
    tag: "Intensity",
    body: "Short, hard interval sessions that build conditioning and burn fat fast.",
    points: ["High-intensity intervals", "Conditioning", "Train with the group"],
    image: "/gym/no-pain.jpg",
  },
  {
    title: "Yoga",
    tag: "Mobility",
    body: "Stretch, recover and move better. Yoga sessions keep your joints healthy and your training consistent.",
    points: ["Mobility and flexibility", "Recovery", "Mats provided"],
    image: "/gym/floor-tall.jpg",
  },
  {
    title: "General fitness",
    tag: "Health",
    body: "Never trained before? Start here. Friendly trainers show you the equipment and build a routine that fits.",
    points: ["Beginner friendly", "Friendly trainers", "Routine that fits your day"],
    image: "/gym/floor-members.jpg",
  },
];

export const gallery = [
  { src: "/gym/mural-floor.jpg", alt: "The main floor with the MaxFit mural" },
  { src: "/gym/corridor.jpg", alt: "Wooden floor corridor with cable stations and dumbbell racks" },
  { src: "/gym/no-pain.jpg", alt: "No Pain No Gain mirror wall" },
  { src: "/gym/plate-floor.jpg", alt: "Plate-loaded machines and lifting platform" },
  { src: "/gym/shua-row.jpg", alt: "Row of SHUA plate-loaded machines" },
  { src: "/gym/dumbbell-room.jpg", alt: "Free-weight room with cable crossover" },
  { src: "/gym/cardio-neon.jpg", alt: "Treadmills and spin bikes under neon lights" },
  { src: "/gym/cardio-corner.jpg", alt: "Elliptical and spin bikes" },
  { src: "/gym/spin-bikes.jpg", alt: "Spin bikes" },
  { src: "/gym/elliptical.jpg", alt: "Elliptical trainer" },
  { src: "/gym/floor-members.jpg", alt: "Members training on the main floor" },
  { src: "/gym/floor-tall.jpg", alt: "Main floor with the MaxFit wall" },
  { src: "/gym/reception.jpg", alt: "Reception and supplement shelf" },
  { src: "/gym/celebration.jpg", alt: "Members celebrating at the gym" },
  { src: "/gym/team-cake.jpg", alt: "Cake cutting with the members" },
  { src: "/gym/front-pose.jpg", alt: "Member physique, front pose" },
  { src: "/gym/bicep-pose.jpg", alt: "Member physique, bicep pose" },
  { src: "/gym/back-pose.jpg", alt: "Member physique, back pose" },
];
