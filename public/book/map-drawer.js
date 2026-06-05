// ===== 地图抽屉组件 =====
// 地图抽屉状态和数据
let selectedLocation = null;
let recommendedLocation = null;
let pinnedLocationId = null; // 已确认选中（localStorage）的校区，本次抽屉会话内置顶
let anchor = { lat: 37.35, lng: -122.0 };
let isUserAuthorized = false;
let map = null, markers = {};
let mapScrollInited = false;
let mapDrawerSource = null; // 'findCampus' 或 'evaluation'

// 校区数据
const locations = [
    {
        id: 1, name: 'Campbell', region: 'South Bay', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'campbell@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 142, lat: 37.287, lng: -121.951,
        image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 2, name: 'Cupertino', region: 'South Bay', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'cupertino@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 156, lat: 37.323, lng: -122.032,
        image: 'https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 3, name: 'Fremont', region: 'East Bay', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'fremont@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 189, lat: 37.548, lng: -121.988,
        image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 4, name: 'Millbrae', region: 'Peninsula', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'millbrae@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 134, lat: 37.599, lng: -122.386,
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 5, name: 'Milpitas', region: 'South Bay', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'milpitas@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 167, lat: 37.432, lng: -121.899,
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 6, name: 'Redwood City', region: 'Peninsula', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'redwoodcity@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 145, lat: 37.486, lng: -122.216,
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 7, name: 'Sunnyvale', region: 'South Bay', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'sunnyvale@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 203, lat: 37.368, lng: -122.036,
        image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=400&q=70'
    },
    {
        id: 8, name: 'Union City', region: 'East Bay', address: '1072 S De Anza Blvd A103, San Jose, CA 95129',
        phone: '345323445', email: 'unioncity@thinkzone.com',
        hours: { mon: '3:00 PM - 8:00 PM', tue: '3:00 PM - 8:00 PM', wed: '3:00 PM - 8:00 PM', thu: '3:00 PM - 8:00 PM', fri: '3:00 PM - 8:00 PM', sat: '10:00 AM - 4:00 PM', sun: 'Closed' },
        bookedFamilies: 156, lat: 37.591, lng: -122.017,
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
            <div class="hidden md:flex px-6 py-4 border-b justify-between items-center shrink-0">
                <div class="text-xl font-bold text-gray-800" id="drawerTitle">
                    Find a Think Zone Center near you
                </div>
                <button onclick="closeMapDrawer()" class="text-gray-400 hover:text-gray-600 transition">
                    <i class="fas fa-times text-2xl"></i>
                </button>
            </div>
            <!-- 移动端导航栏 -->
            <div class="flex md:hidden px-4 py-4 border-b items-center gap-3 shrink-0">
                <button onclick="closeMapDrawer()" class="text-gray-600 hover:text-gray-800 transition">
                    <i class="fas fa-chevron-left text-xl"></i>
                </button>
                <span class="text-sm font-bold text-gray-800 tracking-wide flex-1 text-center" id="drawerMobileTitle">Find a Think Zone Center near you</span>
                <div class="w-6"></div>
            </div>
            <div id="mapInnerFlex" class="flex-1 flex flex-col md:flex-row overflow-hidden">
                <div id="mapListPanel" class="w-full md:w-[420px] border-r flex flex-col bg-gray-50 overflow-hidden">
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

// 打开地图抽屉
function openMapDrawer(source = 'findCampus') {
    mapDrawerSource = source;
    selectedLocation = null;
    pinnedLocationId = null;

    // 恢复 localStorage 中已确认选中的校区，置顶并高亮
    try {
        const saved = JSON.parse(localStorage.getItem('selectedCampus') || 'null');
        if (saved && saved.id !== null && saved.id !== undefined) {
            const match = locations.find(l => l.id === parseInt(saved.id));
            if (match) {
                selectedLocation = match;
                pinnedLocationId = match.id;
            }
        }
    } catch (e) {}

    // 更新标题文案
    const titleText = mapDrawerSource === 'evaluation'
        ? 'Choose a Think Zone Center for your evaluation'
        : 'Find a Think Zone Center near you';
    const titleEl = document.getElementById('drawerTitle');
    const mobileTitle = document.getElementById('drawerMobileTitle');
    if (titleEl) titleEl.textContent = titleText;
    if (mobileTitle) mobileTitle.textContent = titleText;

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

    // 确保有默认选择
    setTimeout(() => {
        if (!selectedLocation && locations.length > 0) {
            const sorted = sortedLocations();
            selectedLocation = sorted[0];
            renderLocationList();
            updateMapMarkers();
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
        // 已确认选中（localStorage 恢复）的校区优先于 geolocation 推荐
        if (!selectedLocation) {
            selectedLocation = recommendedLocation;
        }
        setTimeout(() => {
            renderLocationList();
            updateMapMarkers();
        }, 100);
    } else {
        recommendedLocation = null;
        if (!selectedLocation && sorted.length > 0) {
            selectedLocation = sorted[0];
            setTimeout(() => {
                renderLocationList();
                updateMapMarkers();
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
    let sorted = sortedLocations();

    // 已确认选中的校区置顶（仅在抽屉本次会话中生效，不改变排序逻辑本身）
    if (pinnedLocationId !== null) {
        const idx = sorted.findIndex(l => l.id === pinnedLocationId);
        if (idx > 0) {
            const [pinned] = sorted.splice(idx, 1);
            sorted = [pinned, ...sorted];
        }
    }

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
        card.className = `mb-3 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-brand bg-white shadow-lg' : 'border-transparent bg-white hover:border-brand-soft shadow-sm'}`;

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
                                    <h3 class="text-base font-bold ${isSelected ? 'text-brand' : 'text-gray-800'}">${loc.name}</h3>
                                    <span class="text-[10px] px-2 py-0.5 rounded-full font-medium text-gray-600 bg-gray-100">${loc.region}</span>
                                    ${isRecommended ? '<span class="bg-amber-100 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase">Rec</span>' : ''}
                                </div>
                                ${isUserAuthorized ? `<span class="text-xs font-semibold text-brand shrink-0">${miles} mi</span>` : ''}
                            </div>
                            <p class="text-xs text-gray-500 mt-0.5 line-clamp-1">${loc.address}</p>
                            <p class="text-xs text-gray-500 mt-0.5">${loc.bookedFamilies} families have booked</p>
                        </div>
                        <i class="fas fa-chevron-${isSelected ? 'down text-brand' : 'right text-gray-300'} text-sm"></i>
                    </div>
                    ${isSelected ? `
                        <div class="mt-3 pt-3 border-t border-gray-100 space-y-2">
                            <div class="flex items-center gap-2 cursor-pointer hover:bg-gray-50 -mx-1 px-1 py-1 rounded transition" onclick="event.stopPropagation(); const hoursEl = document.getElementById('${hoursId}'); const linkEl = this.querySelector('.hours-toggle'); hoursEl.classList.toggle('hidden'); if (hoursEl.classList.contains('hidden')) { linkEl.textContent = 'View hours'; } else { linkEl.textContent = 'Hide hours'; }">
                                <i class="fas fa-clock ${statusColor} text-xs"></i>
                                <span class="text-xs font-medium ${statusColor}">${statusText}</span>
                                <span class="text-gray-400">·</span>
                                <span class="hours-toggle text-xs text-brand hover:text-brand underline decoration-dotted">View hours</span>
                            </div>
                            <div id="${hoursId}" class="hidden bg-gray-50 rounded-lg p-2.5 space-y-0.5">
                                ${formatFullHours(loc.hours)}
                            </div>
                            <div class="flex items-center gap-2">
                                <i class="fas fa-parking text-brand text-xs"></i>
                                <p class="text-xs text-gray-600">Free parking available</p>
                            </div>
                            <div class="flex items-start gap-2">
                                <i class="fas fa-envelope text-gray-400 text-xs mt-0.5"></i>
                                <div class="flex-1">
                                    <p class="text-xs text-gray-600 select-all">${loc.email}</p>
                                </div>
                                <button onclick="event.stopPropagation(); navigator.clipboard.writeText('${loc.email}'); this.innerHTML='<i class=\\'fas fa-check text-green-500 text-xs\\'></i>'; setTimeout(() => this.innerHTML='<i class=\\'fas fa-copy text-gray-400 text-xs\\'></i>', 1500);" class="text-gray-400 hover:text-brand transition shrink-0">
                                    <i class="fas fa-copy text-xs"></i>
                                </button>
                            </div>
                        </div>
                        <div class="space-y-2 mt-3">
                            ${mapDrawerSource === 'evaluation' ? `<button onclick="event.stopPropagation(); handleScheduleEvaluation();" class="w-full py-2.5 bg-brand hover:opacity-90 text-white rounded-lg font-semibold shadow-md transition text-sm">
                                Schedule an evaluation
                            </button>` : `<button onclick="event.stopPropagation(); handleGoToCenterPage(${loc.id});" class="w-full py-2.5 bg-brand-pale hover:bg-brand-soft text-brand rounded-lg font-semibold transition text-sm">Go to center page</button>`}
                        </div>
                        <div class="mt-3 flex items-center justify-center">
                            <a href="tel:${loc.phone}" onclick="event.stopPropagation();" class="inline-flex items-center gap-1.5 text-brand hover:text-brand font-medium text-xs">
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

            card.className = `mb-3 rounded-xl cursor-pointer transition-all overflow-hidden ${isSelected ? 'bg-brand-pale/30 ring-2 ring-brand' : 'bg-white border border-gray-200 hover:border-brand-soft hover:shadow-sm'}`;

            card.innerHTML = `
                <div class="p-4">
                    <div class="flex justify-between items-start gap-3 mb-2">
                        <div class="flex items-center gap-2 flex-wrap">
                            <h3 class="text-base font-bold ${isSelected ? 'text-brand' : 'text-gray-900'}">${loc.name}</h3>
                            ${isRecommended ? '<span class="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Recommended</span>' : ''}
                        </div>
                        ${isUserAuthorized ? `<span class="text-xs font-semibold text-gray-500 shrink-0">${miles} miles</span>` : ''}
                    </div>
                    <div class="space-y-1.5 text-xs text-gray-600">
                        <p class="flex items-start gap-2">
                            <i class="fas fa-map-marker-alt text-gray-400 mt-0.5 w-3 text-center"></i>
                            <span>${loc.address}</span>
                        </p>
                        <p class="flex items-center gap-2">
                            <i class="fas fa-phone text-gray-400 w-3 text-center"></i>
                            <span>${loc.phone}</span>
                        </p>
                        <p class="flex items-center gap-2">
                            <i class="fas fa-envelope text-gray-400 w-3 text-center"></i>
                            <span class="truncate">${loc.email}</span>
                        </p>
                        <p class="flex items-center gap-2 pt-0.5">
                            <span class="${statusColor} font-semibold">${statusText}</span>
                            <span class="text-gray-300">·</span>
                            <span class="text-gray-500">Mon-Fri ${getTodayHours(loc.hours)}</span>
                        </p>
                    </div>
                    <div class="mt-3 grid grid-cols-2 gap-2">
                        ${mapDrawerSource === 'evaluation' ? `<button onclick="event.stopPropagation(); handleScheduleEvaluation();" class="col-span-2 py-2 bg-brand hover:opacity-90 text-white rounded-lg font-semibold shadow-sm transition text-sm">
                            Schedule an evaluation
                        </button>` : `<button onclick="event.stopPropagation(); useCampus(${loc.id});" class="py-2 bg-brand hover:opacity-90 text-white rounded-lg font-semibold shadow-sm transition text-sm">
                            Use Location
                        </button>
                        <button onclick="event.stopPropagation(); handleGoToCenterPage(${loc.id});" class="py-2 bg-white border border-brand text-brand hover:bg-brand-pale rounded-lg font-semibold transition text-sm">
                            Go to Center Page
                        </button>`}
                    </div>
                </div>
            `;
        }
        card.onclick = () => {
            selectedLocation = loc;
            sessionStorage.setItem('selectedLocation', JSON.stringify(loc));
            renderLocationList(true);
            updateMapMarkers();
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
            const isEvaluation = mapDrawerSource === 'evaluation';
            marker.bindPopup(`
                <div style="width:240px;font-family:inherit;">
                    <img src="${loc.image}" alt="${loc.name}" style="width:100%;height:120px;object-fit:cover;border-radius:8px 8px 0 0;display:block;">
                    <div style="padding:12px;">
                        <div style="font-size:15px;font-weight:700;color:#222;margin-bottom:4px;">${loc.name}</div>
                        <div style="font-size:12px;color:#666;margin-bottom:8px;display:flex;align-items:flex-start;gap:6px;">
                            <i class="fas fa-map-marker-alt" style="color:#999;margin-top:2px;"></i>
                            <span>${loc.address}</span>
                        </div>
                        <a href="tel:${loc.phone}" style="display:flex;align-items:center;gap:6px;font-size:12px;color:#E02628;font-weight:600;text-decoration:none;margin-bottom:10px;">
                            <i class="fas fa-phone" style="font-size:11px;"></i>
                            <span>${loc.phone}</span>
                        </a>
                        <div style="display:grid;grid-template-columns:${isEvaluation ? '1fr' : '1fr 1fr'};gap:6px;">
                            ${isEvaluation ? `
                                <button onclick="handleScheduleEvaluation()" style="padding:8px 10px;background:#E02628;color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;transition:opacity 0.2s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
                                    Schedule an evaluation
                                </button>
                            ` : `
                                <button onclick="useCampus(${loc.id})" style="padding:8px 10px;background:#E02628;color:#fff;border:none;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;transition:opacity 0.2s;" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">
                                    Use Location
                                </button>
                                <button onclick="handleGoToCenterPage(${loc.id})" style="padding:8px 10px;background:#fff;color:#E02628;border:1px solid #E02628;border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;transition:background 0.2s;" onmouseover="this.style.background='#fee2e2'" onmouseout="this.style.background='#fff'">
                                    Go to Center Page
                                </button>
                            `}
                        </div>
                    </div>
                </div>
            `, { maxWidth: 260, closeButton: false, className: 'campus-map-popup' });
        }

        marker.on('click', () => {
            selectedLocation = loc;
            sessionStorage.setItem('selectedLocation', JSON.stringify(loc));
            renderLocationList(true);
            updateMapMarkers();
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

// 处理跳转校区介绍页面
function handleGoToCenterPage(locId) {
    const target = locations.find(l => l.id === locId) || selectedLocation || recommendedLocation || (locations.length > 0 ? locations[0] : null);
    if (!target) {
        alert('请先选择校区');
        return;
    }
    closeMapDrawer();
    window.location.href = `https://www.jointhinkzone.com/${target.name}`;
}

// 选择校区 - 关闭弹窗并更新Find a Campus按钮文案
function useCampus(locId) {
    const target = locations.find(l => l.id === locId);
    if (!target) return;

    // 保存完整校区信息到 localStorage（包含 lat/lng 以备 goToEvaluationPage 使用）
    const campusData = {
        id: target.id,
        name: target.name,
        region: target.region,
        address: target.address,
        phone: target.phone,
        email: target.email,
        slug: target.name.toLowerCase().replace(/\s+/g, '-'),
        lat: target.lat,
        lng: target.lng,
    };
    localStorage.setItem('selectedCampus', JSON.stringify(campusData));

    // 应用校区信息到整个页面
    applySelectedCampus(campusData);

    // 关闭弹窗
    closeMapDrawer();
}

// 清除选中的校区
function clearSelectedCampus() {
    localStorage.removeItem('selectedCampus');
    location.reload();
}

// 应用选中的校区到页面（更新按钮、显示banner、附加链接参数）
function applySelectedCampus(campus) {
    if (!campus) return;
    updateFindCampusButton(campus.name);
    updateFindCampusInfo(campus);
    updateScheduleLinks(campus);
    updateCTACallUs(campus);
    updateCTACallout(campus);
    // Notify other components (e.g. CampusTeam carousel) that the selected campus changed.
    document.dispatchEvent(new CustomEvent('campus:selected', { detail: campus }));
}

// 更新 CTA 选中校区联系信息块（姓名、地址、电话、邮箱）
function updateCTACallUs(campus) {
    const el = document.getElementById('ctaCallUs');
    if (!el) return;
    if (!campus) {
        el.classList.add('hidden');
        return;
    }
    el.classList.remove('hidden');
    el.querySelectorAll('[data-cta-campus-name]').forEach(n => { n.textContent = campus.name || ''; });
    el.querySelectorAll('[data-cta-campus-address]').forEach(n => { n.textContent = campus.address || ''; });
    el.querySelectorAll('[data-cta-campus-phone]').forEach(n => { n.textContent = campus.phone || ''; });
    el.querySelectorAll('[data-cta-campus-phone-link]').forEach(n => {
        if (campus.phone) n.href = `tel:${campus.phone}`;
    });
    el.querySelectorAll('[data-cta-campus-email]').forEach(n => { n.textContent = campus.email || ''; });
    el.querySelectorAll('[data-cta-campus-email-link]').forEach(n => {
        if (campus.email) n.href = `mailto:${campus.email}`;
    });
}

// 更新 CTA Callout 校区名称和电话（Find out where they really stand 部分）
function updateCTACallout(campus) {
    if (!campus) return;
    const campusNameEl = document.getElementById('ctaCalloutCampus');
    const phoneEl = document.getElementById('ctaCalloutPhone');
    if (campusNameEl) campusNameEl.textContent = campus.name || 'Cupertino';
    if (phoneEl) {
        phoneEl.textContent = campus.phone || '669-295-7579';
        phoneEl.href = `tel:${campus.phone}` || 'tel:6692957579';
    }
}

// 更新 Find a Campus 悬浮卡片信息
function updateFindCampusInfo(campus) {
    document.querySelectorAll('[data-find-campus-wrapper]').forEach(w => {
        w.dataset.active = 'true';
        // 显示卡片：移除 invisible 和 opacity-0，设置 visible 和 opacity-100
        const infoCard = w.querySelector('[data-find-campus-info]');
        if (infoCard) {
            infoCard.classList.remove('invisible', 'opacity-0', 'pointer-events-none');
            infoCard.classList.add('visible', 'opacity-100', 'pointer-events-auto');
        }
    });
    document.querySelectorAll('[data-info-name]').forEach(el => { el.textContent = campus.name; });
    document.querySelectorAll('[data-info-address]').forEach(el => { el.textContent = campus.address || ''; });
    document.querySelectorAll('[data-info-phone]').forEach(el => { el.textContent = campus.phone || ''; });
    document.querySelectorAll('[data-info-phone-link]').forEach(el => { el.href = `tel:${campus.phone}`; });
    document.querySelectorAll('[data-info-email]').forEach(el => { el.textContent = campus.email || ''; });
    document.querySelectorAll('[data-info-email-link]').forEach(el => { el.href = `mailto:${campus.email}`; });
    document.querySelectorAll('[data-info-link]').forEach(el => {
        el.href = `/campus/${campus.slug}`;
    });
    // Directions: 跳转到 Google Maps 路线规划
    document.querySelectorAll('[data-info-directions]').forEach(el => {
        const dest = campus.address || campus.name;
        el.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
    });
}

// 更新 Find a Campus 按钮文案
function updateFindCampusButton(campusName) {
    const buttons = document.querySelectorAll('[data-find-campus-btn]');
    buttons.forEach(btn => {
        const labelEl = btn.querySelector('[data-find-campus-label]');
        if (labelEl) {
            labelEl.textContent = campusName || 'Find Location';
        }
    });
    // 确保按钮的 title 属性也更新，便于用户了解当前选择
    buttons.forEach(btn => {
        btn.title = campusName ? `Selected: ${campusName}` : 'Find Location';
    });
}

// 修改所有 Schedule Evaluation 链接，附加 campus 参数
function updateScheduleLinks(campus) {
    if (!campus) return;
    const selectors = [
        'a[href="/book/index.html"]',
        'a[href^="/book/index.html?"]',
        'a[href="/book/"]',
        'a[href^="/book/?"]',
    ];
    document.querySelectorAll(selectors.join(',')).forEach(link => {
        try {
            const url = new URL(link.href, window.location.origin);
            url.searchParams.set('campus', campus.slug);
            if (campus.name) url.searchParams.set('campusName', campus.name);
            if (campus.address) url.searchParams.set('address', campus.address);
            if (campus.phone) url.searchParams.set('phone', campus.phone);
            link.href = url.toString();
        } catch (e) {}
    });
}

// 页面加载时恢复选中的校区
function restoreSelectedCampus() {
    try {
        const saved = JSON.parse(localStorage.getItem('selectedCampus') || 'null');
        if (saved && saved.name && saved.id !== null && saved.id !== undefined) {
            // 验证该校区确实存在于 locations 列表中
            const exists = locations.find(l => l.id === parseInt(saved.id));
            if (exists) {
                applySelectedCampus(saved);
            }
        }
    } catch (e) {}
}

// 点击 Schedule an Evaluation - 如果已选择校区则直接跳转，否则打开地图抽屉
function scheduleEvaluation() {
    // 检查 localStorage 中是否已保存校区
    try {
        const saved = JSON.parse(localStorage.getItem('selectedCampus') || 'null');
        if (saved && saved.id !== null && saved.id !== undefined) {
            const target = locations.find(l => l.id === parseInt(saved.id));
            if (target) {
                // 已有保存的校区，直接跳转到预约页面
                goToEvaluationPage(target);
                return;
            }
        }
    } catch (e) {}

    // 没有保存的校区，打开地图抽屉让用户选择
    openMapDrawer('evaluation');
}

// 跳转到预约页面（带校区 ID）
function goToEvaluationPage(campus) {
    const params = new URLSearchParams({ locId: campus.id });
    params.set('lat', campus.lat);
    params.set('lng', campus.lng);
    window.location.href = `/book/index.html?${params}`;
}

// 处理跳转评估留资页面 - 在地图抽屉中调用
function handleScheduleEvaluation() {
    const target = selectedLocation || recommendedLocation || (locations.length > 0 ? locations[0] : null);
    if (!target) {
        alert('请先选择校区');
        return;
    }

    // 保存校区到 localStorage
    const campusData = {
        id: target.id,
        name: target.name,
        region: target.region,
        address: target.address,
        phone: target.phone,
        email: target.email,
        slug: target.name.toLowerCase().replace(/\s+/g, '-'),
        lat: target.lat,
        lng: target.lng,
    };
    localStorage.setItem('selectedCampus', JSON.stringify(campusData));

    // 同步显示到 find location
    applySelectedCampus(campusData);

    // 跳转到预约页面
    goToEvaluationPage(target);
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
