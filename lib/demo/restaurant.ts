export type Tag = "vegetarisch" | "vegan" | "glutenfrei";

export type Dish = {
  name: string;
  desc: string;
  price: number;
  tags?: Tag[];
  signature?: boolean;
};

export const restaurant = {
  name: "Bella Vista",
  tagline: "Genuss hat einen neuen Ort.",
  sub: "Frische Pasta, feine Weine und Blick über den See – gekocht mit Leidenschaft seit 1998.",
  city: "Beispielstadt",
  address: "Seestraße 12, 0000 Beispielstadt",
  phone: "+43 0000 000000",
  email: "reservierung@beispiel-restaurant.at",
};

// 0 = Sonntag ... 6 = Samstag. null = Ruhetag. Zeiten in Stunden (Dezimal).
export const hours: { day: string; open: number; close: number }[] | any = [
  { day: "Sonntag", open: 11.5, close: 22 },
  { day: "Montag", open: 0, close: 0 },
  { day: "Dienstag", open: 11.5, close: 23 },
  { day: "Mittwoch", open: 11.5, close: 23 },
  { day: "Donnerstag", open: 11.5, close: 23 },
  { day: "Freitag", open: 11.5, close: 24 },
  { day: "Samstag", open: 11.5, close: 24 },
];

export const menu: Record<string, Dish[]> = {
  Vorspeisen: [
    { name: "Burrata", desc: "Cremige Burrata, Kirschtomaten, Basilikumöl, geröstetes Focaccia", price: 12.5, tags: ["vegetarisch"] },
    { name: "Carpaccio di Manzo", desc: "Dünn geschnittenes Rind, Rucola, Parmesan, Zitrone", price: 14.9, tags: ["glutenfrei"] },
    { name: "Gegrilltes Gemüse", desc: "Zucchini, Aubergine, Paprika, Kräuter-Marinade", price: 10.9, tags: ["vegan", "glutenfrei"] },
  ],
  Pasta: [
    { name: "Tagliatelle al Tartufo", desc: "Hausgemachte Tagliatelle, Trüffelsauce, Parmesan", price: 21.9, tags: ["vegetarisch"], signature: true },
    { name: "Spaghetti Vongole", desc: "Venusmuscheln, Weißwein, Knoblauch, Petersilie", price: 19.5 },
    { name: "Penne Arrabbiata", desc: "Scharfe Tomatensauce, Knoblauch, frische Kräuter", price: 14.5, tags: ["vegan"] },
  ],
  Hauptgerichte: [
    { name: "Branzino", desc: "Wolfsbarsch vom Grill, Rosmarinkartoffeln, Zitronenbutter", price: 27.9, tags: ["glutenfrei"], signature: true },
    { name: "Saltimbocca alla Romana", desc: "Kalbsschnitzel, Salbei, Prosciutto, Weißweinjus", price: 26.5 },
    { name: "Risotto ai Funghi", desc: "Karnaroli-Reis, Waldpilze, Parmesan", price: 19.9, tags: ["vegetarisch", "glutenfrei"] },
  ],
  Dessert: [
    { name: "Tiramisù", desc: "Nach Familienrezept, Mascarpone, Espresso, Kakao", price: 8.5, tags: ["vegetarisch"] },
    { name: "Panna Cotta", desc: "Vanille, Beerenragout", price: 7.9, tags: ["vegetarisch", "glutenfrei"] },
  ],
};

export const reviews = [
  { text: "Die beste Pasta der Region. Service und Ambiente sind einfach top.", who: "Julia M.", stars: 5 },
  { text: "Perfekter Abend mit Seeblick. Reservierung online war super einfach.", who: "Thomas K.", stars: 5 },
  { text: "Herzlich, authentisch und jedes Gericht ein Volltreffer.", who: "Sandra P.", stars: 5 },
];

export const accents = [
  { name: "Gold", value: "#e0a84a" },
  { name: "Terracotta", value: "#d9684a" },
  { name: "Olive", value: "#9bb35a" },
  { name: "Bordeaux", value: "#c2465c" },
  { name: "Ozean", value: "#4aa3d9" },
];