// Authentic Lithuanian supermarket grocery product dataset with chain-specific pricing and weekly discounts.
export const categories = {
    dairy: "Pieno produktai",
    "fruits-veg": "Vaisiai & Daržovės",
    "meat-fish": "Mėsa & Žuvis",
    bakery: "Duonos gaminiai",
    beverages: "Gėrimai",
    pantry: "Bakalėja"
};

export const products = [
    {
        id: "pienas-rokiskio",
        name: "Rokiškio Pienas 2.5%, 1L",
        category: "dairy",
        emoji: "🥛",
        basePrice: 1.49,
        stores: {
            Maxima: { price: 1.49, discount: 0.99, isDiscounted: true },
            Iki: { price: 1.45, discount: null, isDiscounted: false },
            Rimi: { price: 1.55, discount: 1.19, isDiscounted: true },
            Lidl: { price: 1.29, discount: null, isDiscounted: false },
            Norfa: { price: 1.39, discount: 0.89, isDiscounted: true },
            Šilas: { price: 1.35, discount: 0.95, isDiscounted: true } // Šilas competitive local brand
        }
    },
    {
        id: "sviestas-dvaro",
        name: "DVARO Sviestas 82%, 200g",
        category: "dairy",
        emoji: "🧈",
        basePrice: 2.89,
        stores: {
            Maxima: { price: 2.89, discount: 1.89, isDiscounted: true },
            Iki: { price: 2.79, discount: null, isDiscounted: false },
            Rimi: { price: 2.95, discount: null, isDiscounted: false },
            Lidl: { price: 2.49, discount: 1.79, isDiscounted: true },
            Norfa: { price: 2.69, discount: null, isDiscounted: false },
            Šilas: { price: 2.75, discount: 1.85, isDiscounted: true }
        }
    },
    {
        id: "grietine-dvaro",
        name: "DVARO Grietinė 30%, 400g",
        category: "dairy",
        emoji: "🥛",
        basePrice: 2.49,
        stores: {
            Maxima: { price: 2.49, discount: null, isDiscounted: false },
            Iki: { price: 2.39, discount: 1.69, isDiscounted: true },
            Rimi: { price: 2.59, discount: null, isDiscounted: false },
            Lidl: { price: 2.19, discount: null, isDiscounted: false },
            Norfa: { price: 2.29, discount: 1.59, isDiscounted: true },
            Šilas: { price: 2.35, discount: null, isDiscounted: false }
        }
    },
    {
        id: "bananai",
        name: "Bananai, 1 kg",
        category: "fruits-veg",
        emoji: "🍌",
        basePrice: 1.69,
        stores: {
            Maxima: { price: 1.69, discount: 1.19, isDiscounted: true },
            Iki: { price: 1.59, discount: 0.99, isDiscounted: true },
            Rimi: { price: 1.79, discount: null, isDiscounted: false },
            Lidl: { price: 1.49, discount: 0.89, isDiscounted: true },
            Norfa: { price: 1.55, discount: null, isDiscounted: false },
            Šilas: { price: 1.45, discount: 0.95, isDiscounted: true }
        }
    },
    {
        id: "obuoliai-jonagold",
        name: "Lietuviški Obuoliai JONAGOLD, 1 kg",
        category: "fruits-veg",
        emoji: "🍎",
        basePrice: 0.99,
        stores: {
            Maxima: { price: 0.99, discount: null, isDiscounted: false },
            Iki: { price: 0.95, discount: 0.59, isDiscounted: true },
            Rimi: { price: 1.09, discount: 0.69, isDiscounted: true },
            Lidl: { price: 0.89, discount: null, isDiscounted: false },
            Norfa: { price: 0.79, discount: 0.49, isDiscounted: true },
            Šilas: { price: 0.85, discount: 0.55, isDiscounted: true }
        }
    },
    {
        id: "pomidorai",
        name: "Kekiniai pomidorai, 1 kg",
        category: "fruits-veg",
        emoji: "🍅",
        basePrice: 2.99,
        stores: {
            Maxima: { price: 2.99, discount: 1.99, isDiscounted: true },
            Iki: { price: 3.19, discount: null, isDiscounted: false },
            Rimi: { price: 3.29, discount: 2.19, isDiscounted: true },
            Lidl: { price: 2.79, discount: 1.89, isDiscounted: true },
            Norfa: { price: 2.89, discount: null, isDiscounted: false },
            Šilas: { price: 2.69, discount: 1.79, isDiscounted: true }
        }
    },
    {
        id: "vistienos-file",
        name: "Šviežia vištienos krūtinėlės filė, 500g",
        category: "meat-fish",
        emoji: "🍗",
        basePrice: 3.99,
        stores: {
            Maxima: { price: 3.99, discount: 2.79, isDiscounted: true },
            Iki: { price: 4.19, discount: 2.99, isDiscounted: true },
            Rimi: { price: 4.29, discount: null, isDiscounted: false },
            Lidl: { price: 3.79, discount: 2.49, isDiscounted: true },
            Norfa: { price: 3.89, discount: 2.59, isDiscounted: true },
            Šilas: { price: 3.75, discount: null, isDiscounted: false }
        }
    },
    {
        id: "kiaulienos-sprandine",
        name: "Šviežia kiaulienos sprandinė be kaulo, 1 kg",
        category: "meat-fish",
        emoji: "🥩",
        basePrice: 6.49,
        stores: {
            Maxima: { price: 6.49, discount: null, isDiscounted: false },
            Iki: { price: 6.29, discount: 4.49, isDiscounted: true },
            Rimi: { price: 6.79, discount: null, isDiscounted: false },
            Lidl: { price: 5.99, discount: 3.99, isDiscounted: true },
            Norfa: { price: 5.89, discount: 3.79, isDiscounted: true },
            Šilas: { price: 6.19, discount: 4.29, isDiscounted: true }
        }
    },
    {
        id: "lasisa-file",
        name: "Atlantinių lašišų filė su oda, 1 kg",
        category: "meat-fish",
        emoji: "🐟",
        basePrice: 19.99,
        stores: {
            Maxima: { price: 19.99, discount: 12.99, isDiscounted: true },
            Iki: { price: 21.99, discount: 14.99, isDiscounted: true },
            Rimi: { price: 22.99, discount: 13.99, isDiscounted: true },
            Lidl: { price: 18.99, discount: null, isDiscounted: false },
            Norfa: { price: 19.49, discount: null, isDiscounted: false },
            Šilas: { price: 19.89, discount: 13.49, isDiscounted: true }
        }
    },
    {
        id: "duona-vilniaus",
        name: "Vilniaus Duona 'Toste' skrudinimo duona, 500g",
        category: "bakery",
        emoji: "🍞",
        basePrice: 1.69,
        stores: {
            Maxima: { price: 1.69, discount: null, isDiscounted: false },
            Iki: { price: 1.59, discount: 1.09, isDiscounted: true },
            Rimi: { price: 1.75, discount: 1.25, isDiscounted: true },
            Lidl: { price: 1.49, discount: null, isDiscounted: false },
            Norfa: { price: 1.59, discount: 0.99, isDiscounted: true },
            Šilas: { price: 1.49, discount: 0.99, isDiscounted: true }
        }
    },
    {
        id: "batonas",
        name: "Lietuviškas batonas, 400g",
        category: "bakery",
        emoji: "🥖",
        basePrice: 0.89,
        stores: {
            Maxima: { price: 0.89, discount: 0.59, isDiscounted: true },
            Iki: { price: 0.85, discount: null, isDiscounted: false },
            Rimi: { price: 0.95, discount: 0.65, isDiscounted: true },
            Lidl: { price: 0.79, discount: null, isDiscounted: false },
            Norfa: { price: 0.82, discount: 0.49, isDiscounted: true },
            Šilas: { price: 0.79, discount: 0.55, isDiscounted: true }
        }
    },
    {
        id: "kava-jacobs",
        name: "Jacobs Kronung malta kava, 500g",
        category: "beverages",
        emoji: "☕",
        basePrice: 6.99,
        stores: {
            Maxima: { price: 6.99, discount: 3.99, isDiscounted: true },
            Iki: { price: 7.29, discount: 4.49, isDiscounted: true },
            Rimi: { price: 7.49, discount: 4.99, isDiscounted: true },
            Lidl: { price: 6.49, discount: 4.29, isDiscounted: true },
            Norfa: { price: 6.79, discount: 3.89, isDiscounted: true },
            Šilas: { price: 6.59, discount: 3.79, isDiscounted: true }
        }
    },
    {
        id: "mineralinis-vytautas",
        name: "Vytautas mineralinis vanduo gazuotas, 1.5L",
        category: "beverages",
        emoji: "🥤",
        basePrice: 0.89,
        stores: {
            Maxima: { price: 0.89, discount: 0.59, isDiscounted: true },
            Iki: { price: 0.89, discount: 0.62, isDiscounted: true },
            Rimi: { price: 0.95, discount: null, isDiscounted: false },
            Lidl: { price: 0.85, discount: null, isDiscounted: false },
            Norfa: { price: 0.79, discount: 0.52, isDiscounted: true },
            Šilas: { price: 0.82, discount: 0.49, isDiscounted: true }
        }
    },
    {
        id: "makaronai-dobele",
        name: "Dobele Spaghetti makaronai, 500g",
        category: "pantry",
        emoji: "🍝",
        basePrice: 1.59,
        stores: {
            Maxima: { price: 1.59, discount: 1.09, isDiscounted: true },
            Iki: { price: 1.49, discount: null, isDiscounted: false },
            Rimi: { price: 1.69, discount: 1.19, isDiscounted: true },
            Lidl: { price: 1.29, discount: null, isDiscounted: false },
            Norfa: { price: 1.39, discount: 0.89, isDiscounted: true },
            Šilas: { price: 1.45, discount: null, isDiscounted: false }
        }
    },
    {
        id: "ryziai-valdo",
        name: "Valdo plikyti ryžiai, 4x100g",
        category: "pantry",
        emoji: "🌾",
        basePrice: 1.89,
        stores: {
            Maxima: { price: 1.89, discount: null, isDiscounted: false },
            Iki: { price: 1.79, discount: 1.29, isDiscounted: true },
            Rimi: { price: 1.95, discount: 1.39, isDiscounted: true },
            Lidl: { price: 1.59, discount: null, isDiscounted: false },
            Norfa: { price: 1.69, discount: null, isDiscounted: false },
            Šilas: { price: 1.75, discount: 1.19, isDiscounted: true }
        }
    },
    {
        id: "malta-jautiena",
        name: "Šviežia malta jautiena, 700g",
        category: "meat-fish",
        emoji: "🥩",
        basePrice: 5.49,
        stores: {
            Maxima: { price: 5.49, discount: 3.99, isDiscounted: true },
            Iki: { price: 5.29, discount: null, isDiscounted: false },
            Rimi: { price: 5.59, discount: 3.89, isDiscounted: true },
            Lidl: { price: 4.99, discount: 3.49, isDiscounted: true },
            Norfa: { price: 5.19, discount: null, isDiscounted: false },
            Šilas: { price: 5.09, discount: 3.69, isDiscounted: true }
        }
    },
    {
        id: "pienas-rokiskio-2l",
        name: "Rokiškio Pienas 2.5%, 2L",
        category: "dairy",
        emoji: "🥛",
        basePrice: 2.69,
        stores: {
            Maxima: { price: 2.69, discount: 1.89, isDiscounted: true },
            Iki: { price: 2.59, discount: null, isDiscounted: false },
            Rimi: { price: 2.79, discount: 1.99, isDiscounted: true },
            Lidl: { price: 2.39, discount: null, isDiscounted: false },
            Norfa: { price: 2.49, discount: 1.79, isDiscounted: true },
            Šilas: { price: 2.45, discount: 1.85, isDiscounted: true }
        }
    },
    {
        id: "braskes-1kg",
        name: "Šviežios braškės, 1 kg",
        category: "fruits-veg",
        emoji: "🍓",
        basePrice: 4.99,
        stores: {
            Maxima: { price: 4.99, discount: 3.29, isDiscounted: true },
            Iki: { price: 5.19, discount: 3.49, isDiscounted: true },
            Rimi: { price: 5.29, discount: null, isDiscounted: false },
            Lidl: { price: 4.59, discount: 2.99, isDiscounted: true },
            Norfa: { price: 4.79, discount: null, isDiscounted: false },
            Šilas: { price: 4.69, discount: 3.19, isDiscounted: true }
        }
    },
    {
        id: "kiaulienos-sonkauliai",
        name: "Švieži kiaulienos šonkauliai, 1 kg",
        category: "meat-fish",
        emoji: "🍖",
        basePrice: 6.99,
        stores: {
            Maxima: { price: 6.99, discount: 4.99, isDiscounted: true },
            Iki: { price: 7.19, discount: null, isDiscounted: false },
            Rimi: { price: 7.29, discount: 5.29, isDiscounted: true },
            Lidl: { price: 6.49, discount: 4.49, isDiscounted: true },
            Norfa: { price: 6.79, discount: null, isDiscounted: false },
            Šilas: { price: 6.59, discount: 4.79, isDiscounted: true }
        }
    },
    {
        id: "gira-vilniaus-1l",
        name: "Vilniaus Gira šviesi, 1L",
        category: "beverages",
        emoji: "🍺",
        basePrice: 1.29,
        stores: {
            Maxima: { price: 1.29, discount: null, isDiscounted: false },
            Iki: { price: 1.25, discount: 0.89, isDiscounted: true },
            Rimi: { price: 1.35, discount: 0.95, isDiscounted: true },
            Lidl: { price: 1.19, discount: null, isDiscounted: false },
            Norfa: { price: 1.22, discount: 0.85, isDiscounted: true },
            Šilas: { price: 1.19, discount: null, isDiscounted: false }
        }
    }
];
