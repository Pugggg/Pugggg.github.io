// Shared Navigation, Data, Placeholders & Modal for Eisenhower Yacht Club Demo

const EYC_CREST_SVG = `
  <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="2.4" stroke-dasharray="4 3"/>
    <circle cx="32" cy="32" r="17" stroke="currentColor" stroke-width="2"/>
    <path d="M32 18v24M24 25h16M21 37c2.4 5.5 7 8 11 8s8.6-2.5 11-8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32" cy="18" r="2.6" fill="currentColor"/>
  </svg>
`;

const EYC_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: './index.html' },
  { id: 'boats', label: 'Boats for Sale', href: './boats.html' },
  { id: 'slips', label: 'Slips & Dockominiums', href: './slips.html' },
  { id: 'service', label: 'Marine Service', href: './service.html' },
  { id: 'about', label: 'About', href: './about.html' },
  { id: 'contact', label: 'Contact', href: './contact.html' }
];

// ALL 24 REAL CURRENT LISTINGS FROM BOATTEXOMA.COM
window.EYC_BOATS = [
  {
    title: '2025 Regal 33 Express',
    year: 2025, price: 365000, length: 34.25, lengthLabel: "34'3\"",
    condition: 'used', type: 'cruiser', status: 'Available Now',
    location: 'Denison, TX',
    specs: 'Twin Volvo Penta V8-350 (350hp ea, 15 hrs), ~4 yrs warranty remaining, Joystick Docking, SeaDek, ceramic coating, custom cover, 1 head.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2025-regal-33-express-denison-texas-10274519/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/45/19/2025-regal-33-express-power-10274519-20260805083358275-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2015 Sea Ray 450 Sundancer',
    year: 2015, price: 349000, length: 45.4, lengthLabel: "45'5\"",
    condition: 'used', type: 'cruiser', status: 'Brokerage Yacht',
    location: 'Denison, TX',
    specs: 'Twin Cummins / Zeus pods (480hp), Radar, GPS, aft deck grill, glass-front cockpit fridge, new SeaDek. Showing by appointment.',
    contact: 'Yacht Broker (Blume Loe) — (903) 814-8848',
    url: 'https://www.boattexoma.com/boats-for-sale/2015-sea-ray-450-sundancer-denison-texas-9875894/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/58/94/2015-sea-ray-450-sundancer-power-9875894-20250717115323950-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2026 Paradigm 236 SL Surf',
    year: 2026, price: 249900, length: 23.5, lengthLabel: "23'6\"",
    condition: 'used', type: 'sport', status: 'Available Now',
    location: 'Denison, TX',
    specs: '430hp Volvo Penta (55 hrs), 15-person capacity, powered wakeboard/ski tower, GPS, trailer included.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2026-paradigm-236-sl-surf-denison-texas-10388576/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/85/76/2026-paradigm-236-sl-surf-power-10388576-20261105103642752-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2019 Cruisers Yachts 338 Bow Rider',
    year: 2019, price: 210000, length: 36, lengthLabel: "36'",
    condition: 'used', type: 'cruiser', status: 'One-Owner Freshwater',
    location: 'Denison, TX',
    specs: 'Twin Volvo 6.2L V-8s w/ Duo Props & Joystick (360 hrs), A/C cabin, VacuFlush head, power SureShade, JL Audio, SeaDek.',
    contact: 'Yacht Broker (Blume Loe) — (903) 814-8848',
    url: 'https://www.boattexoma.com/boats-for-sale/2019-cruisers-yachts-338-bow-rider-denison-texas-9556985/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/69/85/2019-cruisers-yachts-338-power-9556985-20250717100206773-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '1990 Carver 48 Californian',
    year: 1990, price: 199900, length: 48.4, lengthLabel: "48'5\"",
    condition: 'used', type: 'cruiser', status: 'Motor Yacht',
    location: 'Denison, TX',
    specs: "15'2\" beam, Twin Caterpillar 375hp Diesel inboards, 2 heads, twin sleeping areas, spacious dining & living salon.",
    contact: 'Yacht Broker (Blume Loe) — (903) 814-8848',
    url: 'https://www.boattexoma.com/boats-for-sale/1990-carver-48-californian-denison-texas-9011772/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/17/72/9011772_20230823115751574_1_LARGE.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2027 Sea Pro 245FLXR Sandbar',
    year: 2027, price: 165995, length: 23.75, lengthLabel: "23'9\"",
    condition: 'new', type: 'bay', status: 'New Model • Loaded',
    location: 'Denison, TX',
    specs: 'Suzuki DF350AMDX 350hp, Ice Blue/Black hull, Seakeeper Ride, dual Simrad NSX12, Audison DLX audio, SureShade, trailer included.',
    contact: 'Sea Pro Showroom (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2027-sea-pro-245flxr-sandbar-denison-texas-10374669/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/46/69/2027-sea-pro-245flxr-sandbar-power-10374669-20261023122726942-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2003 Silverton 410 Sport Bridge',
    year: 2003, price: 159000, length: 46.25, lengthLabel: "46'3\"",
    condition: 'used', type: 'cruiser', status: 'Available Now',
    location: 'Denison, TX',
    specs: "14'3\" beam, Twin Crusader 8.1L MPI 425hp V-drive inboards (254 hrs), 28,495 lb dry weight.",
    contact: 'Yacht Broker (Blume Loe) — (903) 814-8848',
    url: 'https://www.boattexoma.com/boats-for-sale/2003-silverton-410-sport-bridge-denison-texas-9918760/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/87/60/2003-silverton-410-sport-bridge-power-9918760-20250821121949471-2.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2027 Sea Pro 245FLX Sandbar',
    year: 2027, price: 139995, length: 23.75, lengthLabel: "23'9\"",
    condition: 'new', type: 'bay', status: 'New Model',
    location: 'Denison, TX',
    specs: "8'10\" beam, Suzuki DF300APXW 300hp outboard, 102 gal fuel capacity, 4,300 lb dry weight.",
    contact: 'Sea Pro Showroom (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2027-sea-pro-245flx-sandbar-denison-texas-10359858/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/98/58/2027-sea-pro-245flx-sandbar-power-10359858-20261007112217484-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2026 Sea Pro 250 Bay',
    year: 2026, price: 117900, length: 24.67, lengthLabel: "24'8\"",
    condition: 'new', type: 'bay', status: 'New Model',
    location: 'Denison, TX',
    specs: "8'9\" beam, Suzuki DF350AMDXSS 350hp outboard, 70 gal fuel capacity, 3,000 lb dry weight.",
    contact: 'Sea Pro Showroom (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2026-sea-pro-250-bay-denison-texas-10082338/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/23/38/2026-sea-pro-250-bay-power-10082338-20260213073254208-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2000 Carver 356 Motor Yacht',
    year: 2000, price: 104900, length: 42.58, lengthLabel: "42'7\"",
    condition: 'used', type: 'cruiser', status: 'Motor Yacht',
    location: 'Denison, TX',
    specs: "13'3\" beam, Twin MerCruiser Horizon 380hp inboards (500 hrs), 2 heads, 318 gal fuel, 23,500 lb.",
    contact: 'Yacht Broker (Blume Loe) — (903) 814-8848',
    url: 'https://www.boattexoma.com/boats-for-sale/2000-carver-356-motor-yacht-denison-texas-10181537/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/29/7/102907_0_070320091659_0.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2027 Sea Pro 230 Bay',
    year: 2027, price: 102995, length: 22.67, lengthLabel: "22'8\"",
    condition: 'new', type: 'bay', status: 'New Model',
    location: 'Denison, TX',
    specs: 'Brand-new 2027 Sea Pro 230 Bay available now at our FM 84 Denison showroom.',
    contact: 'Sea Pro Showroom (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2027-sea-pro-230-bay-denison-texas-10359843/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/98/43/2027-sea-pro-230-bay-power-10359843-20261007110624597-2.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '2010 Sea Ray Sundancer 350',
    year: 2010, price: 100000, length: 37.5, lengthLabel: "37'6\"",
    condition: 'used', type: 'cruiser', status: 'Express Cruiser',
    location: 'Denison, TX',
    specs: "12' beam, Twin MerCruiser 496 MAG 375hp stern drives (930 hrs), 1 head, 225 gal fuel.",
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2010-sea-ray-sundancer-350-denison-texas-10017962/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/79/62/2010-sea-ray-350-sundancer-power-10017962-20251119102030851-3.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2026 Sea Pro 225 FLXR Sandbar',
    year: 2026, price: 96495, length: 21.75, lengthLabel: "21'9\"",
    condition: 'new', type: 'bay', status: 'New Model',
    location: 'Denison, TX',
    specs: "8'6\" beam, Suzuki DF200APX 200hp outboard, 85 gal fuel capacity, 3,559 lb dry weight.",
    contact: 'Sea Pro Showroom (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2026-sea-pro-225-flxr-sandbar-denison-texas-10087998/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/79/98/2026-sea-pro-225flx-sandbar-power-10087998-20260219093838078-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2027 Sea Pro 230 Bay',
    year: 2027, price: 95995, length: 22.67, lengthLabel: "22'8\"",
    condition: 'new', type: 'bay', status: 'New Model',
    location: 'Denison, TX',
    specs: 'Brand-new 2027 Sea Pro 230 Bay — ready for Lake Texoma cruising and fishing.',
    contact: 'Sea Pro Showroom (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2027-sea-pro-230-bay-denison-texas-10374695/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/46/95/2027-sea-pro-230-bay-power-10374695-20261023123011476-1.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '2006 Gibson 44 Houseboat',
    year: 2006, price: 94900, length: 44, lengthLabel: "44'",
    condition: 'used', type: 'houseboat', status: 'Houseboat',
    location: 'Denison, TX',
    specs: "14' beam, Twin Crusader 496 375hp (447 hrs), 240 gal fuel, 100 gal fresh water.",
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2006-gibson-44-denison-texas-10106315/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/63/15/2006-gibson-44-power-10106315-20261211114211280-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '1996 Regal Commodore 402',
    year: 1996, price: 80000, length: 42, lengthLabel: "42'",
    condition: 'used', type: 'cruiser', status: 'Express Cruiser',
    location: 'Denison, TX',
    specs: "13'1\" beam, Twin MerCruiser 8.2L Bluewater Thunderbolt 380hp (948 / 966 hrs).",
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/1996-regal-commodore-402-denison-texas-9849503/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/95/3/1996-regal-commodore-402-power-9849503-20250623131854698-1.jpg?w=762&h=466&exact&format=webp'
  },
  {
    title: '2005 Bayliner 265',
    year: 2005, price: 50000, length: 27, lengthLabel: "27'",
    condition: 'used', type: 'cruiser', status: 'Pre-Owned',
    location: 'South Padre Island, TX',
    specs: '27-foot pocket cruiser ideal for weekend getaways and coastal cruising.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2005-bayliner-265-south-padre-island-texas-9308527/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/85/27/9308527_20240322082404308_1_LARGE.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '2020 Aloha Tropical Series 230',
    year: 2020, price: 39000, length: 23, lengthLabel: "23'",
    condition: 'used', type: 'houseboat', status: '250HP Pontoon',
    location: 'Denison, TX',
    specs: '23-foot Aloha Tropical Series pontoon powered by a 250HP outboard — spacious lake cruiser.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2020-aloha-tropical-series-230-denison-texas-9869106/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/91/6/2020-aloha-tropical-series-230-power-9869106-20250711072101001-1.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '1997 Cruisers Yachts 3375 Esprit',
    year: 1997, price: 31995, length: 34, lengthLabel: "34'",
    condition: 'used', type: 'cruiser', status: 'Express Cruiser',
    location: 'Denison, TX',
    specs: '34-foot express cruiser on Lake Texoma with wide cabin layout for weekend overnights.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/1997-cruisers-yachts-3375-esprit-denison-texas-8886939/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/69/39/8886939_20230601113324715_1_LARGE.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '1998 Regal Commodore 2760',
    year: 1998, price: 19900, length: 28, lengthLabel: "28'",
    condition: 'used', type: 'cruiser', status: 'Pre-Owned',
    location: 'Denison, TX',
    specs: '28-foot Regal Commodore express cruiser ready for Lake Texoma.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/1998-regal-commodore-2760-denison-texas-10356678/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/18/36/1998-regal-commodore-2760-power-9851836-20250625093705535-1.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '1995 Formula 280 Sun Sport',
    year: 1995, price: 19500, length: 29, lengthLabel: "29'",
    condition: 'used', type: 'sport', status: 'Sport Cruiser',
    location: 'Denison, TX',
    specs: 'Classic 29-foot Formula Sun Sport with deep-V hull performance and day cabin.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/1995-formula-280-sun-sport-denison-texas-10367972/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/79/72/1995-formula-280-sun-sport-power-10367972-20261019105221972-4.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '2000 Cobalt 246',
    year: 2000, price: 19000, length: 24.4, lengthLabel: "24'5\"",
    condition: 'used', type: 'sport', status: 'Available Now',
    location: 'Denison, TX',
    specs: 'Quality 24.5-foot Cobalt bowrider built for smooth open-water handling on Texoma.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2000-cobalt-246-denison-texas-10006163/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/61/63/2000-cobalt-246-power-10006163-20251107063848138-1.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '2005 Ebbtide Campione 210',
    year: 2005, price: 14000, length: 21.4, lengthLabel: "21'5\"",
    condition: 'used', type: 'sport', status: 'Pre-Owned',
    location: 'Denison, TX',
    specs: '21.5-foot family bowrider — agile, accessible, and ready for weekend runs.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/2005-ebbtide-campione-210-denison-texas-9930781/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/7/81/2004-ebbtide-campione-210-power-9930781-20250902060218065-4.jpg?w=600&h=337&exact&format=webp'
  },
  {
    title: '1994 Bayliner Trophy',
    year: 1994, price: 9500, length: 20.1, lengthLabel: "20'1\"",
    condition: 'used', type: 'sport', status: 'Walkaround',
    location: 'South Padre Island, TX',
    specs: '20-foot walkaround fishing & cruising boat at an entry-level price.',
    contact: 'Boat Sales (Aaron) — (903) 345-1931',
    url: 'https://www.boattexoma.com/boats-for-sale/1994-bayliner-trophy-south-padre-island-texas-9308564/',
    img: 'https://images.boatsgroupwebsites.com/resize/1/85/64/9308564_20240322083303505_1_LARGE.jpg?w=600&h=337&exact&format=webp'
  }
];

