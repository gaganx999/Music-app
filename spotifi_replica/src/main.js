import './style.css';

// ============================================
// DUMMY DATA
// ============================================

const GRADIENTS = [
  'linear-gradient(135deg, #667eea, #764ba2)',
  'linear-gradient(135deg, #f093fb, #f5576c)',
  'linear-gradient(135deg, #4facfe, #00f2fe)',
  'linear-gradient(135deg, #43e97b, #38f9d7)',
  'linear-gradient(135deg, #fa709a, #fee140)',
  'linear-gradient(135deg, #a18cd1, #fbc2eb)',
  'linear-gradient(135deg, #fccb90, #d57eeb)',
  'linear-gradient(135deg, #e0c3fc, #8ec5fc)',
  'linear-gradient(135deg, #f5576c, #ff6a00)',
  'linear-gradient(135deg, #0250c5, #d43f8d)',
  'linear-gradient(135deg, #00c9ff, #92fe9d)',
  'linear-gradient(135deg, #fc5c7d, #6a82fb)',
  'linear-gradient(135deg, #11998e, #38ef7d)',
  'linear-gradient(135deg, #c471f5, #fa71cd)',
  'linear-gradient(135deg, #f77062, #fe5196)',
  'linear-gradient(135deg, #6a11cb, #2575fc)',
  'linear-gradient(135deg, #ee9ca7, #ffdde1)',
  'linear-gradient(135deg, #2af598, #009efd)',
  'linear-gradient(135deg, #ff9a9e, #fecfef)',
  'linear-gradient(135deg, #a1c4fd, #c2e9fb)',
];

