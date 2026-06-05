// ===== 地图抽屉组件 =====
// 地图抽屉状态和数据
let selectedLocation = null;
let recommendedLocation = null;
let anchor = { lat: 37.35, lng: -122.0 };
let isUserAuthorized = false;
let map = null, markers = {};
let mapScrollInited = false;
let mapDrawerSource = null; // 'findCampus' 或 'evaluation'

// 校区数据
const locations = [
    {
        id: 1, name: 'Cupertino', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '669-295-7579', email: 'cupertino@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 156, lat: 37.303, lng: -122.032,
        image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 2, name: 'Sunnyvale', address: '123 E El Camino Real, Sunnyvale, CA 94087',
        phone: '408-111-2222', email: 'sunnyvale@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 203, lat: 37.368, lng: -122.036,
        image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 3, name: 'Palo Alto', address: '456 University Ave, Palo Alto, CA 94301',
        phone: '650-333-4444', email: 'paloalto@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 178, lat: 37.441, lng: -122.163,
        image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 4, name: 'San Mateo', address: '789 S B St, San Mateo, CA 94401',
        phone: '650-555-6666', email: 'sanmateo@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 142, lat: 37.562, lng: -122.325,
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 5, name: 'Fremont', address: '39000 Paseo Padre Pkwy, Fremont, CA 94538',
        phone: '510-777-8888', email: 'fremont@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 189, lat: 37.548, lng: -121.988,
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 6, name: 'Milpitas', address: '150 E Calaveras Blvd, Milpitas, CA 95035',
        phone: '408-999-0000', email: 'milpitas@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 167, lat: 37.432, lng: -121.899,
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 7, name: 'Santa Clara', address: '2000 El Camino Real, Santa Clara, CA 95050',
        phone: '408-222-3333', email: 'santaclara@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 195, lat: 37.354, lng: -121.955,
        image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 8, name: 'Mountain View', address: '500 Castro St, Mountain View, CA 94041',
        phone: '650-888-9999', email: 'mountainview@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 174, lat: 37.394, lng: -122.078,
        image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=400&q=70'
    },
];

// 初始化地图抽屉组件
function initMapDrawer() {
    // 注入 HTML 到页面
    const drawerHTML = `
    <!-- ===== 地图选校抽屉 ===== -->
    <div id="mapOverlay" class="fixed inset-0 bg-black/50 z-[60] hidden transition-opacity" onclick="if(event.target.id === 'mapOverlay') closeMapDrawer()">
        <div id="mapDrawer" class="fixed top-0 right-0 bottom-0 bg-white shadow-2xl w-full md:w-[860px] lg:w-[1000px] transform translate-x-full transition-transform duration-300 flex flex-col">
            <!-- PC端顶部 -->
            <div class="desktop-only px-6 py-4 border-b flex justify-between items-center shrink-0">
                <div class="text-xl font-bold text-gray-800">
                    Find your nearest center
                </div>
                <button onclick="closeMapDrawer()" class="text-gray-400 hover:text-gray-600 transition">
                    <i class="fas fa-times text-2xl"></i>
                </button>
            </div>
            <!-- 移动端导航栏 -->
            <div class="mobile-only px-4 py-4 border-b flex items-center gap-3 shrink-0">
                <button onclick="closeMapDrawer()" class="text-gray-600 hover:text-gray-800 transition">
                    <i class="fas fa-chevron-left text-xl"></i>
                </button>
                <span class="text-sm font-bold text-gray-800 tracking-wide flex-1 text-center" id="drawerMobileTitle">Find your nearest center</span>
                <div class="w-6"></div>
            </div>
            <div id="mapInnerFlex" class="flex-1 flex flex-col md:flex-row overflow-hidden">
                <div id="mapListPanel" class="w-full md:w-[420px] border-r flex flex-col bg-gray-50 overflow-hidden">
                    <!-- 移动端列表标题 -->
                    <div class="mobile-only px-4 pt-4 pb-2">
                        <div class="text-lg font-bold text-gray-800">Find your nearest center</div>
                    </div>
                    <!-- 已选校区显示 -->
                    <div id="selectedLocationBanner" class="hidden px-4 py-3 bg-brand-50 border-b border-brand-200">
                        <p class="text-sm text-gray-600">已选择：<span id="selectedLocationName" class="font-bold text-brand-600"></span></p>
                    </div>
                    <div class="flex-1 overflow-y-auto no-scrollbar p-4" id="locationsList"></div>
                </div>
                <div id="mapMapPanel" class="flex-1 bg-gray-200 relative z-0 min-h-[300px]">
                    <div id="map" class="w-full h-full"></div>
                </div>
            </div>
        </div>
    </div>
    `;

    // 在 body 末尾添加地图抽屉
    const parser = new DOMParser();
    const drawerElement = parser.parseFromString(drawerHTML, 'text/html').body.firstChild;
    document.body.appendChild(drawerElement);

    // 暴露到全局
    window.map = null;
    Object.defineProperty(window, 'map', {
        get: function() { return map; },
        set: function(val) { map = val; }
    });
}