// ALL 10 REAL ACTIVE DOCKOMINIUM & IMPROVED SLIP LISTINGS
window.EYC_DOCKOS = [
  { slip: 'BH17-10', size: "50'", title: "50' Dockominium • BH17-10", price: '$150,000', desc: 'Large two-story lakeside dockominium with spacious entertaining deck and protected 50-foot slip.' },
  { slip: 'BH16-3', size: "50'", title: "50' Dockominium • BH16-3", price: '$140,000', desc: 'Remodeled two-story dockominium offering 700+ sq ft of lake-view living space.' },
  { slip: 'BH16-4', size: "50'", title: "50' Dockominium • BH16-4", price: '$135,000', desc: '50-foot dockominium equipped with an 8,000 lb boat lift for effortless lake weekends.' },
  { slip: 'BH2-4', size: "50'", title: "50' Dockominium • BH2-4", price: '$110,000', desc: 'Two-story, large-boat friendly dockominium in a prime boathouse location.' },
  { slip: 'BH17-1', size: "50'", title: "50' Dockominium • BH17-1", price: '$75,000', desc: 'Studio layout with kitchen & bath, jet ski port, and 6,600 lb boat lift included.' },
  { slip: 'BH26-4R', size: "32'", title: "32' Dockominium • BH26-4R", price: '$65,000', desc: 'Multi-level dockominium featuring a private bedroom and dedicated jet ski ports.' },
  { slip: 'BH1-10R', size: "32'", title: "32' Improved Slip • BH1-10R", price: '$50,000', desc: 'End slip (option for 9R), upper and lower decks, and boat lift already installed.' },
  { slip: 'BH24-6L', size: "40'", title: "40' Improved Slip • BH24-6L", price: '$25,000', desc: 'Modern-design improved 40-foot slip ready for your cruiser or runabout.' },
  { slip: 'BH24-12L', size: "40'", title: "40' Improved Slip • BH24-12L", price: '$22,000', desc: 'Protected 40-foot improved slip complete with an installed boat lift.' },
  { slip: 'BH1-2R', size: "32'", title: "32' Improved Slip • BH1-2R", price: '$20,000', desc: '32-foot improved slip featuring an 8,000 lb boat lift.' }
];