const ALBUMS = [
  {
    id: 1,
    title: 'Midnight Synthwave',
    artist: 'Neon Pulse',
    type: 'Album',
    songs: [
      { title: 'Neon Drive', duration: 234 },
      { title: 'Retrograde', duration: 198 },
      { title: 'Midnight Run', duration: 267 },
      { title: 'Chrome Hearts', duration: 212 },
      { title: 'Digital Sunset', duration: 245 },
    ],
    gradient: GRADIENTS[0],
  },
  {
    id: 2,
    title: 'Ocean Frequencies',
    artist: 'Deep Current',
    type: 'Album',
    songs: [
      { title: 'Tidal Wave', duration: 256 },
      { title: 'Blue Depths', duration: 189 },
      { title: 'Coral Dreams', duration: 301 },
      { title: 'Abyssal Zone', duration: 223 },
    ],
    gradient: GRADIENTS[2],
  },
  {
    id: 3,
    title: 'Lofi Rainy Days',
    artist: 'Chill Café',
    type: 'Playlist',
    songs: [
      { title: 'Rainy Window', duration: 178 },
      { title: 'Warm Coffee', duration: 203 },
      { title: 'Paper Cranes', duration: 192 },
      { title: 'Gentle Thunder', duration: 248 },
      { title: 'Sleepy Cat', duration: 167 },
      { title: 'Bookshop Vibes', duration: 215 },
    ],
    gradient: GRADIENTS[5],
  },
  {
    id: 4,
    title: 'Electric Dreams',
    artist: 'Volt & Wire',
    type: 'Album',
    songs: [
      { title: 'Voltage', duration: 210 },
      { title: 'Circuit Breaker', duration: 187 },
      { title: 'Wired In', duration: 276 },
      { title: 'Spark Gap', duration: 234 },
    ],
    gradient: GRADIENTS[9],
  },
  {
    id: 5,
    title: 'Golden Hour',
    artist: 'Sunset Collective',
    type: 'Album',
    songs: [
      { title: 'Morning Light', duration: 245 },
      { title: 'Amber Glow', duration: 198 },
      { title: 'Horizon Line', duration: 267 },
      { title: 'Warm Breeze', duration: 223 },
      { title: 'Dusk', duration: 289 },
    ],
    gradient: GRADIENTS[4],
  },
  {
    id: 6,
    title: 'Cosmic Voyage',
    artist: 'Astral Drift',
    type: 'Album',
    songs: [
      { title: 'Launch Sequence', duration: 312 },
      { title: 'Zero Gravity', duration: 278 },
      { title: 'Nebula Waltz', duration: 245 },
      { title: 'Saturn Rings', duration: 201 },
    ],
    gradient: GRADIENTS[15],
  },
  {
    id: 7,
    title: 'Urban Beats',
    artist: 'City Pulse',
    type: 'Playlist',
    songs: [
      { title: 'Street Lights', duration: 195 },
      { title: 'Concrete Jungle', duration: 212 },
      { title: 'Metro Flow', duration: 234 },
      { title: 'Rooftop Nights', duration: 267 },
      { title: 'Downtown', duration: 189 },
    ],
    gradient: GRADIENTS[11],
  },
  {
    id: 8,
    title: 'Dreamscape',
    artist: 'Luna Echo',
    type: 'Album',
    songs: [
      { title: 'Lucid', duration: 287 },
      { title: 'Ethereal Mist', duration: 234 },
      { title: 'Cloud Walker', duration: 198 },
      { title: 'Starfall', duration: 256 },
      { title: 'Moonlit Path', duration: 312 },
    ],
    gradient: GRADIENTS[7],
  },
  {
    id: 9,
    title: 'Pulse Protocol',
    artist: 'Binary Sun',
    type: 'Album',
    songs: [
      { title: 'Boot Sequence', duration: 167 },
      { title: 'Data Stream', duration: 234 },
      { title: 'Firewall', duration: 289 },
      { title: 'Override', duration: 212 },
    ],
    gradient: GRADIENTS[8],
  },
  {
    id: 10,
    title: 'Zen Garden',
    artist: 'Quiet Mind',
    type: 'Playlist',
    songs: [
      { title: 'Bamboo Wind', duration: 345 },
      { title: 'Stone Path', duration: 278 },
      { title: 'Water Flow', duration: 312 },
      { title: 'Cherry Blossom', duration: 267 },
      { title: 'Temple Bell', duration: 189 },
    ],
    gradient: GRADIENTS[12],
  },
  {
    id: 11,
    title: 'Funk Machine',
    artist: 'Groove Theory',
    type: 'Album',
    songs: [
      { title: 'Bassline', duration: 234 },
      { title: 'Get Down', duration: 198 },
      { title: 'Slap Back', duration: 212 },
      { title: 'Disco Inferno', duration: 267 },
    ],
    gradient: GRADIENTS[13],
  },
  {
    id: 12,
    title: 'Arctic Silence',
    artist: 'Frost & Ember',
    type: 'Album',
    songs: [
      { title: 'Frozen Lake', duration: 298 },
      { title: 'Aurora', duration: 345 },
      { title: 'Snow Drift', duration: 234 },
      { title: 'Ice Crystal', duration: 267 },
      { title: 'Northern Wind', duration: 189 },
    ],
    gradient: GRADIENTS[19],
  },
];

// ============================================
// STATE
// ============================================

const state = {
  currentAlbum: null,
  currentSongIndex: 0,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 0.7,
  isShuffle: false,
  isRepeat: false,
  isLiked: false,
  isMuted: false,
  currentPage: 'home',
  isNeonTheme: false,
  progressInterval: null,
};

