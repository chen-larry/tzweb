// ===== 地图抽屉组件 =====
let selectedLocation = null;
let recommendedLocation = null;
let anchor = { lat: 37.35, lng: -122.0 };
let isUserAuthorized = false;
let map = null, markers = {};
let mapDrawerSource = null;

const locations = [
    {
        id: 1, name: 'Cupertino', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '669-295-7579', email: 'cupertino@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 156, lat: 37.303, lng: -122.032,
        image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 2, name: 'Fremont', address: '39000 Paseo Padre Pkwy, Fremont, CA 94538',
        phone: '510-777-8888', email: 'fremont@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 189, lat: 37.548, lng: -121.988,
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 3, name: 'Los Altos', address: '123 Main St, Los Altos, CA 94022',
        phone: '650-444-5555', email: 'losaltos@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 142, lat: 37.378, lng: -122.117,
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 4, name: 'Milpitas', address: '150 E Calaveras Blvd, Milpitas, CA 95035',
        phone: '408-999-0000', email: 'milpitas@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 167, lat: 37.432, lng: -121.899,
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 5, name: 'Mountain View', address: '500 Castro St, Mountain View, CA 94041',
        phone: '650-888-9999', email: 'mountainview@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 174, lat: 37.394, lng: -122.078,
        image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 6, name: 'Palo Alto', address: '456 University Ave, Palo Alto, CA 94301',
        phone: '650-333-4444', email: 'paloalto@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 178, lat: 37.441, lng: -122.163,
        image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 7, name: 'San Jose', address: '456 S 1st St, San Jose, CA 95113',
        phone: '408-111-2222', email: 'sanjose@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 203, lat: 37.339, lng: -121.885,
        image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 8, name: 'Sunnyvale', address: '123 E El Camino Real, Sunnyvale, CA 94087',
        phone: '408-111-2222', email: 'sunnyvale@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 195, lat: 37.368, lng: -122.036,
        image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=400&q=70'
    }
];

function initMapDrawer() {
    if (document.getElementById('mapOverlay')) return;

    const drawerHTML = `
    <div id="mapOverlay" class="fixed inset-0 bg-black/50 z-[60] hidden transition-opacity" onclick="if(event.target.id === 'mapOverlay') closeMapDrawer()">
        <div id="mapDrawer" class="fixed top-0 right-0 bottom-0 bg-white shadow-2xl w-full md:w-[860px] lg:w-[1000px] transform translate-x-full transition-transform duration-300 flex flex-col">
            <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center shrink-0">
                <div class="text-xl font-bold text-gray-800">Find your nearest center</div>
                <button onclick="closeMapDrawer()" class="text-gray-400 hover:text-gray-600 transition">
                    <i class="fas fa-times text-2xl"></i>
                </button>
            </div>
            <div id="mapInnerFlex" class="flex-1 flex flex-col md:flex-row overflow-hidden">
                <div id="mapListPanel" class="w-full md:w-[420px] border-r border-gray-200 flex flex-col bg-gray-50 overflow-hidden">
                    <div class="flex-1 overflow-y-auto p-4" id="locationsList"></div>
                </div>
                <div id="mapMapPanel" class="flex-1 bg-gray-200 relative z-0 min-h-[300px]">
                    <div id="map" class="w-full h-full"></div>
                </div>
            </div>
        </div>
    </div>
    `;

    const parser = new DOMParser();
    const drawerElement = parser.parseFromString(drawerHTML, 'text/html').body.firstChild;
    document.body.appendChild(drawerElement);
}

function openEvaluationMapDrawer() {
    return openMapDrawer('webEvaluation');
}

function openBookingMapDrawer() {
    return openMapDrawer('webFindCampus');
}

function openMapDrawer(source = 'findCampus') {
    mapDrawerSource = source;
    selectedLocation = null;

    const overlay = document.getElementById('mapOverlay');
    const drawer = document.getElementById('mapDrawer');
    if (!overlay || !drawer) {
        console.error('Map drawer not found, initializing...');
        initMapDrawer();
        setTimeout(() => openMapDrawer(source), 100);
        return;
    }

    overlay.classList.remove('hidden');
    setTimeout(() => {
        drawer.classList.remove('translate-x-full');
        initMap();
        setTimeout(() => { if (map) map.invalidateSize(); }, 300);
    }, 10);

    detectRecommendedLocation();
    renderLocationList();
}

