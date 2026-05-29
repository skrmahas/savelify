// Savelify App State with Nominatim API, Utena, and Extensive Kaunas/Vilnius Store Registry
import { products } from '../data/products.js';

// Haversine formula to compute geodesic distances between two lat/lng coordinates (in km)
export function calculateHaversineDistance(coords1, coords2) {
    const toRad = (val) => (val * Math.PI) / 180;
    const R = 6371; // Earth radius in km

    const dLat = toRad(coords2[0] - coords1[0]);
    const dLng = toRad(coords2[1] - coords1[1]);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(coords1[0])) * Math.cos(toRad(coords2[0])) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
              
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; 
}

// Extensive registry of actual physical supermarket branches in Lithuania (Vilnius, Kaunas, Klaipėda, Utena)
export const supermarketRegistry = {
    Maxima: [
        // Kaunas Branches
        { name: "Maxima XXX (Akropolis)", address: "Karaliaus Mindaugo pr. 49, Kaunas", coords: [54.8912, 23.9190] },
        { name: "Maxima XX (Molas)", address: "K. Baršausko g. 66, Kaunas", coords: [54.8989, 23.9636] },
        { name: "Maxima XX", address: "Pramonės pr. 18, Kaunas", coords: [54.9162, 23.9926] },
        { name: "Maxima X", address: "Savanorių pr. 255, Kaunas", coords: [54.9150, 23.9382] },
        { name: "Maxima X", address: "Šarkuvos g. 1A, Kaunas", coords: [54.9332, 23.8865] },
        { name: "Maxima XXX", address: "Veiverių g. 150B, Kaunas", coords: [54.8651, 23.8864] },
        { name: "Maxima XX", address: "Šiaurės pr. 8D, Kaunas", coords: [54.9310, 23.9324] },
        { name: "Maxima X", address: "Vytauto pr. 24, Kaunas", coords: [54.8892, 23.9277] },
        // Vilnius & Klaipėda Branches
        { name: "Maxima XXX", address: "Mindaugo g. 11, Vilnius", coords: [54.6756, 25.2737] },
        { name: "Maxima XX", address: "Antakalnio g. 75A, Vilnius", coords: [54.7176, 25.3145] },
        { name: "Maxima XX", address: "Taikos pr. 141, Klaipėda", coords: [55.7092, 21.1390] },
        // Utena Branches
        { name: "Maxima X", address: "J. Basanavičiaus g. 3, Utena", coords: [55.4959, 25.5836] },
        { name: "Maxima XX", address: "J. Basanavičiaus g. 108B, Utena", coords: [55.5059, 25.6237] },
        { name: "Maxima XX", address: "Aušros g. 78, Utena", coords: [55.5081, 25.5961] }
    ],
    Iki: [
        // Kaunas Branches
        { name: "IKI Laisvės al.", address: "Laisvės al. 51, Kaunas", coords: [54.8974, 23.9048] },
        { name: "IKI Breslaujos", address: "Breslaujos g. 3E, Kaunas", coords: [54.8798, 23.9482] },
        { name: "IKI Garažų", address: "Garažų g. 6, Kaunas", coords: [54.8961, 23.9632] },
        { name: "IKI Girstupis", address: "Kovo 11-osios g. 22, Kaunas", coords: [54.8962, 23.9812] },
        { name: "IKI Šilainiai", address: "Žemaičių pl. 23, Kaunas", coords: [54.9282, 23.8860] },
        { name: "IKI Sukilėlių", address: "Sukilėlių pr. 84, Kaunas", coords: [54.9250, 23.9294] },
        { name: "IKI Krėvės", address: "V. Krėvės pr. 97, Kaunas", coords: [54.9247, 23.9821] },
        { name: "IKI Veiverių", address: "Veiverių g. 51, Kaunas", coords: [54.8768, 23.8944] },
        // Vilnius & Klaipėda Branches
        { name: "IKI Express Pilies", address: "Pilies g. 2, Vilnius", coords: [54.6811, 25.2897] },
        { name: "IKI Antakalnis", address: "Antakalnio g. 42, Vilnius", coords: [54.7011, 25.3090] },
        { name: "IKI Vėtrungė", address: "H. Manto g. 21, Klaipėda", coords: [55.7145, 21.1302] },
        // Utena Branches
        { name: "IKI Utena", address: "J. Basanavičiaus g. 53, Utena", coords: [55.4978, 25.5991] },
        { name: "IKI Bartašiaus", address: "J. Bartašiaus g. 1, Utena", coords: [55.4997, 25.6047] },
        { name: "IKI Aušros", address: "Aušros g. 78, Utena", coords: [55.5082, 25.5963] }
    ],
    Lidl: [
        // Kaunas Branches
        { name: "Lidl Centras", address: "Kaunakiemio g. 1, Kaunas", coords: [54.8906, 23.9212] },
        { name: "Lidl Baršausko", address: "K. Baršausko g. 66A, Kaunas", coords: [54.8991, 23.9639] },
        { name: "Lidl Pramonės", address: "Pramonės pr. 6B, Kaunas", coords: [54.9124, 23.9712] },
        { name: "Lidl Petrašiūnai", address: "T. Masiulio g. 16D, Kaunas", coords: [54.8812, 23.9982] },
        { name: "Lidl Šilainiai", address: "Baltų pr. 10, Kaunas", coords: [54.9302, 23.8830] },
        { name: "Lidl Šančiai", address: "Juozapavičiaus pr. 127, Kaunas", coords: [54.8789, 23.9320] },
        { name: "Lidl Savanorių", address: "Savanorių pr. 315, Kaunas", coords: [54.9193, 23.9494] },
        { name: "Lidl Eiguliai", address: "Šiaurės pr. 1A, Kaunas", coords: [54.9290, 23.9696] },
        // Vilnius & Klaipėda Branches
        { name: "Lidl Gedimino", address: "Gedimino pr. 9, Vilnius", coords: [54.6872, 25.2797] },
        { name: "Lidl Antakalnio", address: "Nemenčinės pl. 15, Vilnius", coords: [54.7210, 25.3180] },
        { name: "Lidl Taikos", address: "Taikos pr. 66B, Klaipėda", coords: [55.6961, 21.1592] },
        // Utena Branches
        { name: "Lidl Utena", address: "J. Basanavičiaus g. 121, Utena", coords: [55.5021, 25.6187] },
        { name: "Lidl Smėlynė", address: "Smėlynės g. 1, Utena", coords: [55.5122, 25.5890] }
    ],
    Rimi: [
        // Kaunas Branches
        { name: "Rimi Studentų", address: "Studentų g. 19, Kaunas", coords: [54.8951, 23.9392] },
        { name: "Rimi Krėvės", address: "Krėvės pr. 43, Kaunas", coords: [54.9100, 23.9740] },
        { name: "Rimi Prancūzų", address: "Prancūzų g. 81, Kaunas", coords: [54.8832, 23.9642] },
        { name: "Rimi Savanorių", address: "Savanorių pr. 321, Kaunas", coords: [54.9212, 23.9582] },
        { name: "Rimi Šilainiai", address: "Baltijos g. 58, Kaunas", coords: [54.9242, 23.8820] },
        { name: "Rimi Mega", address: "Islandijos pl. 32, Kaunas", coords: [54.9405, 23.8865] },
        { name: "Rimi Juozapavičiaus", address: "A. Juozapavičiaus pr. 11, Kaunas", coords: [54.8656, 23.9473] },
        { name: "Rimi Romainiai", address: "Romainių g. 56C, Kaunas", coords: [54.9280, 23.8340] },
        // Vilnius & Klaipėda Branches
        { name: "Rimi Express Didžioji", address: "Didžioji g. 28, Vilnius", coords: [54.6781, 25.2882] },
        { name: "Rimi Hyper", address: "Lakūnų g. 24, Vilnius", coords: [54.7112, 25.2952] },
        { name: "Rimi Arena", address: "Taikos pr. 61, Klaipėda", coords: [55.6880, 21.1520] },
        // Utena Branches
        { name: "Rimi Utena", address: "J. Basanavičiaus g. 52, Utena", coords: [55.4979, 25.5970] },
        { name: "Rimi Basanavičiaus", address: "J. Basanavičiaus g. 116, Utena", coords: [55.5032, 25.6201] }
    ],
    Norfa: [
        // Kaunas Branches
        { name: "Norfa XL Jonavos", address: "Jonavos g. 60, Kaunas", coords: [54.9080, 23.9220] },
        { name: "Norfa XL Juozapavičiaus", address: "A. Juozapavičiaus pr. 84, Kaunas", coords: [54.8690, 23.9421] },
        { name: "Norfa XL Šiaurės", address: "Šiaurės pr. 44, Kaunas", coords: [54.9221, 23.9760] },
        { name: "Norfa XL Šilainiai", address: "Baltų pr. 18, Kaunas", coords: [54.9332, 23.8790] },
        { name: "Norfa L", address: "Savanorių pr. 292, Kaunas", coords: [54.9180, 23.9520] },
        { name: "Norfa XXL Šiaurės", address: "Šiaurės pr. 91, Kaunas", coords: [54.9307, 23.9367] },
        { name: "Norfa XL Raudondvario", address: "Raudondvario pl. 284, Kaunas", coords: [54.9214, 23.8210] },
        // Vilnius & Klaipėda Branches
        { name: "Norfa XL Savanorių", address: "Savanorių pr. 45, Vilnius", coords: [54.6706, 25.2608] },
        { name: "Norfa XL Verkių", address: "Verkių g. 29, Vilnius", coords: [54.7212, 25.2980] },
        { name: "Norfa XL Priestočio", address: "Priestočio g. 30, Klaipėda", coords: [55.7192, 21.1492] },
        // Utena Branches
        { name: "Norfa XL Aukštakalnio", address: "Aukštakalnio g. 34, Utena", coords: [55.5108, 25.5854] },
        { name: "Norfa XXL", address: "J. Basanavičiaus g. 127, Utena", coords: [55.5048, 25.6231] },
        { name: "Norfa XL Aušros", address: "Aušros g. 79, Utena", coords: [55.5076, 25.6033] }
    ],
    Šilas: [
        // Kaunas Branches
        { name: "Šilas Laisvės al.", address: "Laisvės al. 82, Kaunas", coords: [54.8968, 23.9142] },
        { name: "Šilas Gričiupis", address: "K. Baršausko g. 83, Kaunas", coords: [54.8980, 23.9572] }, 
        { name: "Šilas Pašilės", address: "Pašilės g. 108, Kaunas", coords: [54.909389, 23.96517] }, 
        { name: "Šilas Petrašiūnai", address: "R. Kalantos g. 123, Kaunas", coords: [54.8890, 23.9920] },
        { name: "Šilas Dainava", address: "V. Krėvės pr. 57, Kaunas", coords: [54.8992, 23.9820] },
        { name: "Šilas Šilainiai", address: "Baltų pr. 49F, Kaunas", coords: [54.9302, 23.8962] },
        { name: "Šilas Žaliakalnis", address: "Zanavykų g. 25, Kaunas", coords: [54.9083, 23.9171] },
        { name: "Šilas Aleksotas", address: "Veiverių g. 150, Kaunas", coords: [54.8635, 23.8866] },
        { name: "Šilas Vilijampolė", address: "Panerių g. 34, Kaunas", coords: [54.9125, 23.8803] },
        // Vilnius, Klaipėda & Utena (Regional/Virtual Partner Store)
        { name: "Šilas Švitrigailos", address: "Švitrigailos g. 40, Vilnius", coords: [54.6726, 25.2766] },
        { name: "Šilas Vileišio", address: "P. Vileišio g. 18, Vilnius", coords: [54.7050, 25.3080] },
        { name: "Šilas Klaipėda", address: "Taikos pr. 28, Klaipėda", coords: [55.7012, 21.1512] },
        { name: "Šilas Partnerinė (Utena)", address: "Aušros g. 79, Utena (Virtuali partnerystė)", coords: [55.5076, 25.6033] },
        { name: "Šilas Partnerinė Basanavičiaus (Utena)", address: "J. Basanavičiaus g. 70, Utena (Virtuali partnerystė)", coords: [55.5005, 25.6105] }
    ]
};