// ============================================
// DOM REFERENCES
// ============================================

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const dom = {
  // Grids
  quickPlayGrid: $('#quickPlayGrid'),
  featuredGrid: $('#featuredGrid'),
  recentGrid: $('#recentGrid'),
  madeForYouGrid: $('#madeForYouGrid'),
  libraryList: $('#libraryList'),

  // Player
  playerTitle: $('#playerTitle'),
  playerArtist: $('#playerArtist'),
  playerCover: $('#playerCover'),
  playerCoverArt: $('#playerCoverArt'),
  playPauseBtn: $('#playPauseBtn'),
  playIcon: $('#playIcon'),
  progressBar: $('#progressBar'),
  progressFill: $('#progressFill'),
  progressThumb: $('#progressThumb'),
  timeCurrent: $('#timeCurrent'),
  timeTotal: $('#timeTotal'),
  playerLikeBtn: $('#playerLikeBtn'),
  shuffleBtn: $('#shuffleBtn'),
  repeatBtn: $('#repeatBtn'),
  prevBtn: $('#prevBtn'),
  nextBtn: $('#nextBtn'),

  // Volume
  volumeBtn: $('#volumeBtn'),
  volumeIcon: $('#volumeIcon'),
  volumeBar: $('#volumeBar'),
  volumeFill: $('#volumeFill'),
  volumeThumb: $('#volumeThumb'),

  // Nav
  sidebar: $('#sidebar'),
  hamburger: $('#hamburger'),
  sidebarOverlay: $('#sidebarOverlay'),
  navItems: $$('.nav-item'),

  // Sections
  heroSection: $('#heroSection'),
  featuredSection: $('#featuredSection'),
  recentSection: $('#recentSection'),
  madeForYouSection: $('#madeForYouSection'),
  librarySection: $('#librarySection'),
  searchArea: $('#searchArea'),
  searchInput: $('#searchInput'),

  // Theme
  themeToggle: $('#themeToggle'),
  themeToggleMobile: $('#themeToggleMobile'),

  // Fullscreen
  fullscreenBtn: $('#fullscreenBtn'),
  fullscreenOverlay: $('#fullscreenOverlay'),
  fsCloseBtn: $('#fsCloseBtn'),
  fsTitle: $('#fsTitle'),
  fsArtist: $('#fsArtist'),
  fsCoverArt: $('#fsCoverArt'),
  fsBackground: $('#fsBackground'),
  fsPlayPauseBtn: $('#fsPlayPauseBtn'),
  fsPlayIcon: $('#fsPlayIcon'),
  fsProgressFill: $('#fsProgressFill'),
  fsTimeCurrent: $('#fsTimeCurrent'),
  fsTimeTotal: $('#fsTimeTotal'),
  fsProgressBar: $('#fsProgressBar'),
  fsCoverWrapper: $('#fsCoverWrapper'),
};

// ============================================
// HELPERS
// ============================================

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============================================
// RENDER FUNCTIONS
// ============================================

function renderQuickPlayGrid() {
  const items = ALBUMS.slice(0, 6);
  dom.quickPlayGrid.innerHTML = items
    .map(
      (album, i) => `
    <div class="quick-play-card" data-album-id="${album.id}" style="animation-delay: ${i * 0.05}s">
      <div class="qp-cover" style="background: ${album.gradient};"></div>
      <span class="qp-title">${album.title}</span>
      <button class="qp-play-btn" aria-label="Play ${album.title}">
        <i class="fas fa-play"></i>
      </button>
    </div>
  `
    )
    .join('');
}

function renderCardGrid(container, albums) {
  container.innerHTML = albums
    .map(
      (album, i) => `
    <div class="album-card" data-album-id="${album.id}" style="animation-delay: ${i * 0.06}s">
      <div class="card-cover">
        <div class="card-cover-art" style="background: ${album.gradient};"></div>
        <button class="card-play-btn" aria-label="Play ${album.title}">
          <i class="fas fa-play"></i>
        </button>
      </div>
      <div class="card-title">${album.title}</div>
      <div class="card-subtitle">${album.artist} · ${album.type}</div>
    </div>
  `
    )
    .join('');
}

function renderLibrary() {
  dom.libraryList.innerHTML = ALBUMS.map(
    (album, i) => `
    <div class="library-item" data-album-id="${album.id}" style="animation-delay: ${i * 0.04}s">
      <div class="library-item-cover" style="background: ${album.gradient}; border-radius: 6px;"></div>
      <div class="library-item-info">
        <div class="library-item-title">${album.title}</div>
        <div class="library-item-meta">${album.type} · ${album.artist}</div>
      </div>
    </div>
  `
  ).join('');
}

