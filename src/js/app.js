// Savelify Main Application Orchestrator with Leaflet Dynamic Map Coordination
import { products, categories } from '../data/products.js';
import { state, locationProfiles } from './state.js';
import { scraperSim } from './scraper.js';
import { mapEngine } from './map.js';

// Global Route Tracking State for Map Refresh
let activeRouteState = null;
let selectedStoreOverride = null; // Overrides which single store route is active

// DOM Selectors
const productSearchInput = document.getElementById('product-search');
const clearSearchBtn = document.getElementById('clear-search');
const suggestionsBox = document.getElementById('search-suggestions');
const basketItemsList = document.getElementById('basket-items-list');
const basketCountBadge = document.getElementById('basket-count');
const clearBasketBtn = document.getElementById('clear-basket-btn');
const optPanel = document.getElementById('opt-panel');
const optTotalEl = document.getElementById('opt-total');
const optSavingsEl = document.getElementById('opt-savings');
const optTypeRadios = document.getElementsByName('opt-type');
const discountsGrid = document.getElementById('discounts-display-grid');
const categoryFilter = document.getElementById('category-filter');
const storeFilterTags = document.querySelectorAll('.filter-tag');
const catalogCategoryFilter = document.getElementById('catalog-category-filter');
const catalogCountEl = document.getElementById('catalog-count');
const catalogGrid = document.getElementById('catalog-display-grid');
const locationSelect = document.getElementById('location-select');
const manualAddressInput = document.getElementById('manual-address-input');
const manualAddressBtn = document.getElementById('manual-address-btn');
const triggerScrapeBtn = document.getElementById('trigger-scrape-btn');
const headerDiscountCount = document.getElementById('header-discount-count');
const consoleLogsScreen = document.getElementById('console-logs-screen');
const scraperStatusBadge = document.getElementById('scraper-status');
const routePanel = document.getElementById('route-panel');
const routeTitle = document.getElementById('route-title');
const routeStopsList = document.getElementById('route-stops-list');
const routeDistance = document.getElementById('route-distance');
const routeItemsCount = document.getElementById('route-items-count');
const routeTimeCar = document.getElementById('route-time-car');
const routeTimeTransit = document.getElementById('route-time-transit');
const routeTimeFoot = document.getElementById('route-time-foot');
const routeBadgeLabel = document.getElementById('route-badge-label');
const storeComparisonList = document.getElementById('store-comparison-list');
const storesRenderedList = document.getElementById('stores-rendered-list');

// Fullscreen Map Selectors
const mapExpandBtn = document.getElementById('map-expand-btn');
const mapModal = document.getElementById('map-modal');
const mapModalClose = document.getElementById('map-modal-close');

// Active Tab Manager
const tabBtns = document.querySelectorAll('.tab-btn');
const tabs = {
    'discounts': document.getElementById('tab-discounts'),
    'catalog': document.getElementById('tab-catalog'),
    'scraper-logs': document.getElementById('tab-scraper-logs')
};

// Initializer
async function init() {
    state.loadBasket();
    setupTabListeners();
    setupSearch();
    setupFilters();
    setupLocationSelector();
    setupManualAddress();
    setupMapModal();
    setupScraperTrigger();
    
    // Setup Pašilės g. 39, Kaunas as the default startup address in Savelify
    manualAddressInput.value = "Pašilės g. 39, Kaunas";
    locationSelect.value = "custom";
    await state.geocodeManualAddress("Pašilės g. 39, Kaunas");
    
    // Initial Render
    renderBasket();
    renderDiscountsGrid();
    renderCatalogGrid();
    renderStoresList();
    updateHeaderStats();
    updateMap();

    // Set initial custom elements count
    headerDiscountCount.textContent = state.activeScrapeDiscountsCount;
}

// ----------------------------------------------------
// TAB NAVIGATION
// ----------------------------------------------------
function setupTabListeners() {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            Object.entries(tabs).forEach(([key, element]) => {
                if (key === targetTab) {
                    element.classList.remove('hide');
                } else {
                    element.classList.add('hide');
                }
            });
        });
    });
}

