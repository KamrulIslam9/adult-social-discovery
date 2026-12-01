/* ==========================================================================
   VibeX 18+ Adult Social Community & Chat Discovery Platform
   Application Logic, Filtering, Modals & Adsterra Integration
   ========================================================================== */

/**
 * Global Configuration for Adsterra & Monetization
 * Replace 'YOUR_SMARTLINK_URL' with your real Adsterra Smartlink / Direct Link
 */
window.AdsterraConfig = {
    smartlinkUrl: "https://www.highcpmgate.com/direct_link_placeholder", // Replace with your Adsterra Direct Link
    enablePopunders: true,
    inFeedAdFrequency: 5 // Insert a native banner ad card every 5 profiles
};

/**
 * Handle Smartlink Click Navigation
 * @param {string} clickSource - Where the click originated from for tracking
 */
function handleSmartlinkClick(clickSource) {
    console.log(`[Adsterra Monetization] Smartlink triggered from: ${clickSource}`);
    
    if (window.AdsterraConfig.smartlinkUrl && window.AdsterraConfig.smartlinkUrl.startsWith("http")) {
        window.open(window.AdsterraConfig.smartlinkUrl, '_blank');
    } else {
        alert(`[Demo Mode] Smartlink clicked from ${clickSource}! Replace window.AdsterraConfig.smartlinkUrl in app.js with your Adsterra link.`);
    }
}

// Global Application State
const state = {
    category: 'all',
    searchQuery: '',
    sortBy: 'recommended',
    favorites: JSON.parse(localStorage.getItem('vibex_favorites') || '[]'),
    ageVerified: localStorage.getItem('vibex_age_verified') === 'true'
};

// Sample Mock 18+ Community Profiles & Live Rooms Data
const profilesData = [
    {
        id: "p1",
        name: "Sophia Rose",
        age: 23,
        location: "Miami, FL",
        status: "live",
        viewers: 1420,
        category: "live",
        tags: ["#Webcam", "#HDStream", "#VIP"],
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
        bio: "Hey guys! Streaming live right now. Come hang out in my private chat room for interactive fun and 1-on-1 calls!",
        isVip: true,
        isNew: false,
        isTrending: true
    },
    {
        id: "p2",
        name: "Elena & Marcus",
        age: 26,
        location: "Los Angeles, CA",
        status: "online",
        viewers: 940,
        category: "couples",
        tags: ["#Couples", "#Flirt", "#Vlog"],
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
        bio: "Fun, adventurous couple looking to connect with open-minded people. Online and ready to chat!",
        isVip: true,
        isNew: true,
        isTrending: true
    },
    {
        id: "p3",
        name: "Chloe Vibe",
        age: 21,
        location: "London, UK",
        status: "online",
        viewers: 630,
        category: "new",
        tags: ["#NewMember", "#CasualChat", "#Cosplay"],
        avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500&auto=format&fit=crop&q=80",
        bio: "Just joined VibeX! Love late-night conversations, gaming, and sharing exclusive photos.",
        isVip: false,
        isNew: true,
        isTrending: false
    },
    {
        id: "p4",
        name: "Amber Luxe",
        age: 25,
        location: "Las Vegas, NV",
        status: "live",
        viewers: 2890,
        category: "live",
        tags: ["#LiveShow", "#PrivateVIP", "#Dancing"],
        avatar: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&auto=format&fit=crop&q=80",
        bio: "Vegas model live on cam! Join my room or message me directly for instant private video chat.",
        isVip: true,
        isNew: false,
        isTrending: true
    },
    {
        id: "p5",
        name: "Isabella K.",
        age: 24,
        location: "Toronto, Canada",
        status: "online",
        viewers: 410,
        category: "trending",
        tags: ["#Verified", "#Single", "#DirectMessage"],
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80",
        bio: "Passionate, talkative, and always online. Send a request to start a private conversation!",
        isVip: false,
        isNew: false,
        isTrending: true
    },
    {
        id: "p6",
        name: "Jessica & Tom",
        age: 27,
        location: "Austin, TX",
        status: "online",
        viewers: 780,
        category: "couples",
        tags: ["#Couples", "#Party", "#CamPair"],
        avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&auto=format&fit=crop&q=80",
        bio: "Chill Texas couple exploring the adult community. Drop in and say hi!",
        isVip: true,
        isNew: false,
        isTrending: false
    },
    {
        id: "p7",
        name: "Natasha Wild",
        age: 22,
        location: "Sydney, Australia",
        status: "live",
        viewers: 1850,
        category: "live",
        tags: ["#Aussie", "#LiveRoom", "#VIPOnly"],
        avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
        bio: "Live stream active now! Unlock VIP status for exclusive access to my room.",
        isVip: true,
        isNew: true,
        isTrending: true
    },
    {
        id: "p8",
        name: "Maya Sun",
        age: 20,
        location: "San Diego, CA",
        status: "online",
        viewers: 320,
        category: "new",
        tags: ["#BeachVibes", "#Student", "#ChatNow"],
        avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=80",
        bio: "California girl looking for fun chats and new online connections.",
        isVip: false,
        isNew: true,
        isTrending: false
    },
    {
        id: "p9",
        name: "Vampy Kate",
        age: 25,
        location: "Berlin, Germany",
        status: "online",
        viewers: 1120,
        category: "vip",
        tags: ["#Goth", "#VIPVerified", "#NightOwl"],
        avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&auto=format&fit=crop&q=80",
        bio: "Alternative night owl from Berlin. Chat with me about music, art, and more.",
        isVip: true,
        isNew: false,
        isTrending: true
    },
    {
        id: "p10",
        name: "Camilla & Alex",
        age: 28,
        location: "Miami, FL",
        status: "live",
        viewers: 3100,
        category: "couples",
        tags: ["#CouplesLive", "#HotChat", "#MiamiVibes"],
        avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=500&auto=format&fit=crop&q=80",
        bio: "Miami duo broadcasting live! Click below to join our interactive session.",
        isVip: true,
        isNew: false,
        isTrending: true
    }
];