function populateAll() {
  // Set greeting
  const heroTitle = $('.hero-title');
  if (heroTitle) heroTitle.textContent = getGreeting();

  // Quick play
  renderQuickPlayGrid();

  // Featured — first 6
  renderCardGrid(dom.featuredGrid, ALBUMS.slice(0, 6));

  // Recently played — shuffled 6
  renderCardGrid(dom.recentGrid, shuffleArray(ALBUMS).slice(0, 6));

  // Made for you — last 6
  renderCardGrid(dom.madeForYouGrid, shuffleArray(ALBUMS).slice(0, 6));

  // Library
  renderLibrary();
}

// ============================================
// PLAYBACK ENGINE (Simulated)
// ============================================

function playSong(album, songIndex = 0) {
  state.currentAlbum = album;
  state.currentSongIndex = songIndex;

  const song = album.songs[songIndex];
  state.duration = song.duration;
  state.currentTime = 0;

  // Update player UI
  dom.playerTitle.textContent = song.title;
  dom.playerArtist.textContent = album.artist;
  dom.playerCoverArt.style.background = album.gradient;
  dom.timeTotal.textContent = formatTime(song.duration);
  dom.timeCurrent.textContent = '0:00';
  dom.progressFill.style.width = '0%';

  // Update Fullscreen UI
  if (dom.fsTitle) {
    dom.fsTitle.textContent = song.title;
    dom.fsArtist.textContent = album.artist;
    dom.fsCoverArt.style.background = album.gradient;
    dom.fsBackground.style.background = album.gradient;
    dom.fsTimeTotal.textContent = formatTime(song.duration);
  }

  // Reset like state for new song
  state.isLiked = false;
  dom.playerLikeBtn.classList.remove('liked');
  dom.playerLikeBtn.innerHTML = '<i class="far fa-heart"></i>';

  // Start playing
  setPlayState(true);
}

function setPlayState(playing) {
  state.isPlaying = playing;

  if (playing) {
    dom.playIcon.classList.remove('fa-play');
    dom.playIcon.classList.add('fa-pause');
    dom.playPauseBtn.classList.add('paused');
    dom.playerCover.classList.add('playing');
    if (dom.fsPlayIcon) {
      dom.fsPlayIcon.classList.remove('fa-play');
      dom.fsPlayIcon.classList.add('fa-pause');
      dom.fsCoverWrapper.classList.add('playing');
    }
    startProgressTimer();
  } else {
    dom.playIcon.classList.remove('fa-pause');
    dom.playIcon.classList.add('fa-play');
    dom.playPauseBtn.classList.remove('paused');
    dom.playerCover.classList.remove('playing');
    if (dom.fsPlayIcon) {
      dom.fsPlayIcon.classList.remove('fa-pause');
      dom.fsPlayIcon.classList.add('fa-play');
      dom.fsCoverWrapper.classList.remove('playing');
    }
    stopProgressTimer();
  }
}

function startProgressTimer() {
  stopProgressTimer();
  state.progressInterval = setInterval(() => {
    if (state.currentTime >= state.duration) {
      // Song ended
      handleNext();
      return;
    }
    state.currentTime += 0.25;
    updateProgressUI();
  }, 250);
}

function stopProgressTimer() {
  if (state.progressInterval) {
    clearInterval(state.progressInterval);
    state.progressInterval = null;
  }
}

function updateProgressUI() {
  const pct = (state.currentTime / state.duration) * 100;
  dom.progressFill.style.width = `${pct}%`;
  dom.timeCurrent.textContent = formatTime(state.currentTime);

  if (dom.fsProgressFill) {
    dom.fsProgressFill.style.width = `${pct}%`;
    dom.fsTimeCurrent.textContent = formatTime(state.currentTime);
  }
}