// ----------------------------------------------------
// LOCATION AND MAP CONTROLS
// ----------------------------------------------------
function setupLocationSelector() {
    locationSelect.addEventListener('change', (e) => {
        const key = e.target.value;
        manualAddressInput.value = ''; // Reset custom search
        activeRouteState = null; // Clear old route path
        selectedStoreOverride = null; // Reset override
        if (key === 'custom') {
            // Mock browser Geolocation simulation
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (pos) => {
                        state.setLocation('custom');
                        updateMap();
                        renderStoresList();
                        calculateOptimization();
                        renderDiscountsGrid();
                    },
                    () => {
                        state.setLocation('vilnius-senamiestis');
                        locationSelect.value = 'vilnius-senamiestis';
                        alert("Nepavyko nustatyti GPS. Naudojamas Vilniaus Senamiestis.");
                    }
                );
            } else {
                state.setLocation('custom');
                updateMap();
                renderStoresList();
                calculateOptimization();
                renderDiscountsGrid();
            }
        } else {
            state.setLocation(key);
            updateMap();
            renderStoresList();
            calculateOptimization();
            renderDiscountsGrid();
        }
    });
}

function setupManualAddress() {
    const handleAddressSubmit = async () => {
        const address = manualAddressInput.value.trim();
        if (address.length > 0) {
            activeRouteState = null; // Clear old path
            selectedStoreOverride = null; // Reset override
            
            // Show Loading state on button and input
            manualAddressBtn.disabled = true;
            manualAddressInput.disabled = true;
            const originalHtml = manualAddressBtn.innerHTML;
            manualAddressBtn.innerHTML = `<span class="status-indicator busy animate-pulse" style="width: 12px; height: 12px; display: inline-block;"></span>`;
            
            // Await geocoding resolution
            await state.geocodeManualAddress(address);
            
            // Restore interactive states
            manualAddressBtn.disabled = false;
            manualAddressInput.disabled = false;
            manualAddressBtn.innerHTML = originalHtml;

            // Set dropdown value to custom
            locationSelect.value = "custom";
            
            // Rerender dashboard elements
            updateMap();
            renderStoresList();
            calculateOptimization();
            renderDiscountsGrid();
        }
    };

    manualAddressBtn.addEventListener('click', handleAddressSubmit);
    manualAddressInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAddressSubmit();
        }
    });
}

function setupMapModal() {
    if (mapExpandBtn && mapModal && mapModalClose) {
        mapExpandBtn.addEventListener('click', () => {
            mapModal.classList.remove('hide');
            updateMap(); // Redraw modal map
            if (window.lucide) lucide.createIcons();
        });

        mapModalClose.addEventListener('click', () => {
            mapModal.classList.add('hide');
        });
    }
}

function updateMap(activeRoute = null) {
    if (activeRoute) {
        activeRouteState = activeRoute;
    }
    mapEngine.renderMap('svg-map-wrapper', state.currentLocationKey, activeRouteState);

    if (mapModal && !mapModal.classList.contains('hide')) {
        mapEngine.renderMap('modal-svg-map-wrapper', state.currentLocationKey, activeRouteState);
    }
}

function renderStoresList() {
    const stores = state.getStoresNearby();
    storesRenderedList.innerHTML = '';

    const storeIcons = {
        Maxima: { char: 'M', bg: 'var(--color-maxima)' },
        Iki: { char: 'I', bg: 'var(--color-iki)' },
        Rimi: { char: 'R', bg: 'var(--color-rimi)' },
        Lidl: { char: 'L', bg: 'var(--color-lidl)' },
        Norfa: { char: 'N', bg: 'var(--color-norfa)' },
        Šilas: { char: 'Š', bg: 'var(--color-accent)' }
    };

    Object.entries(stores)
        .sort((a, b) => a[1].distance - b[1].distance)
        .forEach(([key, store]) => {
            const icon = storeIcons[key] || { char: 'S', bg: '#4b5563' };
            const card = document.createElement('div');
            card.className = 'store-card';
            card.innerHTML = `
                <div class="store-icon-wrapper" style="background: ${icon.bg}">${icon.char}</div>
                <div class="store-info">
                    <h4>${store.name}</h4>
                    <span class="store-address-label">
                        <i data-lucide="map-pin" style="width: 10px; height: 10px; display: inline-block; vertical-align: middle;"></i> 
                        ${store.address}
                    </span>
                    <p>Atstumas: ${store.distance} km • ~${store.travelTime} min</p>
                </div>
                <div class="store-meta">
                    <span class="store-distance">${store.distance} km</span>
                    <span class="savings-index">Taupymas: A+</span>
                </div>
            `;
            storesRenderedList.appendChild(card);
        });

    if (window.lucide) lucide.createIcons();
}