// Sample Native Ads Data for In-Feed Adsterra Placements
const nativeAdTemplates = [
    {
        title: "🔥 Instant 1-on-1 Video Chat",
        description: "Over 5,000 verified models are online now. Start live video match instantly without registration delay!",
        cta: "Start Video Chat Now &rarr;",
        img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&auto=format&fit=crop&q=80"
    },
    {
        title: "💋 Secret Adult Dating Network",
        description: "Meet discreet adult singles in your area tonight. Free browsing and instant messaging available.",
        cta: "Meet Local Singles &rarr;",
        img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&auto=format&fit=crop&q=80"
    }
];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
    initAgeGate();
    initFilterTabs();
    initSearch();
    initSorting();
    updateFavBadgeCount();
    renderFeed();
});

/* --- Age Gate Verification Handler --- */
function initAgeGate() {
    const ageModal = document.getElementById('age-gate-modal');
    const btnAccept = document.getElementById('btn-accept-age');
    const btnDecline = document.getElementById('btn-decline-age');

    if (!state.ageVerified) {
        ageModal.classList.add('active');
    } else {
        ageModal.classList.remove('active');
    }

    btnAccept.addEventListener('click', () => {
        state.ageVerified = true;
        localStorage.setItem('vibex_age_verified', 'true');
        ageModal.classList.remove('active');
        // Trigger Smartlink or popunder on initial age gate consent if enabled
        console.log("[Age Gate] User verified 18+");
    });

    btnDecline.addEventListener('click', () => {
        alert("Access denied. You must be 18 or older to view this website.");
        window.location.href = "https://www.google.com";
    });
}

/* --- Filter Tabs Handler --- */
function initFilterTabs() {
    const tabsContainer = document.getElementById('filter-tabs');
    const tabButtons = tabsContainer.querySelectorAll('.tab-btn');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.category = btn.getAttribute('data-category');
            renderFeed();
        });
    });
}

function filterByCategory(cat) {
    state.category = cat;
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(b => {
        if (b.getAttribute('data-category') === cat) {
            b.classList.add('active');
        } else {
            b.classList.remove('active');
        }
    });
    renderFeed();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* --- Search Engine Handler --- */
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchClear = document.getElementById('search-clear');

    searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.trim().toLowerCase();
        if (state.searchQuery.length > 0) {
            searchClear.classList.remove('hidden');
        } else {
            searchClear.classList.add('hidden');
        }
        renderFeed();
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        state.searchQuery = '';
        searchClear.classList.add('hidden');
        renderFeed();
    });
}

/* --- Sorting Handler --- */
function initSorting() {
    const sortSelect = document.getElementById('sort-select');
    sortSelect.addEventListener('change', (e) => {
        state.sortBy = e.target.value;
        renderFeed();
    });
}