function handlePlayPause() {
  if (!state.currentAlbum) {
    // Nothing loaded, play first album
    playSong(ALBUMS[0], 0);
    return;
  }
  setPlayState(!state.isPlaying);
}

function handleNext() {
  if (!state.currentAlbum) return;
  let nextIndex = state.currentSongIndex + 1;

  if (state.isShuffle) {
    nextIndex = Math.floor(Math.random() * state.currentAlbum.songs.length);
  }

  if (nextIndex >= state.currentAlbum.songs.length) {
    if (state.isRepeat) {
      nextIndex = 0;
    } else {
      // Move to next album
      const albumIdx = ALBUMS.findIndex((a) => a.id === state.currentAlbum.id);
      const nextAlbumIdx = (albumIdx + 1) % ALBUMS.length;
      playSong(ALBUMS[nextAlbumIdx], 0);
      return;
    }
  }
  playSong(state.currentAlbum, nextIndex);
}

function handlePrev() {
  if (!state.currentAlbum) return;

  // If more than 3 seconds in, restart song
  if (state.currentTime > 3) {
    state.currentTime = 0;
    updateProgressUI();
    return;
  }

  let prevIndex = state.currentSongIndex - 1;
  if (prevIndex < 0) {
    prevIndex = state.currentAlbum.songs.length - 1;
  }
  playSong(state.currentAlbum, prevIndex);
}

// ============================================
// PROGRESS BAR INTERACTION
// ============================================

function handleProgressClick(e) {
  if (!state.currentAlbum) return;
  const rect = dom.progressBar.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  state.currentTime = pct * state.duration;
  updateProgressUI();
}

let isDraggingProgress = false;

dom.progressBar.addEventListener('mousedown', (e) => {
  isDraggingProgress = true;
  handleProgressClick(e);
});

document.addEventListener('mousemove', (e) => {
  if (isDraggingProgress) handleProgressClick(e);
});

document.addEventListener('mouseup', () => {
  isDraggingProgress = false;
});

// Touch support for progress bar
dom.progressBar.addEventListener('touchstart', (e) => {
  isDraggingProgress = true;
  handleProgressClick(e.touches[0]);
});

document.addEventListener('touchmove', (e) => {
  if (isDraggingProgress) handleProgressClick(e.touches[0]);
});

document.addEventListener('touchend', () => {
  isDraggingProgress = false;
});

// ============================================
// VOLUME CONTROL
// ============================================

function updateVolumeUI() {
  const pct = state.isMuted ? 0 : state.volume * 100;
  dom.volumeFill.style.width = `${pct}%`;
  dom.volumeThumb.style.left = `${pct}%`;

  if (state.isMuted || state.volume === 0) {
    dom.volumeIcon.className = 'fas fa-volume-xmark';
  } else if (state.volume < 0.4) {
    dom.volumeIcon.className = 'fas fa-volume-low';
  } else {
    dom.volumeIcon.className = 'fas fa-volume-high';
  }
}

function handleVolumeClick(e) {
  const rect = dom.volumeBar.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  state.volume = pct;
  state.isMuted = false;
  updateVolumeUI();
}

let isDraggingVolume = false;

dom.volumeBar.addEventListener('mousedown', (e) => {
  isDraggingVolume = true;
  handleVolumeClick(e);
});

document.addEventListener('mousemove', (e) => {
  if (isDraggingVolume) handleVolumeClick(e);
});

document.addEventListener('mouseup', () => {
  isDraggingVolume = false;
});

dom.volumeBtn.addEventListener('click', () => {
  state.isMuted = !state.isMuted;
  updateVolumeUI();
});

// ============================================
// EVENT LISTENERS
// ============================================

// Play/Pause
dom.playPauseBtn.addEventListener('click', handlePlayPause);

// Prev / Next
dom.prevBtn.addEventListener('click', handlePrev);
dom.nextBtn.addEventListener('click', handleNext);