// ----------------------------------------------------
// PRODUCT SEARCH & AUTOCOMPLETE
// ----------------------------------------------------
function setupSearch() {
    productSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length > 0) {
            clearSearchBtn.classList.remove('hide');
            renderSuggestions(query);
        } else {
            clearSearchBtn.classList.add('hide');
            suggestionsBox.classList.add('hide');
        }
    });

    clearSearchBtn.addEventListener('click', () => {
        productSearchInput.value = '';
        clearSearchBtn.classList.add('hide');
        suggestionsBox.classList.add('hide');
    });

    // Close suggestions box on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            suggestionsBox.classList.add('hide');
        }
    });
}

function renderSuggestions(query) {
    const matched = products.filter(p => p.name.toLowerCase().includes(query));
    
    if (matched.length === 0) {
        suggestionsBox.innerHTML = `<div class="suggestion-item"><span class="suggestion-name">Prekė nerasta</span></div>`;
        suggestionsBox.classList.remove('hide');
        return;
    }

    suggestionsBox.innerHTML = '';
    matched.slice(0, 5).forEach(prod => {
        // Find best price to show in autocomplete
        let bestPrice = prod.basePrice;
        Object.values(prod.stores).forEach(st => {
            const price = (state.discountsLoaded && st.isDiscounted && st.discount !== null) ? st.discount : st.price;
            if (price < bestPrice) bestPrice = price;
        });

        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.innerHTML = `
            <div class="suggestion-info">
                <span class="suggestion-name">${prod.emoji} ${prod.name}</span>
                <span class="suggestion-meta">Kategorija: ${categories[prod.category]}</span>
            </div>
            <span class="suggestion-price">nuo €${bestPrice.toFixed(2)}</span>
        `;
        item.addEventListener('click', () => {
            state.addToBasket(prod.id);
            renderBasket();
            calculateOptimization();
            productSearchInput.value = '';
            clearSearchBtn.classList.add('hide');
            suggestionsBox.classList.add('hide');
        });
        suggestionsBox.appendChild(item);
    });
    
    suggestionsBox.classList.remove('hide');
}

// ----------------------------------------------------
// DISCOUNTS CATALOG FILTER GRID
// ----------------------------------------------------
function setupFilters() {
    categoryFilter.addEventListener('change', (e) => {
        state.selectedCategoryFilter = e.target.value;
        renderDiscountsGrid();
    });

    storeFilterTags.forEach(tag => {
        tag.addEventListener('click', () => {
            storeFilterTags.forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            state.selectedStoreFilter = tag.getAttribute('data-store');
            renderDiscountsGrid();
        });
    });

    if (catalogCategoryFilter) {
        catalogCategoryFilter.addEventListener('change', () => {
            renderCatalogGrid();
        });
    }
}