// 打开地图抽屉（for evaluation）
function openEvaluationMapDrawer() {
    return openMapDrawer('evaluation');
}

// 打开地图抽屉（for booking/find campus）
function openBookingMapDrawer() {
    window.location.href = 'https://www.jointhinkzone.com/order/create-bm/20714?orderOrigin=1';
}

// 打开地图抽屉
function openMapDrawer(source = 'findCampus') {
    mapDrawerSource = source;
    selectedLocation = null;

    const overlay = document.getElementById('mapOverlay');
    const drawer = document.getElementById('mapDrawer');
    overlay.classList.remove('hidden');
    setTimeout(() => {
        drawer.classList.remove('translate-x-full');
        initMap();
        initMobileMapScroll();
        setTimeout(() => { if (map) map.invalidateSize(); }, 300);
    }, 10);
    detectRecommendedLocation();
    renderLocationList();
    updateSelectedLocationBanner();

    // 确保有默认选择
    setTimeout(() => {
        if (!selectedLocation && locations.length > 0) {
            const sorted = sortedLocations();
            selectedLocation = sorted[0];
            renderLocationList();
            updateMapMarkers();
            updateSelectedLocationBanner();
        }
    }, 100);
}

// 关闭地图抽屉
function closeMapDrawer() {
    const drawer = document.getElementById('mapDrawer');
    drawer.classList.add('translate-x-full');
    setTimeout(() => {
        document.getElementById('mapOverlay').classList.add('hidden');
    }, 300);
}

// 更新已选校区显示
function updateSelectedLocationBanner() {
    const banner = document.getElementById('selectedLocationBanner');
    const nameSpan = document.getElementById('selectedLocationName');

    if (selectedLocation) {
        banner.classList.remove('hidden');
        nameSpan.textContent = selectedLocation.name;
    } else {
        banner.classList.add('hidden');
    }
}

// Haversine 距离计算
function haversine(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function kmToMi(km) { return km * 0.621371; }

// 检测教学点是否营业中
function isVenueOpen(location) {
    const now = new Date();
    const day = now.getDay();
    const dayNames = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const todayHours = location.hours[dayNames[day]];

    if (!todayHours || todayHours.toLowerCase() === 'closed') {
        return false;
    }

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

// 格式化营业时间
function formatFullHours(hours) {
    const dayLabels = {
        mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday',
        fri: 'Friday', sat: 'Saturday', sun: 'Sunday'
    };
    return Object.entries(dayLabels).map(([key, label]) => {
        return `<div class="flex justify-between items-center py-1.5 text-xs">
            <span class="text-gray-600 font-medium">${label}</span>
            <span class="text-gray-800">${hours[key]}</span>
        </div>`;
    }).join('');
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
        setTimeout(() => {
            renderLocationList();
            updateMapMarkers();
            updateSelectedLocationBanner();
        }, 100);
    } else {
        recommendedLocation = null;
        if (!selectedLocation && sorted.length > 0) {
            selectedLocation = sorted[0];
            setTimeout(() => {
                renderLocationList();
                updateMapMarkers();
                updateSelectedLocationBanner();
            }, 100);
        }
    }
}

function detectRecommendedLocation() {
    setAnchor(anchor.lat, anchor.lng, false);
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
        pos => setAnchor(pos.coords.latitude, pos.coords.longitude, true),
        () => setAnchor(37.35, -122.0, false)
    );
}

