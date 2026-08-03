/**
 * JAMMU & KASHMIR - INTERACTIVE APPLICATION LOGIC & AUDIO SYNTHESIZER
 * Manages Mobile Navigation, Places Filtering, Seasons Transformer, and Itinerary Generator
 */

(function () {
  'use strict';

  // Destination Master Data
  const FAMOUS_PLACES = [
    {
      id: 'dal-lake',
      title: 'Dal Lake & Srinagar',
      region: 'Kashmir Valley',
      category: 'lakes',
      badge: 'Jewel of Srinagar',
      altitude: '1,585m',
      image: 'assets/dal_lake.jpg',
      shortDesc: 'The serene heartbeat of Srinagar famous for ornate wooden houseboats, floating vegetable markets, and romantic wooden Shikaras.',
      fullDesc: 'Dal Lake is the jewel of Kashmir. Spanning over 18 square kilometers, it is framed by majestic Himalayan peaks and historic Mughal Gardens. Floating quietly across its mirror-like waters on a traditional wooden Shikara reveals centuries of living heritage—from floating flower markets at dawn to intricately carved cedar houseboats.',
      bestSeason: 'May to October / Jan for Frozen Lake',
      duration: '2 - 3 Days',
      activity: 'Shikara Cruise & Houseboat Stay'
    },
    {
      id: 'gulmarg',
      title: 'Gulmarg Meadow of Flowers',
      region: 'Baramulla',
      category: 'snow',
      badge: 'Premier Ski Resort',
      altitude: '2,650m',
      image: 'assets/gulmarg.jpg',
      shortDesc: 'Home to the world\'s second-highest cable car (Gulmarg Gondola), powdery snow slopes, and lush summer wildflower meadows.',
      fullDesc: 'Gulmarg translates to "Meadow of Flowers". In winter, it transforms into Asia\'s premier snow sport destination, attracting skiers and snowboarders from across the globe. The two-phase Gulmarg Gondola carries visitors up to Apharwat Peak at 4,200m for breathtaking views of Nanga Parbat.',
      bestSeason: 'Dec to Mar (Snow) / May to Sep (Flowers)',
      duration: '2 Days',
      activity: 'Gondola Cable Car & Skiing'
    },
    {
      id: 'pahalgam',
      title: 'Pahalgam & Betaab Valley',
      region: 'Anantnag',
      category: 'valleys',
      badge: 'Valley of Shepherds',
      altitude: '2,130m',
      image: 'assets/pahalgam.jpg',
      shortDesc: 'A pristine sanctuary of roaring Lidder River waters, dense pine forests, pony trails, and emerald alpine meadows.',
      fullDesc: 'Pahalgam is a tranquil alpine valley where the Lidder River cascades through pine forests. It serves as the starting base for the annual Amarnath Yatra pilgrimage. Places like Betaab Valley (named after the Bollywood film) and Aru Valley offer pristine hiking trails, trout fishing, and horseback riding through wildflowers.',
      bestSeason: 'April to October',
      duration: '2 Days',
      activity: 'Trekking, Horse Riding & River Rafting'
    },
    {
      id: 'sonamarg',
      title: 'Sonamarg Meadow of Gold',
      region: 'Ganderbal',
      category: 'snow',
      badge: 'Glacial Gateway',
      altitude: '2,740m',
      image: 'assets/sonamarg.jpg',
      shortDesc: 'A golden sunlit valley framed by snow peaks, the dramatic Thajiwas Glacier, and fast-flowing Sindh river streams.',
      fullDesc: 'Sonamarg ("Meadow of Gold") is famous for its shimmering glaciers and alpine lakes like Vishansar and Krishansar. The trek or pony ride to Thajiwas Glacier offers up-close encounters with perennial snow patches, pine woods, and crystal streams flowing from high mountain passes.',
      bestSeason: 'May to September',
      duration: '1 - 2 Days',
      activity: 'Glacier Trekking & Sledging'
    },
    {
      id: 'vaishno-devi',
      title: 'Mata Vaishno Devi Shrine',
      region: 'Katra, Jammu',
      category: 'spiritual',
      badge: 'Holy Pilgrimage',
      altitude: '1,585m',
      image: 'assets/vaishno_devi.jpg',
      shortDesc: 'One of India\'s most revered spiritual shrines nestled inside a holy cave in the sacred Trikuta Mountains of Katra.',
      fullDesc: 'Mata Vaishno Devi is visited by millions of devotees each year. The 13 km illuminated mountain trek from Katra to the Holy Bhawan inside the Trikuta Hills offers spiritual serenity, panoramic mountain night views, and state-of-the-art ropeway access to Bhairon Temple.',
      bestSeason: 'Year-Round (Best: Mar-Jul, Sep-Nov)',
      duration: '2 Days',
      activity: 'Spiritual Mountain Trekking'
    },
    {
      id: 'patnitop',
      title: 'Patnitop & Sanasar Pines',
      region: 'Udhampur, Jammu',
      category: 'valleys',
      badge: 'Pine Forest Retreat',
      altitude: '2,024m',
      image: 'assets/patnitop.jpg',
      shortDesc: 'Dense deodar cedar forests, misty hilltops, paragliding adventure at Sanasar, and peaceful nature walks.',
      fullDesc: 'Perched on a plateau in the Shivalik belt of the Himalayas, Patnitop is renowned for its towering cedar and pine trees, snow-covered winters, and gentle summer breezes. Nearby Sanasar is the adventure hub for paragliding over vast green golf meadows.',
      bestSeason: 'May to June / Dec to Feb',
      duration: '1 - 2 Days',
      activity: 'Paragliding & Forest Camping'
    },
    {
      id: 'chinar-gardens',
      title: 'Chinar Autumn & Mughal Gardens',
      region: 'Srinagar',
      category: 'spiritual',
      badge: 'Royal Heritage',
      altitude: '1,600m',
      image: 'assets/chinar_autumn.jpg',
      shortDesc: 'Historic Shalimar Bagh & Nishat Bagh featuring terraced fountains, autumn golden Chinar leaves, and royal Mughal architecture.',
      fullDesc: 'Built by Mughal Emperors Jahangir and Shah Jahan for their queens, gardens like Shalimar Bagh, Nishat Bagh, and Chashme Shahi represent Persia-meets-Kashmir paradise landscaping. In autumn (Harud), the majestic Chinar trees ignite in brilliant hues of crimson, scarlet, and gold.',
      bestSeason: 'September to November (Golden Autumn)',
      duration: '1 Day',
      activity: 'Heritage Walks & Photography'
    }
  ];

  // Season Data Matrix
  const SEASON_DATA = {
    winter: {
      title: 'Winter: Snow Wonderland (Dec - Feb)',
      desc: 'Gulmarg transforms into a world-class skiing resort with powder snow. Dal Lake experiences icy mists, Kangri charcoal heaters warm traditional homes, and snowcapped mountains glow under crisp winter skies.',
      image: 'assets/gulmarg.jpg',
      highlights: [
        'World famous skiing & snowboarding in Gulmarg',
        'Apharwat Peak Cable Car Ride over deep snow drifts',
        'Cozy traditional Kangri & piping hot Kashmiri Kahwa'
      ]
    },
    spring: {
      title: 'Spring: Tulip Bloom & Blossom (Mar - May)',
      desc: 'Asia\'s largest Tulip Garden opens in Srinagar with over 1.5 million tulips in vibrant colors. Almond blossoms (Badamwari) carpet the valley floor, rivers swell with fresh glacier melt, and nature awakens.',
      image: 'assets/dal_lake.jpg',
      highlights: [
        'Indira Gandhi Memorial Tulip Festival in full bloom',
        'Almond blossom picnics at historic Badamwari Garden',
        'Lush green valley walks and crystal clear river streams'
      ]
    },
    summer: {
      title: 'Summer: Emerald Paradise (Jun - Aug)',
      desc: 'Pleasant mountain breezes make Kashmir the ultimate escape from heat. Wildflowers bloom across Pahalgam and Sonamarg meadows, high altitude lakes open for alpine trekking, and Shikara rides on Dal Lake are pure magic.',
      image: 'assets/pahalgam.jpg',
      highlights: [
        'Trout fishing and river rafting in the roaring Lidder River',
        'Thajiwas Glacier snow sledging in Sonamarg',
        'Sunset Shikara cruises with floating lotus flower markets'
      ]
    },
    autumn: {
      title: 'Autumn: Harud Golden Chinar (Sep - Nov)',
      desc: 'Kashmir turns fiery red and golden amber during Harud. The leaves of ancient Chinar trees fall like warm embers over Mughal Gardens, saffron fields bloom in Pampore, and apple orchards ripen across the valley.',
      image: 'assets/chinar_autumn.jpg',
      highlights: [
        'Pampore Saffron harvesting in vibrant purple fields',
        'Golden Chinar photography walks in Nishat & Shalimar Bagh',
        'Fresh apple harvesting in Shopian & Baramulla orchards'
      ]
    }
  };

  // 1. Mobile Menu Drawer Controller
  function setupMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!mobileToggle || !navLinks) return;

    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const icon = mobileToggle.querySelector('i');
      if (navLinks.classList.contains('mobile-open')) {
        if (icon) icon.className = 'fa-solid fa-xmark';
        document.body.style.overflow = 'hidden';
      } else {
        if (icon) icon.className = 'fa-solid fa-bars';
        document.body.style.overflow = '';
      }
    });

    const links = navLinks.querySelectorAll('.nav-link');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
        document.body.style.overflow = '';
      });
    });
  }

  // 2. Web Audio Synthesizer for Mountain Breeze Ambience
  let audioCtx = null;
  let isAudioPlaying = false;
  let noiseNode = null;
  let filterNode = null;
  let gainNode = null;
  let droneOsc = null;

  function toggleAudioAmbience() {
    const btn = document.getElementById('audio-toggle');

    if (isAudioPlaying) {
      stopAudio();
      if (btn) {
        btn.classList.remove('playing');
        btn.innerHTML = `<i class="fa-solid fa-volume-xmark"></i> <span>Sound: Off</span>`;
      }
      isAudioPlaying = false;
    } else {
      startAudio();
      if (btn) {
        btn.classList.add('playing');
        btn.innerHTML = `<div class="audio-waves"><div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div></div> <span>Sound: Breeze</span>`;
      }
      isAudioPlaying = true;
    }
  }

  function startAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) {
        audioCtx = new AudioContext();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      // Generate Pink Noise for Wind Breeze
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.06;
        b6 = white * 0.115926;
      }

      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(300, audioCtx.currentTime);

      const lfo = audioCtx.createOscillator();
      lfo.frequency.value = 0.15;
      const lfoGain = audioCtx.createGain();
      lfoGain.gain.value = 200;
      lfo.connect(lfoGain);
      lfoGain.connect(filterNode.frequency);
      lfo.start();

      gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 2);

      noiseNode.connect(filterNode);
      filterNode.connect(gainNode);

      droneOsc = audioCtx.createOscillator();
      droneOsc.type = 'sine';
      droneOsc.frequency.value = 216;
      const droneGain = audioCtx.createGain();
      droneGain.gain.value = 0.015;
      droneOsc.connect(droneGain);
      droneGain.connect(audioCtx.destination);
      droneOsc.start();

      gainNode.connect(audioCtx.destination);
      noiseNode.start();

    } catch (err) {
      console.warn('Web Audio synthesis not supported:', err);
    }
  }

  function stopAudio() {
    if (gainNode && audioCtx) {
      gainNode.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      setTimeout(() => {
        if (noiseNode) noiseNode.stop();
        if (droneOsc) droneOsc.stop();
      }, 500);
    }
  }

  // 3. Render Places Cards (Supports Category Filter & Live Search)
  function renderPlaces(filter = 'all', searchQuery = '') {
    const container = document.getElementById('places-container');
    if (!container) return;

    container.innerHTML = '';

    let filtered = filter === 'all' 
      ? FAMOUS_PLACES 
      : FAMOUS_PLACES.filter(p => p.category === filter);

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.activity.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
          <i class="fa-solid fa-compass" style="font-size: 3rem; color: var(--primary-gold); margin-bottom: 1rem;"></i>
          <h3>No Destinations Found</h3>
          <p>Try adjusting your search terms or selecting a different category filter above.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(place => {
      const card = document.createElement('div');
      card.className = 'place-card reveal-on-scroll revealed';
      card.setAttribute('data-id', place.id);

      card.innerHTML = `
        <div class="card-img-wrapper">
          <img src="${place.image}" alt="${place.title}" class="card-img" loading="lazy">
          <span class="card-badge">${place.badge}</span>
          <span class="card-altitude"><i class="fa-solid fa-mountain"></i> ${place.altitude}</span>
        </div>
        <div class="card-content">
          <span class="card-region">${place.region}</span>
          <h3 class="card-title">${place.title}</h3>
          <p class="card-desc">${place.shortDesc}</p>
          <div class="card-footer">
            <span class="explore-btn">Explore Details <i class="fa-solid fa-arrow-right"></i></span>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openPlaceModal(place));
      container.appendChild(card);
    });

    if (window.setup3DTiltCards) window.setup3DTiltCards();
  }

  // 4. Filters & Search Box Listener
  function setupFiltersAndSearch() {
    const btns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-places-input');

    let currentFilter = 'all';

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter') || 'all';
        renderPlaces(currentFilter, searchInput ? searchInput.value : '');
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderPlaces(currentFilter, e.target.value);
      });
    }
  }

  // 5. Season Switcher Logic
  function setupSeasonSwitcher() {
    const tabs = document.querySelectorAll('.season-tab');
    const titleEl = document.getElementById('season-title');
    const descEl = document.getElementById('season-desc');
    const imgEl = document.getElementById('season-img');
    const listEl = document.getElementById('season-highlights');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const seasonKey = tab.getAttribute('data-season');
        const data = SEASON_DATA[seasonKey];

        if (data && titleEl && descEl && imgEl && listEl) {
          titleEl.textContent = data.title;
          descEl.textContent = data.desc;
          imgEl.src = data.image;

          listEl.innerHTML = data.highlights.map(h => 
            `<li><span class="check-icon">✓</span> ${h}</li>`
          ).join('');

          if (window.updateSeasonParticles) {
            window.updateSeasonParticles(seasonKey);
          }
        }
      });
    });
  }

  // 6. Modal Dialog Handlers
  function openPlaceModal(place) {
    const modal = document.getElementById('place-modal');
    if (!modal) return;

    document.getElementById('modal-img').src = place.image;
    document.getElementById('modal-title').textContent = place.title;
    document.getElementById('modal-badge').textContent = place.badge;
    document.getElementById('modal-altitude').innerHTML = `<i class="fa-solid fa-mountain"></i> ${place.altitude}`;
    document.getElementById('modal-best-season').textContent = place.bestSeason;
    document.getElementById('modal-duration').textContent = place.duration;
    document.getElementById('modal-activity').textContent = place.activity;
    document.getElementById('modal-full-desc').textContent = place.fullDesc;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    const modalAudioBtn = document.getElementById('modal-audio-btn');
    if (modalAudioBtn) {
      modalAudioBtn.onclick = () => {
        toggleAudioAmbience();
      };
    }
  }

  function setupModalClose() {
    const modal = document.getElementById('place-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!modal || !closeBtn) return;

    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    };

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // 7. Interactive Itinerary Generator & Print Option
  function setupItineraryPlanner() {
    const btn = document.getElementById('generate-plan-btn');
    const outputContainer = document.getElementById('itinerary-results');
    if (!btn || !outputContainer) return;

    btn.addEventListener('click', () => {
      const style = document.getElementById('travel-style').value;
      const days = parseInt(document.getElementById('travel-days').value, 10);

      let itineraryDays = [];

      if (days === 3) {
        itineraryDays = [
          { day: 'Day 1', title: 'Arrival in Srinagar & Dal Lake Sunset', desc: 'Check into a luxury cedar houseboat on Dal Lake. Enjoy a sunset Shikara cruise to floating lotus gardens and Nehru Park.' },
          { day: 'Day 2', title: 'Gulmarg Gondola & Snow Adventure', desc: 'Day excursion to Gulmarg. Ride Phase 1 & 2 of the Gondola cable car up to Apharwat Peak for snow play and scenic views.' },
          { day: 'Day 3', title: 'Mughal Gardens & Souvenir Shopping', desc: 'Explore Shalimar & Nishat Gardens. Shop for authentic Kashmiri Pashmina shawls, saffron, and walnut crafts before departure.' }
        ];
      } else if (days === 5) {
        itineraryDays = [
          { day: 'Day 1', title: 'Srinagar Arrival & Shikara Cruise', desc: 'Arrive at Sheikh ul-Alam Airport Srinagar. Check into traditional houseboat on Dal Lake. Evening Shikara ride.' },
          { day: 'Day 2', title: 'Srinagar Mughal Heritage & Tulip Garden', desc: 'Visit historic Nishat Bagh, Shalimar Bagh, Pari Mahal, and taste authentic Kashmiri Kahwa tea.' },
          { day: 'Day 3', title: 'Gulmarg High Altitude Gondola Excursion', desc: 'Drive to Gulmarg. Experience ski slopes, golf course meadows, and breathtaking Apharwat Peak views.' },
          { day: 'Day 4', title: 'Pahalgam Betaab & Aru Valleys', desc: 'Scenic journey to Pahalgam along Lidder River. Visit Betaab Valley and take a pony ride to Baisaran meadow.' },
          { day: 'Day 5', title: 'Local Craft Markets & Departure', desc: 'Morning visit to Polo View market for Kashmiri handicrafts, Wazwan feast lunch, and flight departure.' }
        ];
      } else {
        itineraryDays = [
          { day: 'Day 1', title: 'Arrival in Srinagar & Romantic Houseboat', desc: 'Warm Kashmiri welcome. Relax in carved wooden houseboat with lake views and evening Shikara ride.' },
          { day: 'Day 2', title: 'Mughal Gardens & Old City Culture', desc: 'Discover Shalimar & Nishat Gardens, Jamia Masjid architecture, and traditional copper artisans.' },
          { day: 'Day 3', title: 'Gulmarg Snow Slopes & Apharwat Peak', desc: 'Full day in Gulmarg skiing resort. Gondola cable car ride and snow sports.' },
          { day: 'Day 4', title: 'Sonamarg Thajiwas Glacier Exploration', desc: 'Travel to Sonamarg ("Meadow of Gold"). Pony ride to Thajiwas Glacier and mountain streams.' },
          { day: 'Day 5', title: 'Pahalgam & Lidder River Adventure', desc: 'Overnight in Pahalgam. White water rafting in Lidder River and exploration of Aru Valley.' },
          { day: 'Day 6', title: 'Katra & Mata Vaishno Devi Shrine', desc: 'Drive south to Katra in Jammu region. Begin sacred mountain pilgrimage hike to Vaishno Devi Shrine.' },
          { day: 'Day 7', title: 'Patnitop Cedar Pines & Departure', desc: 'Visit Patnitop pine forests and Sanasar meadows before departure from Jammu Tawi.' }
        ];
      }

      outputContainer.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;">
          <div>
            <h3 class="gradient-text" style="font-size: 1.8rem; margin-bottom: 0.25rem;">Your Customized ${days}-Day Jammu & Kashmir Expedition</h3>
            <p style="color: var(--text-muted);">Tailored for <strong>${style.replace('-', ' ').toUpperCase()}</strong> travelers</p>
          </div>
          <button id="print-plan-btn" class="btn-secondary" style="padding: 0.6rem 1.4rem; font-size: 0.9rem;">
            <i class="fa-solid fa-print"></i> Print / Save PDF
          </button>
        </div>

        <div class="itinerary-timeline">
          ${itineraryDays.map(d => `
            <div class="timeline-day-item">
              <div class="day-badge">${d.day}</div>
              <div class="day-details">
                <h4>${d.title}</h4>
                <p>${d.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      outputContainer.classList.add('active');

      const printBtn = document.getElementById('print-plan-btn');
      if (printBtn) {
        printBtn.addEventListener('click', () => {
          window.print();
        });
      }
    });
  }

  // 8. Audio Toggle Listener
  function setupAudioToggle() {
    const btn = document.getElementById('audio-toggle');
    if (btn) {
      btn.addEventListener('click', toggleAudioAmbience);
    }
  }

  // Initialize Application
  function initApp() {
    setupMobileMenu();
    renderPlaces('all');
    setupFiltersAndSearch();
    setupSeasonSwitcher();
    setupModalClose();
    setupItineraryPlanner();
    setupAudioToggle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