window.eycFmtPrice = (n) => '$' + n.toLocaleString('en-US');

window.eycNoPhotoHTML = (label = 'No Image Available', sub = 'Photos available on private tour') => `
  <div class="no-photo-placeholder">
    <div class="no-photo-icon" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2"/>
        <circle cx="8.5" cy="10" r="1.5"/>
        <path d="m21 15-5-5L5 19"/>
      </svg>
    </div>
    <span class="no-photo-label">${label}</span>
    <span class="no-photo-sub">${sub}</span>
  </div>
`;

window.eycHandleImgError = function (imgEl) {
  const wrap = imgEl.parentElement;
  if (!wrap) return;
  imgEl.style.display = 'none';
  if (!wrap.querySelector('.no-photo-placeholder')) {
    wrap.insertAdjacentHTML('afterbegin', window.eycNoPhotoHTML('No Image Available', 'View original listing or request photos'));
  }
};

window.eycBuildBoatCard = function (boat) {
  const card = document.createElement('article');
  card.className = 'boat-card';
  const isNew = boat.condition === 'new';
  card.innerHTML = `
    <div class="boat-media">
      <img src="${boat.img}" alt="${boat.title}" loading="lazy" onerror="eycHandleImgError(this)" />
      <span class="boat-badge ${isNew ? 'new-model' : ''}">${boat.status}</span>
      <span class="boat-len-pill">${boat.lengthLabel}</span>
    </div>
    <div class="boat-body">
      <div class="boat-head">
        <h3 class="boat-title">${boat.title}</h3>
        <span class="boat-price">${eycFmtPrice(boat.price)}</span>
      </div>
      <div class="boat-meta">${boat.location} • ${isNew ? 'New Inventory' : 'Pre-Owned'}</div>
      <p class="boat-specs">${boat.specs}</p>
      <div class="boat-actions">
        <button class="btn btn-navy inquire-btn">Details &amp; Showing</button>
      </div>
    </div>
  `;
  const openFn = () => window.eycOpenBoatModal(boat);
  card.querySelector('.boat-media').addEventListener('click', openFn);
  card.querySelector('.boat-title').addEventListener('click', openFn);
  card.querySelector('.inquire-btn').addEventListener('click', openFn);
  return card;
};