// 渲染校区列表
function renderLocationList(shouldAutoScroll = false) {
    const container = document.getElementById('locationsList');
    if (!container) return;
    container.innerHTML = '';
    const sorted = sortedLocations();
    if (sorted.length === 0) {
        container.innerHTML = '<div class="text-center text-gray-500 text-sm py-8">No locations available.</div>';
        return;
    }
    const isMobile = document.documentElement.classList.contains('is-mobile');

    sorted.forEach(loc => {
        const isSelected = selectedLocation?.id === loc.id;
        const isRecommended = recommendedLocation?.id === loc.id;
        const miles = kmToMi(loc.distKm).toFixed(1);
        const card = document.createElement('div');
        card.className = `mb-3 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-brand-500 bg-white shadow-lg' : 'border-transparent bg-white hover:border-brand-200 shadow-sm'}`;

        if (isMobile) {
            const isOpen = isVenueOpen(loc);
            const statusText = isOpen ? 'Open now' : 'Closed';
            const statusColor = isOpen ? 'text-green-600' : 'text-gray-400';
            const hoursId = `hours-${loc.id}`;

            card.innerHTML = `
                <div class="p-3">
                    <div class="flex items-center gap-3">
                        <img src="${loc.image}" alt="${loc.name}" onclick="event.stopPropagation(); openImagePreview('${loc.image}');" class="w-14 h-14 rounded-lg object-cover flex-shrink-0">
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center justify-between gap-2">
                                <div class="flex items-center gap-1.5 flex-wrap">
                                    <h3 class="text-base font-bold ${isSelected ? 'text-brand-700' : 'text-gray-800'}">${loc.name}</h3>
                                    ${isRecommended ? '<span class="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase">Rec</span>' : ''}
                                </div>
                                ${isUserAuthorized ? `<span class="text-xs font-semibold text-brand-600 shrink-0">${miles} mi</span>` : ''}
                            </div>
                            <p class="text-xs text-gray-500 mt-0.5 line-clamp-1">${loc.address}</p>
                            <p class="text-xs text-gray-500 mt-0.5">${loc.bookedFamilies} families have booked</p>
                        </div>
                        <i class="fas fa-chevron-${isSelected ? 'down text-brand-500' : 'right text-gray-300'} text-sm"></i>
                    </div>
                    ${isSelected ? `
                        <div class="mt-3 pt-3 border-t border-gray-100 space-y-2">
                            <div class="flex items-center gap-2 cursor-pointer hover:bg-gray-50 -mx-1 px-1 py-1 rounded transition" onclick="event.stopPropagation(); const hoursEl = document.getElementById('${hoursId}'); const linkEl = this.querySelector('.hours-toggle'); hoursEl.classList.toggle('hidden'); if (hoursEl.classList.contains('hidden')) { linkEl.textContent = 'View hours'; } else { linkEl.textContent = 'Hide hours'; }">
                                <i class="fas fa-clock ${statusColor} text-xs"></i>
                                <span class="text-xs font-medium ${statusColor}">${statusText}</span>
                                <span class="text-gray-400">·</span>
                                <span class="hours-toggle text-xs text-brand-600 hover:text-brand-700 underline decoration-dotted">View hours</span>
                            </div>
                            <div id="${hoursId}" class="hidden bg-gray-50 rounded-lg p-2.5 space-y-0.5">
                                ${formatFullHours(loc.hours)}
                            </div>
                            <div class="flex items-center gap-2">
                                <i class="fas fa-parking text-brand-500 text-xs"></i>
                                <p class="text-xs text-gray-600">Free parking available</p>
                            </div>
                            <div class="flex items-start gap-2">
                                <i class="fas fa-envelope text-gray-400 text-xs mt-0.5"></i>
                                <div class="flex-1">
                                    <p class="text-xs text-gray-600 select-all">${loc.email}</p>
                                </div>
                                <button onclick="event.stopPropagation(); navigator.clipboard.writeText('${loc.email}'); this.innerHTML='<i class=\\'fas fa-check text-green-500 text-xs\\'></i>'; setTimeout(() => this.innerHTML='<i class=\\'fas fa-copy text-gray-400 text-xs\\'></i>', 1500);" class="text-gray-400 hover:text-brand-600 transition shrink-0">
                                    <i class="fas fa-copy text-xs"></i>
                                </button>
                            </div>
                        </div>
                        <div class="space-y-2 mt-3">
                            ${mapDrawerSource === 'findCampus' ? `<button onclick="event.stopPropagation(); handleGoToCenterPage(${loc.id});" class="w-full py-2.5 bg-brand-100 hover:bg-brand-200 text-brand-700 rounded-lg font-semibold transition text-sm">Go to center page</button>` : ''}
                            <button onclick="event.stopPropagation(); handleScheduleEvaluation();" class="w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg font-semibold shadow-md transition text-sm">
                                Schedule an evaluation
                            </button>
                        </div>
                        <div class="mt-3 flex items-center justify-center">
                            <a href="tel:${loc.phone}" onclick="event.stopPropagation();" class="inline-flex items-center gap-1.5 text-brand-600 hover:text-brand-700 font-medium text-xs">
                                <i class="fas fa-phone text-xs"></i>
                                <span>${loc.phone}</span>
                            </a>
                        </div>
                    ` : ''}
                </div>
            `;
        } else {
            const isOpen = isVenueOpen(loc);
            const statusText = isOpen ? 'Open now' : 'Closed';
            const statusColor = isOpen ? 'text-green-600' : 'text-gray-400';

            card.innerHTML = `
                <div class="p-4">
                    <div class="flex justify-between items-start gap-2">
                        <div class="flex-1 min-w-0">
                            <div class="flex items-center gap-2 flex-wrap">
                                <h3 class="text-lg font-bold ${isSelected ? 'text-brand-700' : 'text-gray-800'}">${loc.name}</h3>
                                ${isRecommended ? '<span class="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Recommended</span>' : ''}
                            </div>
                            <p class="text-sm text-gray-600 mt-1"><i class="fas fa-map-marker-alt text-gray-400 mr-1"></i>${loc.address}</p>
                            <p class="text-xs text-gray-500 mt-1">${loc.bookedFamilies} families have booked</p>
                            <p class="text-xs mt-1"><span class="${statusColor} font-medium">${statusText}</span> <span class="text-gray-600">· ${getTodayHours(loc.hours)}</span></p>
                        </div>
                        ${isUserAuthorized ? `<div class="text-right shrink-0">
                            <div class="text-base font-bold text-brand-600">${miles} miles</div>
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
                            ${mapDrawerSource === 'findCampus' ? `<button onclick="event.stopPropagation(); handleGoToCenterPage(${loc.id});" class="w-full py-2.5 bg-brand-100 hover:bg-brand-200 text-brand-700 rounded-xl font-semibold transition text-sm">Go to center page</button>` : ''}
                            <button onclick="event.stopPropagation(); handleScheduleEvaluation();" class="w-full py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold shadow-md transition text-sm">Schedule an evaluation</button>
                        </div>
                    ` : ''}
                </div>
            `;
        }
        card.onclick = () => {
            selectedLocation = loc;
            sessionStorage.setItem('selectedLocation', JSON.stringify(loc));
            renderLocationList(true);
            updateMapMarkers();
            updateSelectedLocationBanner();
        };
        card.id = `location-card-${loc.id}`;
        container.appendChild(card);
    });

    if (shouldAutoScroll && selectedLocation) {
        const selectedCard = document.getElementById(`location-card-${selectedLocation.id}`);
        if (selectedCard) {
            setTimeout(() => {
                selectedCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
}

// 初始化地图
function initMap() {
    if (map) return;
    map = L.map('map').setView([37.4, -122.0], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);
    const grey = L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-grey.png', shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png', iconSize: [25,41], iconAnchor: [12,41], popupAnchor: [1,-34], shadowSize: [41,41] });
    const purple = L.icon({ iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png', shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png', iconSize: [25,41], iconAnchor: [12,41], popupAnchor: [1,-34], shadowSize: [41,41] });
    const bounds = [];
    const isMobile = document.documentElement.classList.contains('is-mobile');

    locations.forEach(loc => {
        const marker = L.marker([loc.lat, loc.lng], {icon: grey}).addTo(map);

        if (!isMobile) {
            marker.bindPopup(`
                <div class="pop-card">
                    <img src="${loc.image}" alt="${loc.name}">
                    <div class="pc-body">
                        <div class="pc-title">${loc.name}</div>
                        <div class="pc-addr">${loc.address}</div>
                        <div class="pc-meta" style="margin-top:8px;font-weight:600;color:#6750eb;">Phone: ${loc.phone}</div>
                        <div style="display:flex; flex-direction:column; gap:8px; margin-top:12px;">
                            ${mapDrawerSource === 'findCampus' ? `<button style="padding:10px 12px; background:#e9e3ff; color:#6750eb; border:none; border-radius:8px; font-size:12px; font-weight:600; cursor:pointer; transition:background 0.2s;" onclick="handleGoToCenterPage(${loc.id})">Go to center page</button>` : ''}
                            <button class="pc-btn" onclick="handleScheduleEvaluation()">Schedule an evaluation</button>
                        </div>
                    </div>
                </div>
            `, { maxWidth: 280, closeButton: false });
        }

        marker.on('click', () => {
            selectedLocation = loc;
            sessionStorage.setItem('selectedLocation', JSON.stringify(loc));
            renderLocationList(true);
            updateMapMarkers();
            updateSelectedLocationBanner();
        });
        markers[loc.id] = { marker, grey, purple };
        bounds.push([loc.lat, loc.lng]);
    });
    if (bounds.length) map.fitBounds(bounds, {padding: [30,30]});

    map.on('zoomstart dragstart', () => {
        map.closePopup();
    });

    updateMapMarkers();
}

// 更新地图标记
function updateMapMarkers() {
    if (!map) return;
    const isMobile = document.documentElement.classList.contains('is-mobile');
    Object.entries(markers).forEach(([id, m]) => {
        const isActive = selectedLocation?.id === parseInt(id);
        m.marker.setIcon(isActive ? m.purple : m.grey);
        m.marker.setZIndexOffset(isActive ? 1000 : 0);
        if (isActive) {
            if (isMobile) {
                map.panTo(m.marker.getLatLng(), { duration: 0.5 });
            } else {
                map.flyTo(m.marker.getLatLng(), 11, { duration: 0.5 });
                setTimeout(() => {
                    m.marker.openPopup();
                }, 550);
            }
        }
    });
}

// 初始化移动端地图滚动
function initMobileMapScroll() {
    if (!document.documentElement.classList.contains('is-mobile')) return;
    const scrollEl = document.getElementById('locationsList');
    const mapPanel = document.getElementById('mapMapPanel');
    if (!scrollEl || !mapPanel) return;
    const maxH = window.innerHeight * 0.45;
    const minH = Math.round(window.innerHeight * 0.22);
    mapPanel.style.height = maxH + 'px';
    mapPanel.style.flex = '0 0 ' + maxH + 'px';
    scrollEl.scrollTop = 0;
    if (mapScrollInited) return;
    mapScrollInited = true;
    let rafPending = false;
    scrollEl.addEventListener('scroll', () => {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
            rafPending = false;
            const newH = Math.max(minH, maxH - scrollEl.scrollTop);
            mapPanel.style.height = newH + 'px';
            mapPanel.style.flex = '0 0 ' + newH + 'px';
            if (map) map.invalidateSize();
        });
    }, { passive: true });
}