/* --- Render Feed Cards & Adsterra Native Slots --- */
function renderFeed() {
    const cardGrid = document.getElementById('card-grid');
    const noResults = document.getElementById('no-results');
    const feedTitle = document.getElementById('feed-title');

    cardGrid.innerHTML = '';

    // Filter logic
    let filtered = profilesData.filter(item => {
        // Category filter
        if (state.category === 'online' && item.status !== 'online' && item.status !== 'live') return false;
        if (state.category === 'live' && item.status !== 'live') return false;
        if (state.category === 'trending' && !item.isTrending) return false;
        if (state.category === 'new' && !item.isNew) return false;
        if (state.category === 'couples' && item.category !== 'couples') return false;
        if (state.category === 'vip' && !item.isVip) return false;
        if (state.category === 'favorites' && !state.favorites.includes(item.id)) return false;

        // Search filter
        if (state.searchQuery) {
            const query = state.searchQuery;
            const matchName = item.name.toLowerCase().includes(query);
            const matchLoc = item.location.toLowerCase().includes(query);
            const matchTags = item.tags.some(t => t.toLowerCase().includes(query));
            if (!matchName && !matchLoc && !matchTags) return false;
        }

        return true;
    });

    // Sorting logic
    if (state.sortBy === 'popular') {
        filtered.sort((a, b) => b.viewers - a.viewers);
    } else if (state.sortBy === 'newest') {
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (state.sortBy === 'age') {
        filtered.sort((a, b) => a.age - b.age);
    }

    // Set feed section header title
    feedTitle.textContent = getCategoryTitle(state.category);

    if (filtered.length === 0) {
        noResults.classList.remove('hidden');
        return;
    } else {
        noResults.classList.add('hidden');
    }

    // Loop through profiles and inject Adsterra Native Ad Cards periodically
    let adIndex = 0;
    filtered.forEach((item, index) => {
        const isFav = state.favorites.includes(item.id);
        const cardEl = document.createElement('div');
        cardEl.className = 'card';
        cardEl.innerHTML = `
            <div class="card-media" onclick="openProfileModal('${item.id}')">
                <img src="${item.avatar}" alt="${item.name}" loading="lazy">
                <div class="card-media-top">
                    <span class="badge-status ${item.status}">
                        ${item.status === 'live' ? '🔴 LIVE' : '🟢 ONLINE'}
                    </span>
                    <button class="btn-fav ${isFav ? 'active' : ''}" onclick="toggleFavorite(event, '${item.id}')" title="Save Favorite">
                        <svg width="16" height="16" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-0-6.364-4.5 4.5 0 00-6.364 0L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                    </button>
                </div>
                <div class="card-media-bottom">
                    <span class="badge-viewers">👁️ ${item.viewers.toLocaleString()} watching</span>
                </div>
            </div>
            <div class="card-body">
                <div>
                    <div class="card-title-row">
                        <h3 class="card-title">${item.name}</h3>
                        ${item.isVip ? '<span title="VIP Verified">👑</span>' : ''}
                    </div>
                    <div class="card-age-loc">${item.age} yrs • ${item.location}</div>
                    <div class="card-tags">
                        ${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                    </div>
                </div>
                <div class="card-cta">
                    <button class="btn ${item.status === 'live' ? 'btn-primary' : 'btn-secondary'}" onclick="handleSmartlinkClick('CardCTA_${item.id}')">
                        ${item.status === 'live' ? '🎥 Join Stream' : '💬 Chat Now'}
                    </button>
                </div>
            </div>
        `;
        cardGrid.appendChild(cardEl);

        // =================================================================
        // ADSTERRA IN-FEED NATIVE BANNER INTEGRATION SLOT
        // =================================================================
        if ((index + 1) % window.AdsterraConfig.inFeedAdFrequency === 0) {
            const adData = nativeAdTemplates[adIndex % nativeAdTemplates.length];
            adIndex++;
            const adCard = document.createElement('div');
            adCard.className = 'ad-infeed-card';
            adCard.onclick = () => handleSmartlinkClick('InFeedNativeAd');
            adCard.innerHTML = `
                <!-- PASTE ADSTERRA NATIVE BANNER SCRIPT HERE OR USE SMARTLINK CARD -->
                <div class="ad-infeed-header">
                    <span class="ad-infeed-tag">SPONSORED PARTNER</span>
                    <span style="font-size: 11px; color: var(--text-muted);">ADSTERRA NATIVE SLOT</span>
                </div>
                <div class="ad-infeed-content">
                    <img src="${adData.img}" class="ad-infeed-thumb" alt="Sponsored Ad">
                    <div class="ad-infeed-text">
                        <h4>${adData.title}</h4>
                        <p>${adData.description}</p>
                        <button class="btn btn-primary btn-sm">${adData.cta}</button>
                    </div>
                </div>
            `;
            cardGrid.appendChild(adCard);
        }
    });
}

function getCategoryTitle(cat) {
    switch (cat) {
        case 'trending': return '🔥 Trending Adult Profiles';
        case 'online': return '🟢 Online Now — Ready to Chat';
        case 'live': return '🔴 Live Stream Rooms';
        case 'new': return '✨ New Members & Creators';
        case 'couples': return '👩‍❤️‍👨 Couples & Pairs';
        case 'vip': return '👑 VIP Verified Members';
        case 'favorites': return '⭐ Saved Favorite Profiles';
        default: return 'Featured Discovery Feed';
    }
}

/* --- Favorites Toggle & Persistence --- */
function toggleFavorite(event, profileId) {
    event.stopPropagation();
    const idx = state.favorites.indexOf(profileId);
    if (idx > -1) {
        state.favorites.splice(idx, 1);
    } else {
        state.favorites.push(profileId);
    }
    localStorage.setItem('vibex_favorites', JSON.stringify(state.favorites));
    updateFavBadgeCount();
    renderFeed();
}

function updateFavBadgeCount() {
    const badge = document.getElementById('fav-count');
    if (badge) {
        badge.textContent = state.favorites.length;
    }
}

function showFavorites(e) {
    if (e) e.preventDefault();
    state.category = 'favorites';
    renderFeed();
}

function navToHome(e) {
    if (e) e.preventDefault();
    state.category = 'all';
    state.searchQuery = '';
    renderFeed();
}

/* --- Profile Quick Preview Modal Handler --- */
function openProfileModal(id) {
    const profile = profilesData.find(p => p.id === id);
    if (!profile) return;

    const modal = document.getElementById('profile-modal');
    const container = document.getElementById('profile-modal-content');

    container.innerHTML = `
        <img src="${profile.avatar}" class="preview-header-img" alt="${profile.name}">
        <div class="preview-body">
            <div class="preview-title-row">
                <h3 class="preview-name">${profile.name} ${profile.isVip ? '👑' : ''}</h3>
                <span class="badge-status ${profile.status}">${profile.status === 'live' ? '🔴 LIVE' : '🟢 ONLINE'}</span>
            </div>
            <div class="preview-meta">${profile.age} years old • ${profile.location}</div>
            <p class="preview-bio">${profile.bio}</p>
            <div class="card-tags" style="margin-bottom:20px;">
                ${profile.tags.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>
            <div style="display:flex; gap:10px;">
                <button class="btn btn-primary btn-block" onclick="handleSmartlinkClick('ModalDirectChat_${profile.id}')">
                    💬 Start 1-on-1 Chat
                </button>
                <button class="btn btn-secondary" onclick="closeProfileModal()">Close</button>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('active');
}

function closeProfileModal() {
    const modal = document.getElementById('profile-modal');
    modal.classList.remove('active');
    modal.classList.add('hidden');
}

/* --- Legal / Guidelines Modal Handler --- */
function openLegalModal(type) {
    const modal = document.getElementById('legal-modal');
    const title = document.getElementById('legal-modal-title');
    const body = document.getElementById('legal-modal-body');

    if (type === 'terms') {
        title.textContent = "Terms of Service";
        body.innerHTML = "<p>By accessing VibeX, you affirm that you are at least 18 years of age (or legal adult age in your jurisdiction). All content presented is intended for adult entertainment only. Unauthorized scraping, underage access, or harassment is strictly prohibited.</p>";
    } else if (type === 'privacy') {
        title.textContent = "Privacy Policy";
        body.innerHTML = "<p>Your privacy is important to us. We do not sell personal data to third parties. Cookie preferences and age verification tokens are stored locally in your browser for session management.</p>";
    } else if (type === 'guidelines') {
        title.textContent = "18+ Guidelines & 18 U.S.C. 2257 Compliance";
        body.innerHTML = "<p>All models, performers, and content creators depicted on VibeX were at least 18 years of age at the time of creation. Records required by 18 U.S.C. 2257 are maintained by respective content partners and operators.</p>";
    } else if (type === 'report') {
        title.textContent = "Report Abuse & Safety";
        body.innerHTML = "<p>If you encounter inappropriate behavior or suspect underage participation, please notify safety@vibex-adult.com immediately for swift account review and moderation.</p>";
    }

    modal.classList.remove('hidden');
    modal.classList.add('active');
}

function closeLegalModal() {
    const modal = document.getElementById('legal-modal');
    modal.classList.remove('active');
    modal.classList.add('hidden');
}

/* --- Close Sticky Bottom Ad Banner --- */
function closeBottomAd() {
    const banner = document.getElementById('adsterra-bottom-banner-container');
    if (banner) {
        banner.style.display = 'none';
        document.body.style.paddingBottom = 'calc(var(--mobile-nav-height) + 10px)';
    }
}

function resetFilters() {
    state.category = 'all';
    state.searchQuery = '';
    state.sortBy = 'recommended';
    document.getElementById('search-input').value = '';
    renderFeed();
}