function renderDiscountsGrid() {
    discountsGrid.innerHTML = '';
    
    if (!state.discountsLoaded) {
        discountsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: span 10;">
                <i data-lucide="percent" class="empty-icon animate-pulse" style="color: var(--color-primary); background: rgba(99, 102, 241, 0.05); padding: 12px; border-radius: 50%;"></i>
                <p style="font-weight: 700; font-size: 15px; margin-top: 10px; color: var(--text-primary);">Nuolaidų katalogas neįkeltas</p>
                <span class="tip-text" style="max-width: 320px; display: inline-block;">Spustelėkite <strong>„Atnaujinti Akcijas“</strong> viršutinėje juostoje, kad virtualiai nuskenuotumėte parduotuvių nuolaidas!</span>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }
    
    const storeColors = {
        Maxima: 'var(--color-maxima)',
        Iki: 'var(--color-iki)',
        Rimi: 'var(--color-rimi)',
        Lidl: 'var(--color-lidl)',
        Norfa: 'var(--color-norfa)',
        Šilas: 'var(--color-accent)'
    };

    // Filter items which have active discounts
    const discountItems = [];
    products.forEach(prod => {
        Object.entries(prod.stores).forEach(([storeName, storeDetails]) => {
            if (storeDetails.isDiscounted) {
                // Apply filters
                if (state.selectedStoreFilter !== 'all' && state.selectedStoreFilter !== storeName) return;
                if (state.selectedCategoryFilter !== 'all' && state.selectedCategoryFilter !== prod.category) return;
                
                discountItems.push({
                    product: prod,
                    store: storeName,
                    details: storeDetails
                });
            }
        });
    });

    if (discountItems.length === 0) {
        discountsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: span 10;">
                <i data-lucide="percent" class="empty-icon"></i>
                <p>Nėra aktyvių nuolaidų pagal nurodytus filtrus.</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    discountItems.forEach(item => {
        const pct = Math.round(((item.details.price - item.details.discount) / item.details.price) * 100);
        const card = document.createElement('div');
        card.className = 'discount-card';
        card.innerHTML = `
            <span class="badge-store" style="background: ${storeColors[item.store]}">${item.store}</span>
            <div class="discount-card-img">${item.product.emoji}</div>
            <div class="discount-percentage">-${pct}%</div>
            <div class="discount-title">${item.product.name}</div>
            <div class="discount-prices">
                <span class="price-now">€${item.details.discount.toFixed(2)}</span>
                <span class="price-was">€${item.details.price.toFixed(2)}</span>
            </div>
            <button class="add-to-basket-btn" data-id="${item.product.id}">
                <i data-lucide="plus" style="width: 14px; height: 14px;"></i> Įdėti į krepšelį
            </button>
        `;

        card.querySelector('.add-to-basket-btn').addEventListener('click', () => {
            state.addToBasket(item.product.id);
            renderBasket();
            calculateOptimization();
        });

        discountsGrid.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
}

function renderCatalogGrid() {
    if (!catalogGrid) return;
    catalogGrid.innerHTML = '';

    const selectedCat = catalogCategoryFilter ? catalogCategoryFilter.value : 'all';
    
    // Filter products by category
    const filteredProducts = products.filter(prod => {
        if (selectedCat !== 'all' && prod.category !== selectedCat) return false;
        return true;
    });

    if (catalogCountEl) {
        catalogCountEl.textContent = filteredProducts.length;
    }

    if (filteredProducts.length === 0) {
        catalogGrid.innerHTML = `
            <div class="empty-state" style="grid-column: span 10;">
                <i data-lucide="shopping-basket" class="empty-icon"></i>
                <p>Nėra prekių pagal nurodytus filtrus.</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    filteredProducts.forEach(prod => {
        // Calculate regular minimum price across all stores
        const regularPrices = Object.values(prod.stores).map(s => s.price);
        const minRegularPrice = Math.min(...regularPrices);

        let isDiscountedProduct = false;
        let minPrice = minRegularPrice;
        let maxPct = 0;

        if (state.discountsLoaded) {
            // Find if any store has a discount for this product
            const storeDetails = Object.values(prod.stores);
            const discountedDetails = storeDetails.filter(s => s.isDiscounted && s.discount !== null);
            
            if (discountedDetails.length > 0) {
                isDiscountedProduct = true;
                // Min price considering discounts
                const allPrices = storeDetails.map(s => (s.isDiscounted && s.discount !== null) ? s.discount : s.price);
                minPrice = Math.min(...allPrices);
                
                // Calculate max discount percentage
                discountedDetails.forEach(s => {
                    const pct = Math.round(((s.price - s.discount) / s.price) * 100);
                    if (pct > maxPct) maxPct = pct;
                });
            }
        }

        const card = document.createElement('div');
        card.className = 'discount-card';
        
        let badgeHtml = `<span class="badge-store" style="background: var(--color-primary-light, #6366f1)">Katalogas</span>`;
        let pctHtml = '';
        let pricesHtml = `<div class="discount-prices">
            <span class="price-now">nuo €${minPrice.toFixed(2)}</span>
        </div>`;

        if (isDiscountedProduct) {
            badgeHtml = `<span class="badge-store" style="background: #ef4444">AKCIJA</span>`;
            pctHtml = `<div class="discount-percentage">-${maxPct}%</div>`;
            pricesHtml = `<div class="discount-prices">
                <span class="price-now">nuo €${minPrice.toFixed(2)}</span>
                <span class="price-was">€${minRegularPrice.toFixed(2)}</span>
            </div>`;
        }

        card.innerHTML = `
            ${badgeHtml}
            <div class="discount-card-img">${prod.emoji}</div>
            ${pctHtml}
            <div class="discount-title">${prod.name}</div>
            ${pricesHtml}
            <button class="add-to-basket-btn" data-id="${prod.id}">
                <i data-lucide="plus" style="width: 14px; height: 14px;"></i> Įdėti į krepšelį
            </button>
        `;

        card.querySelector('.add-to-basket-btn').addEventListener('click', () => {
            state.addToBasket(prod.id);
            renderBasket();
            calculateOptimization();
        });

        catalogGrid.appendChild(card);
    });

    if (window.lucide) lucide.createIcons();
}

// ----------------------------------------------------
// BASKET ACTIONS
// ----------------------------------------------------
function renderBasket() {
    basketItemsList.innerHTML = '';
    let totalItems = 0;

    if (state.basket.length === 0) {
        basketItemsList.innerHTML = `
            <li class="empty-state">
                <i data-lucide="shopping-basket" class="empty-icon"></i>
                <p>Jūsų pirkinių krepšelis tuščias.</p>
                <span class="tip-text">Naudokitės paieška aukščiau norėdami pridėti prekių.</span>
            </li>
        `;
        basketCountBadge.textContent = '0';
        clearBasketBtn.classList.add('hide');
        optPanel.classList.add('hide');
        routePanel.classList.add('hide');
        updateMap(); // Redraw basic map without route
        if (window.lucide) lucide.createIcons();
        return;
    }

    state.basket.forEach(item => {
        const prod = products.find(p => p.id === item.productId);
        if (!prod) return;

        totalItems += item.quantity;
        const li = document.createElement('li');
        li.className = 'basket-item';
        li.innerHTML = `
            <div class="basket-item-info">
                <span class="basket-item-title">${prod.emoji} ${prod.name}</span>
                <span class="basket-item-sub">Kategorija: ${categories[prod.category]}</span>
            </div>
            <div class="basket-item-actions">
                <div class="basket-item-quantity">
                    <button class="qty-btn dec" data-id="${prod.id}"><i data-lucide="minus" style="width: 12px; height: 12px;"></i></button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn inc" data-id="${prod.id}"><i data-lucide="plus" style="width: 12px; height: 12px;"></i></button>
                </div>
                <button class="btn-remove-item" data-id="${prod.id}">
                    <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
                </button>
            </div>
        `;

        li.querySelector('.dec').addEventListener('click', () => {
            state.updateQuantity(prod.id, -1);
            renderBasket();
            calculateOptimization();
        });

        li.querySelector('.inc').addEventListener('click', () => {
            state.updateQuantity(prod.id, 1);
            renderBasket();
            calculateOptimization();
        });

        li.querySelector('.btn-remove-item').addEventListener('click', () => {
            state.removeFromBasket(prod.id);
            renderBasket();
            calculateOptimization();
        });

        basketItemsList.appendChild(li);
    });

    basketCountBadge.textContent = totalItems;
    clearBasketBtn.classList.remove('hide');
    optPanel.classList.remove('hide');
    
    // Bind optimization toggles
    optTypeRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            state.optimizationType = e.target.value;
            // update radio-card layout
            document.querySelectorAll('.opt-radio-card').forEach(card => card.classList.remove('active'));
            radio.closest('.opt-radio-card').classList.add('active');
            calculateOptimization();
        });
    });

    clearBasketBtn.onclick = () => {
        state.clearBasket();
        renderBasket();
    };

    if (window.lucide) lucide.createIcons();
}

// ----------------------------------------------------
// ROUTE AND BASKET OPTIMIZER MATH
// ----------------------------------------------------
function calculateOptimization() {
    if (state.basket.length === 0) return;

    const singleStoreResults = state.calculateSingleStoreTotals();
    const splitResults = state.calculateSplitStoreTotals();

    // Find the store with the best balance of price and driving time
    let bestBalanceStore = null;
    let minBalanceScore = Infinity;
    let worstStore = null;
    let maxBasketPrice = -Infinity;

    Object.values(singleStoreResults).forEach(res => {
        // Balance score = basket price + (driving time in minutes * 0.15)
        const score = res.basketTotal + (res.travelTimes.car * 0.15);
        if (score < minBalanceScore) {
            minBalanceScore = score;
            bestBalanceStore = res;
        }
        if (res.basketTotal > maxBasketPrice) {
            maxBasketPrice = res.basketTotal;
            worstStore = res;
        }
    });

    // Fallback if worstStore was not set
    if (!worstStore) worstStore = bestBalanceStore;

    // Use selected store override if valid
    const activeSingleStore = (selectedStoreOverride && singleStoreResults[selectedStoreOverride]) 
        ? singleStoreResults[selectedStoreOverride] 
        : bestBalanceStore;

    // Output stats based on optimization selector
    if (state.optimizationType === 'single') {
        const total = activeSingleStore.basketTotal;
        const savings = Math.max(0, worstStore.basketTotal - total);

        optTotalEl.textContent = `€${total.toFixed(2)}`;
        optSavingsEl.textContent = `€${savings.toFixed(2)}`;

        // Render route Stops
        renderStops(activeSingleStore, 'single', bestBalanceStore.storeName);
        
        // Render comparative side-by-side table
        renderStoreComparison(singleStoreResults, activeSingleStore.storeName, bestBalanceStore.storeName);
    } else {
        const total = splitResults.basketTotal;
        const savings = Math.max(0, worstStore.basketTotal - total);

        optTotalEl.textContent = `€${total.toFixed(2)}`;
        optSavingsEl.textContent = `€${savings.toFixed(2)}`;

        // Render route Stops
        renderStops(splitResults, 'split', bestBalanceStore.storeName);

        // Render comparative side-by-side table
        renderStoreComparison(singleStoreResults, 'Split', bestBalanceStore.storeName);
    }
}

function renderStoreComparison(singleStoreResults, activeStoreName, bestBalanceStoreName) {
    if (!storeComparisonList) return;
    storeComparisonList.innerHTML = '';

    // Find the store with the absolute cheapest checkout total
    let cheapestStoreName = null;
    let minBasketTotal = Infinity;
    Object.values(singleStoreResults).forEach(res => {
        if (res.basketTotal < minBasketTotal) {
            minBasketTotal = res.basketTotal;
            cheapestStoreName = res.storeName;
        }
    });

    // Find the store with the absolute closest driving time (Fastest)
    let fastestStoreName = null;
    let minCarTime = Infinity;
    Object.values(singleStoreResults).forEach(res => {
        if (res.travelTimes.car < minCarTime) {
            minCarTime = res.travelTimes.car;
            fastestStoreName = res.storeName;
        }
    });

    const storeIcons = {
        Maxima: { char: 'M', bg: 'var(--color-maxima)' },
        Iki: { char: 'I', bg: 'var(--color-iki)' },
        Rimi: { char: 'R', bg: 'var(--color-rimi)' },
        Lidl: { char: 'L', bg: 'var(--color-lidl)' },
        Norfa: { char: 'N', bg: 'var(--color-norfa)' },
        Šilas: { char: 'Š', bg: 'var(--color-accent)' }
    };

    Object.values(singleStoreResults)
        .sort((a, b) => a.basketTotal - b.basketTotal) // Sort by price to show cheapest first
        .forEach(res => {
            const isSelected = activeStoreName === res.storeName;
            const icon = storeIcons[res.storeName] || { char: 'S', bg: '#4b5563' };
            
            // Build badges
            let badgeHtml = '';
            if (res.storeName === bestBalanceStoreName) {
                badgeHtml = `<span class="comparison-rec-badge best">Optimalus</span>`;
            } else if (res.storeName === cheapestStoreName) {
                badgeHtml = `<span class="comparison-rec-badge cheapest">Pigiausias</span>`;
            } else if (res.storeName === fastestStoreName) {
                badgeHtml = `<span class="comparison-rec-badge fastest">Greičiausias</span>`;
            }

            // Availability text
            const totalItemsInBasket = state.basket.length;
            const availableItems = totalItemsInBasket - res.missingCount;
            const isFullyAvailable = res.missingCount === 0;
            const availabilityClass = isFullyAvailable ? 'full' : 'partial';
            const availabilityText = isFullyAvailable 
                ? `${availableItems}/${totalItemsInBasket} prekių` 
                : `${availableItems}/${totalItemsInBasket} (trūksta ${res.missingCount})`;

            const row = document.createElement('div');
            row.className = `comparison-row ${isSelected ? 'selected' : ''}`;
            row.innerHTML = `
                <div class="comparison-row-left">
                    <div class="comparison-store-badge" style="background: ${icon.bg}">${icon.char}</div>
                    <div class="comparison-store-info">
                        <span class="comparison-store-name">${res.storeName}</span>
                        <span class="comparison-store-dist">📍 ${res.distance} km</span>
                    </div>
                </div>
                <div class="comparison-row-center">
                    <div class="comparison-times">
                        <span class="comparison-time-item" title="Automobiliu: ${res.travelTimes.car} min"><i data-lucide="car"></i> ${res.travelTimes.car}m</span>
                        <span class="comparison-time-item" title="Viešuoju transportu: ${res.travelTimes.transit} min"><i data-lucide="bus"></i> ${res.travelTimes.transit}m</span>
                        <span class="comparison-time-item" title="Pėsčiomis: ${res.travelTimes.foot} min"><i data-lucide="footprints"></i> ${res.travelTimes.foot}m</span>
                    </div>
                </div>
                <div class="comparison-row-right">
                    <span class="comparison-availability-badge ${availabilityClass}">${availabilityText}</span>
                    ${badgeHtml}
                    <span class="comparison-grand-total">€${res.basketTotal.toFixed(2)}</span>
                </div>
            `;

            // Row click listener
            row.addEventListener('click', () => {
                selectedStoreOverride = res.storeName;
                if (state.optimizationType !== 'single') {
                    state.optimizationType = 'single';
                    const singleRadio = document.querySelector('input[name="opt-type"][value="single"]');
                    if (singleRadio) {
                        singleRadio.checked = true;
                        document.querySelectorAll('.opt-radio-card').forEach(card => card.classList.remove('active'));
                        singleRadio.closest('.opt-radio-card').classList.add('active');
                    }
                }
                calculateOptimization();
            });

            storeComparisonList.appendChild(row);
        });

    if (window.lucide) lucide.createIcons();
}

function renderStops(results, type, bestBalanceStoreName = null) {
    routeStopsList.innerHTML = '';
    routePanel.classList.remove('hide');

    const profile = locationProfiles[state.currentLocationKey];

    if (type === 'single') {
        routeTitle.textContent = `Kelionė į ${results.storeName}`;
        
        // Start Stop
        const startNode = document.createElement('div');
        startNode.className = 'stop-node start';
        startNode.innerHTML = `
            <span class="stop-bullet"></span>
            <div class="stop-details">
                <h5>Mano vieta</h5>
                <p>${profile.name}</p>
            </div>
        `;
        routeStopsList.appendChild(startNode);

        // Store Stop
        const storeNode = document.createElement('div');
        storeNode.className = 'stop-node store';
        storeNode.innerHTML = `
            <span class="stop-bullet"></span>
            <div class="stop-details">
                <h5>${results.storeName} (${profile.stores[results.storeName].name})</h5>
                <p>Nusipirkti visas ${state.basket.reduce((a, b) => a + b.quantity, 0)} prekes už €${results.basketTotal.toFixed(2)}</p>
                <small class="text-muted"><i data-lucide="map-pin" style="width: 10px; height: 10px; display: inline-block;"></i> ${profile.stores[results.storeName].address}</small>
            </div>
        `;
        routeStopsList.appendChild(storeNode);

        // Update footer metrics
        routeDistance.textContent = `${(results.distance * 2).toFixed(1)} km`;
        routeTimeCar.textContent = `${results.travelTimes.car} min`;
        routeTimeTransit.textContent = `${results.travelTimes.transit} min`;
        routeTimeFoot.textContent = `${results.travelTimes.foot} min`;
        routeItemsCount.textContent = `${state.basket.reduce((a, b) => a + b.quantity, 0)} vnt.`;

        // Update badge recommended or alternative label
        if (results.storeName === bestBalanceStoreName) {
            routeBadgeLabel.className = 'badge-best';
            routeBadgeLabel.textContent = 'Rekomenduojama';
        } else {
            routeBadgeLabel.className = 'badge-best alternative';
            routeBadgeLabel.textContent = 'Pasirinkta Alternatyva';
        }

        // Draw Map Paths & Update State
        const stopCoords = profile.stores[results.storeName];
        updateMap({
            stops: [ stopCoords ]
        });

    } else {
        routeTitle.textContent = `Padalintas kelių parduotuvių maršrutas`;

        // Start Stop
        const startNode = document.createElement('div');
        startNode.className = 'stop-node start';
        startNode.innerHTML = `
            <span class="stop-bullet"></span>
            <div class="stop-details">
                <h5>Mano vieta</h5>
                <p>${profile.name}</p>
            </div>
        `;
        routeStopsList.appendChild(startNode);

        // Store Stops
        const storeStops = [];
        results.splitItems.forEach(item => {
            const existing = storeStops.find(s => s.storeName === item.store);
            if (existing) {
                existing.itemsCount += item.quantity;
                existing.totalCost += item.totalPrice;
                existing.itemNames.push(`${item.name} (x${item.quantity})`);
            } else {
                storeStops.push({
                    storeName: item.store,
                    itemsCount: item.quantity,
                    totalCost: item.totalPrice,
                    itemNames: [`${item.name} (x${item.quantity})`],
                    coords: profile.stores[item.store].coords,
                    address: profile.stores[item.store].address
                });
            }
        });

        storeStops.forEach(stop => {
            const node = document.createElement('div');
            node.className = 'stop-node store';
            node.innerHTML = `
                <span class="stop-bullet"></span>
                <div class="stop-details">
                    <h5>${stop.storeName}</h5>
                    <p>Prekės (${stop.itemsCount} vnt.): ${stop.itemNames.join(', ')} • Išlaidos: €${stop.totalCost.toFixed(2)}</p>
                    <small class="text-muted"><i data-lucide="map-pin" style="width: 10px; height: 10px; display: inline-block;"></i> ${stop.address}</small>
                </div>
            `;
            routeStopsList.appendChild(node);
        });

        // Update footer metrics
        routeDistance.textContent = `${results.totalDistance.toFixed(1)} km`;
        routeTimeCar.textContent = `${results.travelTimes.car} min`;
        routeTimeTransit.textContent = `${results.travelTimes.transit} min`;
        routeTimeFoot.textContent = `${results.travelTimes.foot} min`;
        routeItemsCount.textContent = `${state.basket.reduce((a, b) => a + b.quantity, 0)} vnt.`;

        // Update badge label for split store optimization
        routeBadgeLabel.className = 'badge-best';
        routeBadgeLabel.textContent = 'Padalintas Maršrutas';

        // Draw Map Paths & Update State
        updateMap({
            stops: storeStops
        });
    }

    if (window.lucide) lucide.createIcons();
}

// ----------------------------------------------------
// SIMULATED SCRAPER ACTIONS & LOG OUTPUTS
// ----------------------------------------------------
function setupScraperTrigger() {
    triggerScrapeBtn.addEventListener('click', () => {
        // Toggle tab to Console Log Screen
        const tabBtn = document.querySelector('.tab-btn[data-tab="scraper-logs"]');
        if (tabBtn) tabBtn.click();

        // Start scraping simulation
        triggerScrapeBtn.disabled = true;
        scraperStatusBadge.textContent = 'SCRAPING...';
        scraperStatusBadge.className = 'status-badge working';
        consoleLogsScreen.innerHTML = '';

        scraperSim.runScraper(
            (logLine, type) => {
                const line = document.createElement('div');
                line.className = `log-line ${type}`;
                line.textContent = logLine;
                consoleLogsScreen.appendChild(line);
                consoleLogsScreen.scrollTop = consoleLogsScreen.scrollHeight;
            },
            (count) => {
                triggerScrapeBtn.disabled = false;
                scraperStatusBadge.textContent = 'SYNCHRONIZED';
                scraperStatusBadge.className = 'status-badge complete';
                
                state.discountsLoaded = true; // Unlock all supermarket discounts!
                state.activeScrapeDiscountsCount = count;
                updateHeaderStats();
                calculateOptimization(); // Recalculate cart pricing with weekly discounts!
                renderDiscountsGrid(); // Refresh grid cards
                renderCatalogGrid(); // Refresh catalog grid cards
            }
        );
    });
}

function updateHeaderStats() {
    headerDiscountCount.textContent = state.activeScrapeDiscountsCount;
}

// Fire application
document.addEventListener('DOMContentLoaded', init);
window.addEventListener('load', init);