// 处理跳转校区介绍页面 - 所有都转到 Cupertino 例子页面
function handleGoToCenterPage(locId) {
    const target = selectedLocation || recommendedLocation || (locations.length > 0 ? locations[0] : null);
    if (!target) {
        alert('请先选择校区');
        return;
    }
    closeMapDrawer();
    window.location.href = `location-cupertino.html`;
}

// 处理跳转评估留资页面
function handleScheduleEvaluation() {
    const target = selectedLocation || recommendedLocation || (locations.length > 0 ? locations[0] : null);
    if (!target) {
        alert('请先选择校区');
        return;
    }

    if (mapDrawerSource === 'evaluation') {
        // 用于 web 页面的评估预约流程
        sessionStorage.setItem('selectedCampus', target.id);
        closeMapDrawer();
        window.location.href = '/book/index.html?type=evaluation';
    } else {
        // 原有的 book 页面流程
        const params = new URLSearchParams({ locId: target.id });
        params.set('lat', target.lat);
        params.set('lng', target.lng);
        closeMapDrawer();
        window.location.href = `evaluation.html?${params}`;
    }
}

// 图片预览
function openImagePreview(imageSrc) {
    const modal = document.getElementById('imagePreviewModal');
    if (!modal) return;
    const previewImg = modal.querySelector('img');
    previewImg.src = imageSrc;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeImagePreview() {
    const modal = document.getElementById('imagePreviewModal');
    if (!modal) return;
    modal.classList.remove('show');
    document.body.style.overflow = '';
}