// Mount Shared Chrome (Ribbon + Navbar + Footer + Mobile Bar + Modal)
window.eycInitPage = function (activeId) {
  const headerMount = document.getElementById('eycHeader');
  if (headerMount) {
    const linksHtml = EYC_NAV_ITEMS.map((item) =>
      `<li><a href="${item.href}" ${item.id === activeId ? 'aria-current="page"' : ''}>${item.label}</a></li>`
    ).join('');

    headerMount.innerHTML = `
      <div class="preview-ribbon">
        <div class="container ribbon-inner">
          <div class="ribbon-links">
            <a href="../demos/" class="ribbon-pill">← All Demos</a>
            <a href="../" class="ribbon-pill">Home</a>
          </div>
          <span class="ribbon-note"><strong>PRIVATE CONCEPT PREVIEW</strong> — Reimagined for Eisenhower Yacht Club by Kinghorn Creative Studio</span>
        </div>
      </div>

      <nav>
        <div class="container nav-inner">
          <a class="brand" href="./index.html">
            <span class="brand-crest">${EYC_CREST_SVG}</span>
            <span class="brand-text">
              <strong>Eisenhower Yacht Club</strong>
              <span>Lake Texoma • Est. 1969</span>
            </span>
          </a>

          <ul class="nav-links">${linksHtml}</ul>

          <div class="nav-actions">
            <button class="btn btn-burgundy nav-cta-desktop" onclick="eycOpenGeneralModal('Schedule a Showing')">Schedule Showing</button>
            <button class="menu-toggle" id="eycMenuToggle" aria-label="Toggle navigation menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="eycMobileDrawer">
          <div class="container">
            <ul class="mobile-drawer-links">${linksHtml}</ul>
          </div>
        </div>
      </nav>
    `;

    const toggle = document.getElementById('eycMenuToggle');
    const drawer = document.getElementById('eycMobileDrawer');
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  const footerMount = document.getElementById('eycFooter');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer>
        <div class="container footer-inner">
          <span>© ${new Date().getFullYear()} Eisenhower Yacht Club Marina • Est. 1969 • Lake Texoma, Denison, TX</span>
          <div class="footer-links">
            <a href="./boats.html">Boats for Sale</a>
            <a href="./slips.html">Slips &amp; Dockominiums</a>
            <a href="./service.html">Service</a>
            <a href="./contact.html">Contact</a>
            <a href="../demos/">Concept by Kinghorn Creative Studio</a>
          </div>
        </div>
      </footer>

      <div class="mobile-bar">
        <a href="tel:9034633999" class="btn btn-outline-light">Call Marina</a>
        <button class="btn btn-sand" onclick="eycOpenGeneralModal('Schedule a Showing')">Schedule Showing</button>
      </div>

      <div class="modal-backdrop" id="eycDetailModal" aria-hidden="true">
        <div class="modal" role="dialog" aria-modal="true" aria-labelledby="eycModalTitle">
          <button class="modal-close" onclick="eycCloseModal()" aria-label="Close">×</button>
          <img id="eycModalImg" class="modal-hero-img" src="" alt="" onerror="this.style.display='none'" />
          <div class="modal-body">
            <div id="eycModalFormWrap">
              <div class="modal-eyebrow" id="eycModalEyebrow">Eisenhower Yacht Club</div>
              <h3 id="eycModalTitle">Schedule a Showing</h3>
              <div class="modal-specs-box" id="eycModalSpecsBox"></div>
              <form id="eycInquiryForm">
                <input type="hidden" id="eycInqSubject" />
                <div class="form-row">
                  <div class="form-group">
                    <label for="eycInqName">Your Name</label>
                    <input id="eycInqName" type="text" placeholder="Jordan Brooks" required />
                  </div>
                  <div class="form-group">
                    <label for="eycInqPhone">Phone</label>
                    <input id="eycInqPhone" type="tel" placeholder="(903) 555-0192" required />
                  </div>
                </div>
                <div class="form-group">
                  <label for="eycInqEmail">Email</label>
                  <input id="eycInqEmail" type="email" placeholder="jordan@example.com" required />
                </div>
                <div class="form-group">
                  <label for="eycInqNote">Message / Preferred Day</label>
                  <textarea id="eycInqNote" rows="2" placeholder="I'd like to schedule a viewing or get more details..."></textarea>
                </div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <button type="submit" class="btn btn-burgundy" style="flex:1.3;">Send Inquiry →</button>
                  <a id="eycModalOrigLink" href="#" target="_blank" rel="noopener" class="btn btn-outline-navy" style="display:none; flex:1;">Original Listing ↗</a>
                </div>
              </form>
            </div>
            <div class="confirm-box" id="eycConfirmBox">
              <div class="confirm-check">✓</div>
              <h3>Inquiry Ready!</h3>
              <p id="eycConfirmSummary" style="color:var(--muted); margin:8px 0 12px;"></p>
              <p style="font-size:0.8rem; color:var(--muted); margin-bottom:20px;">
                (Preview demo mode: on the live site, this submits directly to EYC's sales, slip, or service inbox.)
              </p>
              <button class="btn btn-navy" onclick="eycCloseModal()">Done</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const modal = document.getElementById('eycDetailModal');
    modal.addEventListener('click', (e) => { if (e.target === modal) window.eycCloseModal(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) window.eycCloseModal();
    });
    document.getElementById('eycInquiryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('eycInqName').value.trim();
      const subj = document.getElementById('eycInqSubject').value;
      document.getElementById('eycConfirmSummary').textContent =
        `Thanks, ${name}! Your inquiry about ${subj} is confirmed for this preview.`;
      document.getElementById('eycModalFormWrap').style.display = 'none';
      document.getElementById('eycConfirmBox').classList.add('show');
      e.target.reset();
    });
  }
};

