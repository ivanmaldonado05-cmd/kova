// ─────────────────────────────────────────────────────────────
// THIS IS THE FILE YOU EDIT. Shop details first, then the clothes.
// ─────────────────────────────────────────────────────────────

const SHOP = {
  name: "Kova",       // your shop's name
  whatsapp: "595982922513",       // your number, digits only, with country code: "595981123456"
  instagram: "",      // your username without the @, or leave empty to hide it
};

// Each item:
//   id      unique, lowercase letters, numbers and hyphens (also its link: yoursite.com/#id)
//   type    "polo", "remera", "camisa" or "gorra"
//   price   in guaraníes, no dots: 450000. null shows "Consultar precio"
//   sizes   how many of each size: { L: 1, XL: 3 }. The cart won't take more than that.
//           Lower the number when you sell one; 0 takes the size out, and all at 0 shows "Agotado".
//           For things without a size, like caps, just the number: 3.
//           ["XL"] means the size is in stock but not counted yet. null shows "Consultar talle"
//   photos  files in the photos folder, front first
const PRODUCTS = [
  { id: "th-polo-rojo-marino", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: { XL: 2 },
    name: { es: "Polo rojo y azul marino, franja blanca", en: "Red and navy polo, white band" },
    photos: ["photos/th-polo-rojo-marino.jpg", "photos/th-polo-rojo-marino-2.jpg"] },
  { id: "ax-gorra-blanca", brand: "Armani Exchange", type: "gorra", price: null, sizes: 3,
    name: { es: "Gorra blanca AX NY", en: "White AX NY cap" },
    photos: ["photos/ax-gorra-blanca.jpg"] },
  { id: "boss-polo-marino", brand: "BOSS", type: "polo", price: null, sizes: { XL: 1 },
    name: { es: "Polo azul marino con bordes rojos", en: "Navy polo with red trim" },
    photos: ["photos/boss-polo-marino.jpg"] },
  { id: "ax-blanca-franjas", brand: "Armani Exchange", type: "remera", price: null, sizes: { L: 1 },
    name: { es: "Remera blanca con franjas en los hombros", en: "White tee with shoulder stripes" },
    photos: ["photos/ax-blanca-franjas.jpg"] },
  { id: "th-polo-tricolor", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: { L: 1 },
    name: { es: "Polo gris, blanco y rojo", en: "Grey, white and red polo" },
    photos: ["photos/th-polo-tricolor.jpg", "photos/th-polo-tricolor-2.jpg"] },
  { id: "th-polo-celeste", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: { XL: 1 },
    name: { es: "Polo celeste con bordes rayados", en: "Light blue polo with striped trim" },
    photos: ["photos/th-polo-celeste.jpg"] },
  { id: "th-remera-rayas-roja", brand: "Tommy Hilfiger", type: "remera", price: null, sizes: { L: 1 },
    name: { es: "Remera a rayas roja y azul", en: "Red and blue striped tee" },
    photos: ["photos/th-remera-rayas-roja.jpg", "photos/th-remera-rayas-roja-2.jpg"] },
  { id: "ax-polo-negro-letras", brand: "Armani Exchange", type: "polo", price: null, sizes: { S: 1, XL: 2 },
    name: { es: "Polo negro con letras Armani Exchange", en: "Black polo with Armani Exchange lettering" },
    photos: ["photos/ax-polo-negro-letras.jpg"] },
  { id: "ax-remera-rosa", brand: "Armani Exchange", type: "remera", price: null, sizes: { M: 1 },
    name: { es: "Remera rosa con logo de brillos", en: "Pink tee with sparkle logo" },
    photos: ["photos/ax-remera-rosa.jpg"] },
  { id: "ax-polo-rojo-cierre", brand: "Armani Exchange", type: "polo", price: null, sizes: { L: 2, XL: 3 },
    name: { es: "Polo rojo con cierre", en: "Red zip polo" },
    photos: ["photos/ax-polo-rojo-cierre.jpg"] },
  { id: "ax-polo-blanco-letras", brand: "Armani Exchange", type: "polo", price: null, sizes: { L: 1, XL: 2 },
    name: { es: "Polo blanco con letras Armani Exchange", en: "White polo with Armani Exchange lettering" },
    photos: ["photos/ax-polo-blanco-letras.jpg"] },
  { id: "ax-polo-negro-cierre", brand: "Armani Exchange", type: "polo", price: null, sizes: { XL: 4 },
    name: { es: "Polo negro con cierre", en: "Black zip polo" },
    photos: ["photos/ax-polo-negro-cierre.jpg"] },
  { id: "ax-polo-marino-logo", brand: "Armani Exchange", type: "polo", price: null, sizes: { XL: 1 },
    name: { es: "Polo azul marino con logo vertical", en: "Navy polo with vertical logo" },
    photos: ["photos/ax-polo-marino-logo.jpg"] },
  { id: "th-polo-verde-azul", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: { L: 1, XL: 3 },
    name: { es: "Polo blanco y azul, franja verde", en: "White and blue polo, green band" },
    photos: ["photos/th-polo-verde-azul.jpg", "photos/th-polo-verde-azul-2.jpg"] },
  { id: "ax-negra-logo", brand: "Armani Exchange", type: "remera", price: null, sizes: { XL: 2 },
    name: { es: "Remera negra con logo A|X", en: "Black tee with A|X logo" },
    photos: ["photos/ax-negra-logo.jpg"] },
  { id: "th-polo-marino-amarillo", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: { XL: 1 },
    name: { es: "Polo azul marino, franjas amarilla y gris", en: "Navy polo, yellow and grey bands" },
    photos: ["photos/th-polo-marino-amarillo.jpg"] },
  { id: "th-remera-blanca", brand: "Tommy Hilfiger", type: "remera", price: null, sizes: { M: 1, XL: 1 },
    name: { es: "Remera blanca con cuello azul", en: "White tee with navy collar" },
    photos: ["photos/th-remera-blanca.jpg"] },
  { id: "th-remera-roja", brand: "Tommy Hilfiger", type: "remera", price: null, sizes: { L: 1 },
    name: { es: "Remera roja con panel blanco", en: "Red tee with white panel" },
    photos: ["photos/th-remera-roja.jpg"] },
  { id: "th-polo-marino-gris", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: null, // size: label hidden in the photo
    name: { es: "Polo azul marino y gris, franja roja", en: "Navy and grey polo, red band" },
    photos: ["photos/th-polo-marino-gris.jpg", "photos/th-polo-marino-gris-2.jpg"] },
  { id: "th-polo-blanco-bandera", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: { XL: 1 },
    name: { es: "Polo blanco con bandera", en: "White polo with flag" },
    photos: ["photos/th-polo-blanco-bandera.jpg"] },
  { id: "th-remera-marino", brand: "Tommy Hilfiger", type: "remera", price: null, sizes: ["M"],
    name: { es: "Remera azul marino con panel blanco", en: "Navy tee with white panel" },
    photos: ["photos/th-remera-marino.jpg"] },
  { id: "th-polo-azul-jaspeado", brand: "Tommy Hilfiger", type: "polo", price: null, sizes: { XL: 1 },
    name: { es: "Polo azul jaspeado con bordes rayados", en: "Heathered blue polo with striped trim" },
    photos: ["photos/th-polo-azul-jaspeado.jpg"] },
  { id: "th-remera-rayas-blanca", brand: "Tommy Hilfiger", type: "remera", price: null, sizes: { XL: 1 },
    name: { es: "Remera a rayas blanca y azul", en: "White and navy striped tee" },
    photos: ["photos/th-remera-rayas-blanca.jpg", "photos/th-remera-rayas-blanca-2.jpg"] },
  { id: "ax-negra-brillos", brand: "Armani Exchange", type: "remera", price: null, sizes: { XL: 2 },
    name: { es: "Remera negra con logo de brillos", en: "Black tee with rhinestone logo" },
    photos: ["photos/ax-negra-brillos.jpg"] },
];