// Preset locations mapping the absolute closest branches calculated from neighborhood centers
export const locationProfiles = {
    "vilnius-senamiestis": {
        name: "Vilnius, Senamiestis (Old Town)",
        coords: [54.6796, 25.2891],
        stores: {}
    },
    "vilnius-antakalnis": {
        name: "Vilnius, Antakalnis",
        coords: [54.7082, 25.3121],
        stores: {}
    },
    "kaunas-centras": {
        name: "Kaunas, Centras",
        coords: [54.8972, 23.9021],
        stores: {}
    },
    "utena-centras": {
        name: "Utena, Centras",
        coords: [55.4975, 25.6025],
        stores: {}
    },
    "klaipeda-senamiestis": {
        name: "Klaipėda, Centras",
        coords: [55.7071, 21.1352],
        stores: {}
    },
    "custom": {
        name: "Mano GPS Vietovė",
        coords: [54.8972, 23.9021],
        stores: {}
    }
};

export const state = {
    currentLocationKey: "vilnius-senamiestis",
    discountsLoaded: false, // Track if weekly discounts are loaded/scraped
    basket: [], // items: { productId, quantity }
    activeTab: "discounts",
    selectedStoreFilter: "all",
    selectedCategoryFilter: "all",
    optimizationType: "single", // "single" or "split"
    activeScrapeDiscountsCount: 0, // Starts at 0 until scraped!

    // Precomputes the absolute closest store branches for every location using geodesic coordinates
    initDistances() {
        Object.keys(locationProfiles).forEach(key => {
            const loc = locationProfiles[key];
            const stores = {};

            Object.entries(supermarketRegistry).forEach(([chainKey, branches]) => {
                let closestBranch = null;
                let minDistance = Infinity;

                branches.forEach(branch => {
                    const dist = calculateHaversineDistance(loc.coords, branch.coords);
                    if (dist < minDistance) {
                        minDistance = dist;
                        closestBranch = branch;
                    }
                });

                if (closestBranch) {
                    stores[chainKey] = {
                        name: closestBranch.name,
                        address: closestBranch.address,
                        coords: closestBranch.coords,
                        distance: parseFloat(minDistance.toFixed(1)),
                        travelTime: Math.max(2, Math.round(minDistance * 8))
                    };
                }
            });

            loc.stores = stores;
        });
    },

    // Setters
    setLocation(key) {
        if (locationProfiles[key]) {
            this.currentLocationKey = key;
        }
    },

    // Asynchronous Geocoder integrating actual OpenStreetMap Nominatim REST API lookup
    async geocodeManualAddress(addressString) {
        const query = encodeURIComponent(addressString);
        const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${query}`;
        
        try {
            const response = await fetch(url, {
                headers: {
                    'Accept-Language': 'lt-LT,lt;q=0.9,en;q=0.8'
                }
            });
            const data = await response.json();
            
            let finalCoords = [54.8972, 23.9021]; // Default Kaunas Center
            if (data && data.length > 0) {
                finalCoords = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
            } else {
                throw new Error("Address not resolved");
            }

            // Dynamically scan registry to find the absolute closest store branch for all 6 chains
            const stores = {};
            Object.entries(supermarketRegistry).forEach(([chainKey, branches]) => {
                let closestBranch = null;
                let minDistance = Infinity;

                branches.forEach(branch => {
                    const dist = calculateHaversineDistance(finalCoords, branch.coords);
                    if (dist < minDistance) {
                        minDistance = dist;
                        closestBranch = branch;
                    }
                });

                if (closestBranch) {
                    stores[chainKey] = {
                        name: closestBranch.name,
                        address: closestBranch.address,
                        coords: closestBranch.coords,
                        distance: parseFloat(minDistance.toFixed(1)),
                        travelTime: Math.max(2, Math.round(minDistance * 8))
                    };
                }
            });

            locationProfiles["custom"] = {
                name: addressString,
                coords: finalCoords,
                stores: stores
            };

            this.currentLocationKey = "custom";
            return true;
        } catch (e) {
            console.error("OSM Geocoding failed:", e);
            // Fallback back to Kaunas, Vilnius or Utena based on keywords
            const isVilnius = addressString.toLowerCase().includes("viln");
            const isUtena = addressString.toLowerCase().includes("uten") || addressString.toLowerCase().includes("ausr");
            const finalCoords = isVilnius ? [54.6796, 25.2891] : isUtena ? [55.4975, 25.6025] : [54.8972, 23.9021];
            
            const stores = {};
            Object.entries(supermarketRegistry).forEach(([chainKey, branches]) => {
                let closestBranch = null;
                let minDistance = Infinity;
                branches.forEach(branch => {
                    const dist = calculateHaversineDistance(finalCoords, branch.coords);
                    if (dist < minDistance) {
                        minDistance = dist;
                        closestBranch = branch;
                    }
                });
                if (closestBranch) {
                    stores[chainKey] = {
                        name: closestBranch.name,
                        address: closestBranch.address,
                        coords: closestBranch.coords,
                        distance: parseFloat(minDistance.toFixed(1)),
                        travelTime: Math.max(2, Math.round(minDistance * 8))
                    };
                }
            });

            locationProfiles["custom"] = {
                name: `${addressString} (Vietovė apytikslė)`,
                coords: finalCoords,
                stores: stores
            };
            this.currentLocationKey = "custom";
            return false;
        }
    },

    addToBasket(productId) {
        const existing = this.basket.find(i => i.productId === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.basket.push({ productId, quantity: 1 });
        }
        this.saveBasket();
    },

    removeFromBasket(productId) {
        this.basket = this.basket.filter(i => i.productId !== productId);
        this.saveBasket();
    },

    updateQuantity(productId, delta) {
        const item = this.basket.find(i => i.productId === productId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                this.removeFromBasket(productId);
            }
        }
        this.saveBasket();
    },

    clearBasket() {
        this.basket = [];
        this.saveBasket();
    },

    saveBasket() {
        localStorage.setItem('savelify_basket', JSON.stringify(this.basket));
    },

    loadBasket() {
        const stored = localStorage.getItem('savelify_basket');
        if (stored) {
            try {
                this.basket = JSON.parse(stored);
            } catch (e) {
                this.basket = [];
            }
        }
    },

    // GETTERS & ANALYTICS CALCULATIONS
    getStoresNearby() {
        return locationProfiles[this.currentLocationKey].stores;
    },

    getUserCoordinates() {
        return locationProfiles[this.currentLocationKey].coords;
    },

    // Compares total prices for the whole basket per single grocery chain
    calculateSingleStoreTotals() {
        const stores = ["Maxima", "Iki", "Rimi", "Lidl", "Norfa", "Šilas"];
        const results = {};

        stores.forEach(store => {
            let total = 0;
            let missingCount = 0;
            const itemsBreakdown = [];

            this.basket.forEach(item => {
                const prod = products.find(p => p.id === item.productId);
                if (prod) {
                    const storeData = prod.stores[store];
                    let price = prod.basePrice;
                    if (storeData) {
                        price = (this.discountsLoaded && storeData.isDiscounted && storeData.discount !== null) 
                            ? storeData.discount 
                            : storeData.price;
                    } else {
                        missingCount++;
                    }
                    const itemTotal = price * item.quantity;
                    total += itemTotal;
                    itemsBreakdown.push({
                        id: prod.id,
                        name: prod.name,
                        emoji: prod.emoji,
                        pricePerUnit: price,
                        quantity: item.quantity,
                        totalPrice: itemTotal,
                        isDiscounted: storeData?.isDiscounted || false
                    });
                }
            });

            const distance = this.getStoresNearby()[store].distance;
            
            // Roundtrip travel times in minutes
            const footTime = Math.round((distance / 5) * 60 * 2);
            const carTime = Math.max(2, Math.round((distance / 40) * 60 * 2));
            const transitTime = Math.round(5 + (distance / 18) * 60 * 2);

            results[store] = {
                storeName: store,
                basketTotal: total,
                distance: distance,
                travelTimes: {
                    foot: footTime,
                    car: carTime,
                    transit: transitTime
                },
                missingCount: missingCount,
                items: itemsBreakdown
            };
        });

        return results;
    },

    // Calculates optimized split: buying items where they are cheapest
    calculateSplitStoreTotals() {
        if (this.basket.length === 0) return null;

        const splitItems = [];
        const chosenStores = new Set();
        let totalBasketPrice = 0;

        this.basket.forEach(item => {
            const prod = products.find(p => p.id === item.productId);
            if (prod) {
                let cheapestPrice = Infinity;
                let cheapestStore = "Maxima";
                let isDiscounted = false;

                // Check all stores for the absolute best price
                Object.entries(prod.stores).forEach(([storeName, storeDetails]) => {
                    const price = (this.discountsLoaded && storeDetails.isDiscounted && storeDetails.discount !== null) 
                        ? storeDetails.discount 
                        : storeDetails.price;
                    if (price < cheapestPrice) {
                        cheapestPrice = price;
                        cheapestStore = storeName;
                        isDiscounted = this.discountsLoaded && storeDetails.isDiscounted;
                    }
                });

                const itemTotal = cheapestPrice * item.quantity;
                totalBasketPrice += itemTotal;
                chosenStores.add(cheapestStore);

                splitItems.push({
                    id: prod.id,
                    name: prod.name,
                    emoji: prod.emoji,
                    pricePerUnit: cheapestPrice,
                    quantity: item.quantity,
                    totalPrice: itemTotal,
                    store: cheapestStore,
                    isDiscounted
                });
            }
        });

        // Compute total travel distance for all distinct stores visited
        let totalTravelDistance = 0;
        const storesNearby = this.getStoresNearby();

        chosenStores.forEach(store => {
            if (storesNearby[store]) {
                totalTravelDistance += storesNearby[store].distance;
            }
        });

        const footTime = Math.round((totalTravelDistance / 5) * 60 * 2);
        const carTime = Math.max(2, Math.round((totalTravelDistance / 40) * 60 * 2));
        const transitTime = Math.round(5 * chosenStores.size + (totalTravelDistance / 18) * 60 * 2); // 5 min waiting time per distinct store visited

        return {
            splitItems,
            storesVisited: Array.from(chosenStores),
            basketTotal: totalBasketPrice,
            totalDistance: totalTravelDistance,
            travelTimes: {
                foot: footTime,
                car: carTime,
                transit: transitTime
            }
        };
    }
};

// Initialize preset distance indices on load
state.initDistances();
