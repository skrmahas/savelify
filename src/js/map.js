// Premium interactive Leaflet.js map renderer for Savelify
import { locationProfiles, supermarketRegistry, calculateHaversineDistance } from './state.js';

let maps = {}; // Caches leaflet instances by element ID to avoid double initialization collisions

export const mapEngine = {
    renderMap(containerId, locationKey, activeRoute = null) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const profile = locationProfiles[locationKey];
        if (!profile) return;

        const userCoords = profile.coords; // [lat, lng]
        const stores = profile.stores;

        // Clean up previous Leaflet instance on this container if it exists
        if (maps[containerId]) {
            try {
                maps[containerId].off();
                maps[containerId].remove();
            } catch (e) {
                console.error("Error clearing Leaflet map:", e);
            }
            maps[containerId] = null;
        }

        // Empty out SVG placeholders or old divs
        container.innerHTML = '';
        const mapDiv = document.createElement('div');
        mapDiv.style.width = '100%';
        mapDiv.style.height = '100%';
        mapDiv.style.borderRadius = 'inherit';
        container.appendChild(mapDiv);

        // Initialize dynamic Leaflet map
        const map = L.map(mapDiv, {
            center: userCoords,
            zoom: 13,
            zoomControl: containerId === 'modal-svg-map-wrapper', // Show controls only on fullscreen expanded modal map
            attributionControl: false
        });
        maps[containerId] = map;

        // Load premium CartoDB Dark Matter thematic layers to match premium HSL theme
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            maxZoom: 19
        }).addTo(map);

        // Plot User's real position using highly visible glowing circlemarker
        const userMarker = L.circleMarker(userCoords, {
            radius: 9,
            fillColor: '#6366f1',
            fillOpacity: 0.95,
            color: '#ffffff',
            weight: 2,
            className: 'leaflet-user-pulse' // Custom pulse identifier
        }).addTo(map);

        userMarker.bindTooltip(`<strong>Mano Pozicija</strong><br><small>${profile.name}</small>`, {
            direction: 'top',
            className: 'premium-leaflet-tooltip'
        });

        // Lithuanian Store chains brand color schemes
        const storeColors = {
            Maxima: "#e31e24",
            Iki: "#a3c617",
            Rimi: "#da291c",
            Lidl: "#002f6c",
            Norfa: "#0b733b",
            Šilas: "#f97316"
        };

        // Plot all stores dynamically with customizable hover info
        Object.entries(supermarketRegistry).forEach(([storeName, branches]) => {
            const color = storeColors[storeName] || "#6b7280";
            
            branches.forEach(branch => {
                // Determine if this specific branch is the closest/selected one for the active location
                const selectedBranch = stores[storeName];
                const isSelected = selectedBranch && 
                                   selectedBranch.coords[0] === branch.coords[0] && 
                                   selectedBranch.coords[1] === branch.coords[1];

                // Check if this branch is part of the currently plotted route stops
                let isRouteStop = false;
                if (activeRoute && activeRoute.stops) {
                    isRouteStop = activeRoute.stops.some(stop => 
                        stop.coords && 
                        stop.coords[0] === branch.coords[0] && 
                        stop.coords[1] === branch.coords[1]
                    );
                }

                const isActive = isSelected || isRouteStop;

                // Compute geodesic distance from current user coordinates
                const distance = calculateHaversineDistance(userCoords, branch.coords);
                const travelTime = Math.max(2, Math.round(distance * 8));

                // Dual styling visual hierarchy:
                // Active/Closest stores are large, solid, with a distinct white border.
                // Alternative/Other stores are smaller, semi-transparent, with a gray outline.
                const radius = isActive ? 9 : 6.5;
                const fillOpacity = isActive ? 0.95 : 0.25;
                const opacity = isActive ? 1.0 : 0.4;
                const weight = isActive ? 2 : 1;
                const strokeColor = isActive ? '#ffffff' : '#9ca3af';

                const storeMarker = L.circleMarker(branch.coords, {
                    radius: radius,
                    fillColor: color,
                    fillOpacity: fillOpacity,
                    color: strokeColor,
                    opacity: opacity,
                    weight: weight,
                    className: isActive ? 'leaflet-active-store-marker' : 'leaflet-alternative-store-marker'
                }).addTo(map);

                // Compute details for custom tooltips
                let tooltipContent = `
                    <div style="font-family: 'Outfit', sans-serif; padding: 4px;">
                        <strong style="color: ${color}; font-size: 13px;">${branch.name}</strong>
                        ${isSelected ? ' <span style="background: var(--color-primary); color: #ffffff; font-size: 9px; padding: 1px 4px; border-radius: 4px; font-weight: bold; vertical-align: middle;">Artimiausia</span>' : ''}<br>
                        <span style="color: #d1d5db; font-size: 11px;">📍 ${branch.address}</span><br>
                        <span style="color: #9ca3af; font-size: 11px;">🛣️ Atstumas: <strong>${distance.toFixed(1)} km</strong> (~${travelTime} min)</span>
                `;

                // If an active calculated optimal path exists, append dynamic shopping list details directly into the tooltip!
                if (activeRoute && activeRoute.stops) {
                    const routeStop = activeRoute.stops.find(s => 
                        s.coords && 
                        s.coords[0] === branch.coords[0] && 
                        s.coords[1] === branch.coords[1]
                    );
                    if (routeStop && routeStop.itemsCount) {
                        tooltipContent += `
                            <div style="margin-top: 6px; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 4px;">
                                <span style="color: var(--color-primary); font-size: 11px; font-weight: bold;">
                                    🛒 Pirkti prekių: ${routeStop.itemsCount} vnt.
                                </span><br>
                                <span style="color: #ffffff; font-size: 11px; font-weight: bold;">
                                    💰 Išlaidos čia: €${routeStop.totalCost.toFixed(2)}
                                </span>
                            </div>
                        `;
                    }
                }

                tooltipContent += `</div>`;

                storeMarker.bindTooltip(tooltipContent, {
                    direction: 'top',
                    sticky: true,
                    className: 'premium-leaflet-tooltip'
                });
            });
        });

        // Plot Optimized Shopping Path lines
        if (activeRoute && activeRoute.stops && activeRoute.stops.length > 0) {
            const polylineCoords = [ userCoords ];
            
            activeRoute.stops.forEach(stop => {
                if (stop.coords) {
                    polylineCoords.push(stop.coords);
                }
            });
            // Loop back to user starting coordinate
            polylineCoords.push(userCoords);

            // Draw clean animated road polyline path
            const polyline = L.polyline(polylineCoords, {
                color: '#6366f1',
                weight: 4,
                opacity: 0.85,
                dashArray: '8, 8',
                lineJoin: 'round'
            }).addTo(map);

            // Zoom/pan map dynamically to envelope the exact bounds of our optimized shopping route!
            try {
                const bounds = L.latLngBounds(polylineCoords);
                map.fitBounds(bounds, { padding: [40, 40] });
            } catch (e) {
                console.error("Error setting polyline bounds zoom:", e);
            }
        }
    }
};