window.eycOpenBoatModal = function (boat) {
  const modal = document.getElementById('eycDetailModal');
  const img = document.getElementById('eycModalImg');
  document.getElementById('eycModalFormWrap').style.display = 'block';
  document.getElementById('eycConfirmBox').classList.remove('show');
  img.src = boat.img;
  img.alt = boat.title;
  img.style.display = 'block';
  document.getElementById('eycModalEyebrow').textContent = `${eycFmtPrice(boat.price)} • ${boat.lengthLabel} • ${boat.location}`;
  document.getElementById('eycModalTitle').textContent = boat.title;
  document.getElementById('eycModalSpecsBox').innerHTML =
    `<strong>Highlights:</strong> ${boat.specs}<br/><span style="display:inline-block; margin-top:6px; color:var(--burgundy); font-weight:700;">Direct Contact: ${boat.contact}</span>`;
  const orig = document.getElementById('eycModalOrigLink');
  orig.href = boat.url;
  orig.style.display = 'inline-flex';
  document.getElementById('eycInqSubject').value = `${boat.title} (${eycFmtPrice(boat.price)})`;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
};

window.eycOpenGeneralModal = function (title, details) {
  const modal = document.getElementById('eycDetailModal');
  document.getElementById('eycModalFormWrap').style.display = 'block';
  document.getElementById('eycConfirmBox').classList.remove('show');
  document.getElementById('eycModalImg').style.display = 'none';
  document.getElementById('eycModalEyebrow').textContent = 'Eisenhower Yacht Club • Lake Texoma';
  document.getElementById('eycModalTitle').textContent = title;
  document.getElementById('eycModalSpecsBox').innerHTML =
    details || 'Marina Office & Service: <strong>(903) 463-3999</strong> • Boat Sales: <strong>(903) 345-1931</strong> • Mon–Sat 8 AM – 5 PM';
  document.getElementById('eycModalOrigLink').style.display = 'none';
  document.getElementById('eycInqSubject').value = title;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
};

window.eycCloseModal = function () {
  const modal = document.getElementById('eycDetailModal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
};