// Shuffle
dom.shuffleBtn.addEventListener('click', () => {
  state.isShuffle = !state.isShuffle;
  dom.shuffleBtn.classList.toggle('active', state.isShuffle);
});

// Repeat
dom.repeatBtn.addEventListener('click', () => {
  state.isRepeat = !state.isRepeat;
  dom.repeatBtn.classList.toggle('active', state.isRepeat);
});

// Like
dom.playerLikeBtn.addEventListener('click', () => {
  state.isLiked = !state.isLiked;
  dom.playerLikeBtn.classList.toggle('liked', state.isLiked);
  dom.playerLikeBtn.innerHTML = state.isLiked
    ? '<i class="fas fa-heart"></i>'
    : '<i class="far fa-heart"></i>';

  // Micro-animation
  dom.playerLikeBtn.style.transform = 'scale(1.3)';
  setTimeout(() => {
    dom.playerLikeBtn.style.transform = '';
  }, 200);
});

// Card clicks (delegated)
document.addEventListener('click', (e) => {
  const card = e.target.closest('[data-album-id]');
  if (!card) return;

  const albumId = parseInt(card.dataset.albumId, 10);
  const album = ALBUMS.find((a) => a.id === albumId);
  if (album) {
    playSong(album, 0);

    // Visual feedback ripple
    card.style.transform = 'scale(0.97)';
    setTimeout(() => {
      card.style.transform = '';
    }, 150);
  }
});

// ============================================
// NAVIGATION
// ============================================

function navigateTo(page) {
  state.currentPage = page;

  // Update nav items
  dom.navItems.forEach((item) => {
    item.classList.toggle('active', item.dataset.page === page);
  });

  // Toggle sections
  const homeSections = [dom.heroSection, dom.featuredSection, dom.recentSection, dom.madeForYouSection];
  
  if (page === 'home') {
    homeSections.forEach((s) => s.classList.remove('hidden'));
    dom.librarySection.classList.add('hidden');
    dom.searchArea.classList.add('hidden');
  } else if (page === 'search') {
    homeSections.forEach((s) => s.classList.remove('hidden'));
    dom.librarySection.classList.add('hidden');
    dom.searchArea.classList.remove('hidden');
    setTimeout(() => dom.searchInput.focus(), 100);
  } else if (page === 'library') {
    homeSections.forEach((s) => s.classList.add('hidden'));
    dom.librarySection.classList.remove('hidden');
    dom.searchArea.classList.add('hidden');
  }

  // Close mobile sidebar
  closeSidebar();
}

dom.navItems.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo(item.dataset.page);
  });
});

// ============================================
// SEARCH FILTERING
// ============================================

dom.searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();
  
  if (!query) {
    // Show default content
    renderCardGrid(dom.featuredGrid, ALBUMS.slice(0, 6));
    renderCardGrid(dom.recentGrid, shuffleArray(ALBUMS).slice(0, 6));
    renderCardGrid(dom.madeForYouGrid, shuffleArray(ALBUMS).slice(0, 6));
    
    // Update section headers
    dom.featuredSection.querySelector('h2').textContent = 'Featured Playlists';
    dom.recentSection.querySelector('h2').textContent = 'Recently Played';
    dom.madeForYouSection.querySelector('h2').textContent = 'Made For You';
    return;
  }
  
  const results = ALBUMS.filter(
    (a) =>
      a.title.toLowerCase().includes(query) ||
      a.artist.toLowerCase().includes(query) ||
      a.songs.some((s) => s.title.toLowerCase().includes(query))
  );
  
  // Update section headers for search
  dom.featuredSection.querySelector('h2').textContent = `Search Results (${results.length})`;
  dom.recentSection.querySelector('h2').textContent = 'Top Results';
  dom.madeForYouSection.querySelector('h2').textContent = 'Related';
  
  renderCardGrid(dom.featuredGrid, results.slice(0, 6));
  renderCardGrid(dom.recentGrid, results.slice(0, 4));
  renderCardGrid(dom.madeForYouGrid, shuffleArray(ALBUMS).slice(0, 4));
});