function closeMapDrawer() {
    const drawer = document.getElementById('mapDrawer');
    drawer.classList.add('translate-x-full');
    setTimeout(() => {
        document.getElementById('mapOverlay').classList.add('hidden');
    }, 300);
}

function haversine(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function kmToMi(km) { return (km * 0.621371).toFixed(1); }

function isVenueOpen(location) {
    const now = new Date();
    const day = now.getDay();
    const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const todayHours = location.hours[dayNames[day]];

    if (!todayHours || todayHours.toLowerCase() === 'closed') return false;
    const timeMatch = todayHours.match(/(\d{1,2}):(\d{2})\s*(AM|PM)\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!timeMatch) return false;

    const openHour = parseInt(timeMatch[1]) + (timeMatch[3].toUpperCase() === 'PM' && timeMatch[1] !== '12' ? 12 : 0);
    const openMin = parseInt(timeMatch[2]);
    const closeHour = parseInt(timeMatch[4]) + (timeMatch[6].toUpperCase() === 'PM' && timeMatch[4] !== '12' ? 12 : 0);
    const closeMin = parseInt(timeMatch[5]);
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const openMinutes = openHour * 60 + openMin;
    const closeMinutes = closeHour * 60 + closeMin;
    return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}

function getTodayHours(hours) {
    const dayKeys = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const today = new Date().getDay();
    const todayKey = dayKeys[today];
    return hours[todayKey] || 'Closed';
}

function sortedLocations() {
    return [...locations].map(loc => ({
        ...loc,
        distKm: haversine(anchor.lat, anchor.lng, loc.lat, loc.lng)
    })).sort((a, b) => a.distKm - b.distKm);
}

function setAnchor(lat, lng, userAuthorized = false) {
    anchor = { lat, lng };
    isUserAuthorized = userAuthorized;
    const sorted = sortedLocations();
    if (isUserAuthorized) {
        recommendedLocation = sorted[0] || null;
        selectedLocation = recommendedLocation;
    } else {
        recommendedLocation = null;
        if (!selectedLocation && sorted.length > 0) selectedLocation = sorted[0];
    }
    renderLocationList();
}

function detectRecommendedLocation() {
    setAnchor(anchor.lat, anchor.lng, false);
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
        pos => setAnchor(pos.coords.latitude, pos.coords.longitude, true),
        () => setAnchor(37.35, -122.0, false)
    );
}

function renderLocationList() {
    const container = document.getElementById('locationsList');
    if (!container) return;
    container.innerHTML = '';

    const sorted = sortedLocations();
    sorted.forEach(loc => {
        const isSelected = selectedLocation?.id === loc.id;
        const isRecommended = recommendedLocation?.id === loc.id;
        const miles = kmToMi(loc.distKm);
        const isOpen = isVenueOpen(loc);
        const statusText = isOpen ? 'Open now' : 'Closed';
        const statusColor = isOpen ? 'text-green-600' : 'text-gray-400';

        const card = document.createElement('div');
        card.className = `mb-3 rounded-xl border-2 cursor-pointer transition-all ${
            isSelected ? 'border-brand bg-white shadow-lg' : 'border-gray-200 bg-white hover:border-brand'
        }`;

        card.innerHTML = `
            <div class="p-4">
                <div class="flex justify-between items-start gap-2">
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                            <h3 class="text-lg font-bold ${isSelected ? 'text-brand' : 'text-gray-800'}">${loc.name}</h3>
                            ${isRecommended ? '<span class="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">Recommended</span>' : ''}
                        </div>
                        <p class="text-sm text-gray-600 mt-1"><i class="fas fa-map-marker-alt text-gray-400 mr-1"></i>${loc.address}</p>
                        <p class="text-xs mt-1"><span class="${statusColor} font-medium">${statusText}</span> <span class="text-gray-600">· ${getTodayHours(loc.hours)}</span></p>
                    </div>
                    ${isUserAuthorized ? `<div class="text-right shrink-0">
                        <div class="text-base font-bold text-brand">${miles} miles</div>
                        <div class="text-[10px] text-gray-400 uppercase">away</div>
                    </div>` : ''}
                </div>
                ${isSelected ? `
                    <div class="mt-3 pt-3 border-t border-gray-100 space-y-1.5 text-sm text-gray-600">
                        <p>Phone: ${loc.phone}</p>
                        <p>Email: ${loc.email}</p>
                        <p class="text-xs text-gray-500 mt-2">Free parking and walk-ins welcome.</p>
                    </div>
                    <div class="mt-3 space-y-2">
                        ${mapDrawerSource === 'webFindCampus' ? `
                            <button onclick="event.stopPropagation(); handleGoToCenterPage('${loc.name}');" class="w-full py-2.5 bg-[#e9e3ff] hover:bg-[#d4c8ff] text-[#6750eb] rounded-xl font-semibold transition text-sm">
                                Go to center page
                            </button>
                        ` : ''}
                        <button onclick="event.stopPropagation(); handleScheduleEvaluation(${loc.id}, ${loc.lat}, ${loc.lng});" class="w-full py-2.5 bg-[#6750eb] hover:bg-[#5a3ed4] text-white rounded-xl font-semibold shadow-md transition text-sm">
                            Schedule an evaluation
                        </button>
                    </div>
                ` : ''}
            </div>
        `;

        card.onclick = () => {
            selectedLocation = loc;
            renderLocationList();
            updateMapMarkers();
        };

        container.appendChild(card);
    });
}