// ============================================
// MOBILE SIDEBAR
// ============================================

function openSidebar() {
  dom.sidebar.classList.add('open');
  dom.sidebarOverlay.classList.add('active');
  dom.hamburger.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  dom.sidebar.classList.remove('open');
  dom.sidebarOverlay.classList.remove('active');
  dom.hamburger.classList.remove('active');
  document.body.style.overflow = '';
}

dom.hamburger.addEventListener('click', () => {
  if (dom.sidebar.classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
});

dom.sidebarOverlay.addEventListener('click', closeSidebar);

// ============================================
// THEME TOGGLE
// ============================================

function toggleTheme() {
  state.isNeonTheme = !state.isNeonTheme;
  document.body.classList.toggle('neon-theme', state.isNeonTheme);

  // Save preference
  localStorage.setItem('spotifi-neon-theme', state.isNeonTheme ? '1' : '0');
}

dom.themeToggle.addEventListener('click', toggleTheme);
dom.themeToggleMobile.addEventListener('click', toggleTheme);

// Load saved theme
if (localStorage.getItem('spotifi-neon-theme') === '1') {
  state.isNeonTheme = true;
  document.body.classList.add('neon-theme');
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
  // Don't capture if typing in search
  if (e.target.tagName === 'INPUT') return;

  switch (e.code) {
    case 'Space':
      e.preventDefault();
      handlePlayPause();
      break;
    case 'ArrowRight':
      if (e.shiftKey) handleNext();
      else if (state.currentAlbum) {
        state.currentTime = Math.min(state.currentTime + 5, state.duration);
        updateProgressUI();
      }
      break;
    case 'ArrowLeft':
      if (e.shiftKey) handlePrev();
      else if (state.currentAlbum) {
        state.currentTime = Math.max(state.currentTime - 5, 0);
        updateProgressUI();
      }
      break;
    case 'KeyM':
      state.isMuted = !state.isMuted;
      updateVolumeUI();
      break;
    case 'KeyS':
      state.isShuffle = !state.isShuffle;
      dom.shuffleBtn.classList.toggle('active', state.isShuffle);
      break;
    case 'KeyR':
      state.isRepeat = !state.isRepeat;
      dom.repeatBtn.classList.toggle('active', state.isRepeat);
      break;
  }
});

// ============================================
// LIBRARY FILTER CHIPS
// ============================================

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

// ============================================
// FULLSCREEN MODE
// ============================================

function toggleFullscreen() {
  dom.fullscreenOverlay.classList.toggle('active');
}

dom.fullscreenBtn.addEventListener('click', toggleFullscreen);
dom.fsCloseBtn.addEventListener('click', toggleFullscreen);
dom.fsPlayPauseBtn.addEventListener('click', handlePlayPause);
dom.fsNextBtn.addEventListener('click', handleNext);
dom.fsPrevBtn.addEventListener('click', handlePrev);

// Syncing FS progress
dom.fsProgressBar.addEventListener('mousedown', (e) => {
  if (!state.currentAlbum) return;
  const rect = dom.fsProgressBar.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  state.currentTime = pct * state.duration;
  updateProgressUI();
});

// ============================================
// MOUSE REACTIVE CARDS
// ============================================

document.addEventListener('mousemove', (e) => {
  const cards = $$('.album-card');
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouseX', `${x}px`);
    card.style.setProperty('--mouseY', `${y}px`);
  });
});

// ============================================
// INIT
// ============================================

populateAll();
updateVolumeUI();

console.log(
  '%c🎵 Spotifi — Premium Music Player',
  'color: #1ed760; font-size: 18px; font-weight: bold;'
);
console.log(
  '%cKeyboard: Space=Play/Pause, ←→=Seek, Shift+←→=Prev/Next, M=Mute, S=Shuffle, R=Repeat',
  'color: #aaa; font-size: 12px;'
);