function initMap() {
    if (map) return;
    map = L.map('map').setView([37.4, -122.0], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);

    const grey = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-grey.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
    });
    const purple = L.icon({
        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
    });

    const bounds = [];
    locations.forEach(loc => {
        const marker = L.marker([loc.lat, loc.lng], { icon: grey }).addTo(map);

        const popupHTML = `
            <div style="width: 280px; font-family: inherit;">
                <img src="${loc.image}" alt="${loc.name}" style="display: block; width: 100%; height: 140px; object-fit: cover;">
                <div style="padding: 16px;">
                    <div style="font-weight: 700; font-size: 16px; color: #1f2937; margin-bottom: 4px;">${loc.name}</div>
                    <div style="font-size: 13px; color: #6b7280; margin-top: 4px; line-height: 1.4;">${loc.address}</div>
                    <div style="font-size: 14px; color: #6750eb; margin-top: 8px; font-weight: 600;">Phone: ${loc.phone}</div>
                    <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 12px;">
                        ${mapDrawerSource === 'webFindCampus' ? `
                            <button style="padding: 10px 12px; background: #e9e3ff; color: #6750eb; border: none; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer;" onclick="handleGoToCenterPage('${loc.name}')">Go to center page</button>
                        ` : ''}
                        <button style="padding: 10px 12px; background: #6750eb; color: white; border: none; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer;" onclick="handleScheduleEvaluation(${loc.id}, ${loc.lat}, ${loc.lng})">Schedule an evaluation</button>
                    </div>
                </div>
            </div>
        `;

        marker.bindPopup(popupHTML, { maxWidth: 300, closeButton: true });

        marker.on('click', () => {
            selectedLocation = loc;
            renderLocationList();
            updateMapMarkers();
            marker.openPopup();
        });

        markers[loc.id] = { marker, grey, purple };
        bounds.push([loc.lat, loc.lng]);
    });

    if (bounds.length) map.fitBounds(bounds, { padding: [30, 30] });

    map.on('zoomstart dragstart', () => {
        map.closePopup();
    });

    updateMapMarkers();
}

function updateMapMarkers() {
    if (!map) return;
    Object.entries(markers).forEach(([id, m]) => {
        const isActive = selectedLocation?.id === parseInt(id);
        m.marker.setIcon(isActive ? m.purple : m.grey);
        m.marker.setZIndexOffset(isActive ? 1000 : 0);
        if (isActive) {
            map.flyTo(m.marker.getLatLng(), 11, { duration: 0.5 });
        }
    });
}

function handleGoToCenterPage(campusName) {
    const target = selectedLocation;
    if (!target) {
        alert('请先选择校区');
        return;
    }
    if (mapDrawerSource === 'webFindCampus') {
        window.location.href = `https://www.jointhinkzone.com/${target.name}`;
    }
}

function handleScheduleEvaluation(locId, lat, lng) {
    const target = selectedLocation;
    if (!target) {
        alert('请先选择校区');
        return;
    }

    if (mapDrawerSource === 'webEvaluation') {
        const params = new URLSearchParams({ locId: locId, lat: lat, lng: lng });
        closeMapDrawer();
        window.location.href = `/book/index.html?${params}`;
    } else if (mapDrawerSource === 'webFindCampus') {
        window.location.href = 'https://www.jointhinkzone.com/order/create-bm/20714?orderOrigin=1';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (!document.getElementById('mapOverlay')) {
        initMapDrawer();
    }
});
