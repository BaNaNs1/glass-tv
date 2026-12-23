/*
 * app.js - Glass TV custom launcher for Glasshouse (webOS 3.x+ / Chromium 38+)
 *
 * Uses only documented window.Glasshouse v3 APIs on the TV.
 * Automatically activates a realistic desktop preview mock ONLY when
 * window.Glasshouse is undefined (for local computer preview & testing).
 */
(function () {
  'use strict';

  var PREFS_KEY = 'glasstv_prefs_v3';
  var PREFS_V2_KEY = 'glasstv_prefs_v2';
  var PREFS_V1_KEY = 'glasstv_prefs_v1';
  var RECENTS_KEY = 'glasstv_recents_v1';

  var WALLPAPERS = [
    { id: 'fjord',         name: 'Fjord Twilight',   url: 'assets/wallpapers/1080p/fjord.jpg',         thumb: 'assets/wallpapers/thumbs/fjord.jpg' },
    { id: 'california',    name: 'Big Sur Coast',    url: 'assets/wallpapers/1080p/california.jpg',    thumb: 'assets/wallpapers/thumbs/california.jpg' },
    { id: 'aurora',        name: 'Iceland Aurora',   url: 'assets/wallpapers/1080p/aurora.jpg',        thumb: 'assets/wallpapers/thumbs/aurora.jpg' },
    { id: 'ocean',         name: 'Deep Ocean',       url: 'assets/wallpapers/1080p/ocean.jpg',         thumb: 'assets/wallpapers/thumbs/ocean.jpg' },
    { id: 'alps',          name: 'Alpine Dawn',      url: 'assets/wallpapers/1080p/alps.jpg',          thumb: 'assets/wallpapers/thumbs/alps.jpg' },
    { id: 'sahara',        name: 'Sahara Dunes',     url: 'assets/wallpapers/1080p/sahara.jpg',        thumb: 'assets/wallpapers/thumbs/sahara.jpg' },
    { id: 'milkyway',      name: 'Milky Way',        url: 'assets/wallpapers/1080p/milkyway.jpg',      thumb: 'assets/wallpapers/thumbs/milkyway.jpg' },
    { id: 'city_skyline1', name: 'City Skyline',     url: 'assets/wallpapers/1080p/city_skyline1.jpg', thumb: 'assets/wallpapers/thumbs/city_skyline1.jpg' },
    { id: 'pine_forest',   name: 'Pine Forest',      url: 'assets/wallpapers/1080p/pine_forest.jpg',   thumb: 'assets/wallpapers/thumbs/pine_forest.jpg' },
    { id: 'starry_sky',    name: 'Starry Sky',       url: 'assets/wallpapers/1080p/starry_sky.jpg',    thumb: 'assets/wallpapers/thumbs/starry_sky.jpg' },
    { id: 'tiger',         name: 'Bengal Tiger',     url: 'assets/wallpapers/1080p/tiger.jpg',         thumb: 'assets/wallpapers/thumbs/tiger.jpg' },
    { id: 'winter_road',   name: 'Winter Road',      url: 'assets/wallpapers/1080p/winter_road.jpg',   thumb: 'assets/wallpapers/thumbs/winter_road.jpg' },
    { id: 'yosemite',      name: 'Yosemite Valley',  url: 'assets/wallpapers/1080p/yosemite.jpg',      thumb: 'assets/wallpapers/thumbs/yosemite.jpg' },
    { id: 'peaks',         name: 'Mountain Peaks',   url: 'assets/wallpapers/1080p/peaks.jpg',         thumb: 'assets/wallpapers/thumbs/peaks.jpg' },
    { id: 'shore',         name: 'Tropical Shore',   url: 'assets/wallpapers/1080p/shore.jpg',         thumb: 'assets/wallpapers/thumbs/shore.jpg' },
    { id: 'highlands',     name: 'Misty Highlands',  url: 'assets/wallpapers/1080p/highlands.jpg',     thumb: 'assets/wallpapers/thumbs/highlands.jpg' },
    { id: 'plain',         name: 'OLED Midnight',    url: '',                                    thumb: '' },
    { id: 'custom',        name: 'Custom Upload',    url: 'assets/wallpapers/custom.jpg',        thumb: 'assets/wallpapers/custom.jpg' },
    { id: 'customurl',     name: 'Custom Direct Image', url: '',                                 thumb: '' }
  ];

  var THEMES = [
    { id: 'liquid',   name: 'Liquid Glass',   swatch: '#7cc4ff', desc: 'Classic sapphire tvOS 26 optical glass',       bg: 'linear-gradient(145deg,#1d355e,#0a1326)', bar: 'rgba(124,186,255,0.28)', dock: 'rgba(190,222,255,0.20)' },
    { id: 'lava',     name: 'Liquid Lava',    swatch: '#ff7849', desc: 'Warm volcanic amber & dark obsidian glass',    bg: 'linear-gradient(145deg,#4f1d14,#140809)', bar: 'rgba(255,140,86,0.28)',  dock: 'rgba(255,164,118,0.18)' },
    { id: 'crystal',  name: 'Crystal Clear',  swatch: '#e2f2ff', desc: 'Bright icy frosted glass with high sheen',     bg: 'linear-gradient(145deg,#33496b,#152038)', bar: 'rgba(255,255,255,0.34)', dock: 'rgba(230,242,255,0.28)' },
    { id: 'aurora',   name: 'Aurora Glass',   swatch: '#2dd4bf', desc: 'Northern lights emerald-teal glass finish',    bg: 'linear-gradient(145deg,#134e4a,#081d26)', bar: 'rgba(45,212,191,0.32)',  dock: 'rgba(94,234,212,0.22)' },
    { id: 'midnight', name: 'Midnight Indigo',swatch: '#818cf8', desc: 'Deep cinema royal indigo studio glass',        bg: 'linear-gradient(145deg,#25286e,#0b0d24)', bar: 'rgba(129,140,248,0.32)', dock: 'rgba(165,180,252,0.22)' },
    { id: 'rose',      name: 'Rose Quartz',    swatch: '#ff56b2', desc: '', bg: 'linear-gradient(145deg,#8a1f64,#2a0928)', bar: 'rgba(255,102,196,0.44)', dock: 'rgba(255,134,210,0.32)' },
    { id: 'darkglass', name: 'Dark Glass',     swatch: '#525b70', desc: '', bg: 'linear-gradient(145deg,#181c24,#080a0f)', bar: 'rgba(255,255,255,0.16)', dock: 'rgba(255,255,255,0.10)' },
    { id: 'oled',      name: 'OLED Dark',      swatch: '#3b4458', desc: '', bg: 'linear-gradient(145deg,#14171f,#000000)', bar: 'rgba(255,255,255,0.16)', dock: 'rgba(255,255,255,0.10)' }
  ];

  var TILE_STYLES = [
    { id: 'branded', name: 'Curated',     desc: 'Full brand colors & vector logos' },
    { id: 'clear',   name: 'Clear Glass', desc: 'Nearly transparent frosted glass' },
    { id: 'tinted',  name: 'Theme Tint',  desc: 'Tinted with active Glass Style' },
    { id: 'native',  name: 'Native',      desc: 'TV native icons with smart shade' }
  ];

  var IDLE_DIM_MINS = [0, 5, 10, 15, 30];
  var SCENIC_MODE_SECS = [0, 30, 60, 180, 300, 600, 900, 1200, 1800];

  var KEY_LAYERS = {
    lower: [
      '1234567890'.split(''),
      'qwertyuiop'.split(''),
      'asdfghjkl'.split(''),
      ['Shift'].concat('zxcvbnm'.split(''), ['Delete']),
      ['Sym', '@', 'Space', '.', 'Clear', 'Done']
    ],
    upper: [
      '1234567890'.split(''),
      'QWERTYUIOP'.split(''),
      'ASDFGHJKL'.split(''),
      ['Shift'].concat('ZXCVBNM'.split(''), ['Delete']),
      ['Sym', '@', 'Space', '.', 'Clear', 'Done']
    ],
    sym: [
      '1234567890'.split(''),
      '-/:;()$&@"'.split(''),
      '[]{}#%^*+='.split(''),
      ['Abc'].concat('_\\|~<>!?'.split(''), ['Delete']),
      ['Abc', ',', 'Space', '.', 'Clear', 'Done']
    ]
  };
  var searchLayer = 'lower';
  function keyRows() { return KEY_LAYERS[searchLayer]; }
  var KEY_ICONS = {
    Delete: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/></svg>',
    Shift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l8 9h-5v7H9v-7H4z"/></svg>'
  };
  function searchKeyClass(k) {
    if (k === 'Space') return ' space';
    if (k === 'Delete' || k === 'Shift') return ' mid' + (k === 'Shift' && searchLayer === 'upper' ? ' active' : '');
    if (k === 'Clear' || k === 'Done' || k === 'Sym' || k === 'Abc') return ' wide' + (k === 'Done' ? ' go' : '');
    return '';
  }
  function searchKeyLabel(k) {
    if (KEY_ICONS[k]) return KEY_ICONS[k];
    if (k === 'Sym') return '123 #+=';
    if (k === 'Space') return 'space';
    return esc(k);
  }

  // ------------------------------------------------------------------
  // Desktop Preview Mock (never runs when Glasshouse injects home-kit.js)
  // ------------------------------------------------------------------
  function installPreviewMock() {
    window.__GLASSHOUSE_PREVIEW__ = true;

    var MOCK_APPS = [
      { id: 'netflix', title: 'Netflix', icon: null, hidden: false, folder: false },
      { id: 'amazon', title: 'Prime Video', icon: null, hidden: false, folder: false },
      { id: 'com.disney.disneyplus-prod', title: 'Disney+', icon: null, hidden: false, folder: false },
      { id: 'youtube.leanback.v4', title: 'YouTube', icon: null, hidden: false, folder: false },
      { id: 'com.apple.appletv', title: 'Apple TV', icon: null, hidden: false, folder: false },
      { id: 'hulu', title: 'Hulu', icon: null, hidden: false, folder: false },
      { id: 'com.wbd.stream', title: 'HBO Max', icon: null, hidden: false, folder: false },
      { id: 'com.crunchyroll.webapp', title: 'Crunchyroll', icon: null, hidden: false, folder: false },
      { id: 'com.peacock.tv', title: 'Peacock', icon: null, hidden: false, folder: false },
      { id: 'cdp-30', title: 'Plex', icon: null, hidden: false, folder: false },
      { id: 'spotify-beehive', title: 'Spotify', icon: null, hidden: false, folder: false },
      { id: 'tv.twitch.tv.starshot.lg', title: 'Twitch', icon: null, hidden: false, folder: false },
      { id: 'org.jellyfin.webos', title: 'Jellyfin', icon: null, hidden: false, folder: false },
      { id: 'org.moonfin.webos', title: 'Moonfin', icon: null, hidden: false, folder: false },
      { id: 'org.litefin.webos', title: 'Litefin', icon: null, hidden: false, folder: false },
      { id: 'com.cbs.app', title: 'Paramount+', icon: null, hidden: false, folder: false },
      { id: 'com.webos.app.mediadiscovery', title: 'Media Player', icon: null, hidden: false, folder: false },
      { id: 'com.webos.app.browser', title: 'Web Browser', icon: null, hidden: false, folder: false },
      { id: 'org.webosbrew.hbchannel', title: 'Homebrew Channel', icon: makeBadgeDataUri('HB', '#192a4d', '#58b4ff'), hidden: false, folder: true },
      { id: 'com.webos.app.igallery', title: 'Photo & Video', icon: null, hidden: false, folder: true }
    ];

    var MOCK_INPUTS = [
      { id: 'com.webos.app.hdmi1', title: 'Xbox Series X', port: 1, tuner: false, unused: false, hidden: false },
      { id: 'com.webos.app.hdmi2', title: 'HDMI 2', port: 2, tuner: false, unused: true, hidden: false },
      { id: 'com.webos.app.hdmi3', title: 'Mac Studio PC', port: 3, tuner: false, unused: false, hidden: false },
      { id: 'com.webos.app.hdmi4', title: 'PlayStation 5', port: 4, tuner: false, unused: false, hidden: false },
      { id: 'com.webos.app.livetv', title: 'Live TV', port: 0, tuner: true, unused: false, hidden: false }
    ];

    var MOCK_CHANNELS = [
      { id: 'ch-1', number: '1', title: 'BBC One HD', radio: false },
      { id: 'ch-2', number: '2', title: 'BBC Two HD', radio: false },
      { id: 'ch-4', number: '4', title: 'Channel 4 HD', radio: false }
    ];

    var mockEntities = [
      { id: 'light.living_room', name: 'Living Room', domain: 'light', state: 'on', active: true, valueText: '78%', subText: 'Ceiling', adjustable: true, readOnly: false, pct: 78 },
      { id: 'light.bias_strip', name: 'TV Bias Light', domain: 'light', state: 'on', active: true, valueText: '45%', subText: 'Ambient', adjustable: true, readOnly: false, pct: 45 },
      { id: 'climate.lounge', name: 'Thermostat', domain: 'climate', state: 'heat', active: true, valueText: '21°C', subText: 'Target 21°C', adjustable: true, readOnly: false, currentTemp: 20.5, targetTemp: 21, tempUnit: '°C', minTemp: 15, maxTemp: 26, step: 0.5, hasTemp: true },
      { id: 'switch.soundbar', name: 'Audio Amp', domain: 'switch', state: 'off', active: false, valueText: 'Off', subText: 'Media', adjustable: false, readOnly: false }
    ];

    function makeBadgeDataUri(text, bg, fg) {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="130" height="130" viewBox="0 0 130 130">' +
        '<rect width="130" height="130" rx="28" fill="' + bg + '"/>' +
        '<text x="65" y="79" text-anchor="middle" fill="' + fg + '" font-family="Arial,sans-serif" font-size="46" font-weight="700">' + text + '</text>' +
        '</svg>';
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }

    function readLocalStore() {
      try {
        var raw = localStorage.getItem('glasstv_preview_store_v1');
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    }

    function writeLocalStore(obj) {
      try {
        localStorage.setItem('glasstv_preview_store_v1', JSON.stringify(obj));
      } catch (e) {}
    }

    var mockWheelFn = null;
    window.addEventListener('wheel', function (e) {
      if (!mockWheelFn || covered || document.hidden) return;
      var delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!delta) return;
      e.preventDefault();
      mockWheelFn(delta > 0 ? 1 : -1, 'horizontal');
    }, false);

    window.Glasshouse = {
      version: 4,
      _isMock: true,
      onWheel: function (fn) {
        mockWheelFn = typeof fn === 'function' ? fn : null;
      },
      catalogue: function (cb) {
        setTimeout(function () {
          cb(null, { apps: MOCK_APPS.slice(), inputs: MOCK_INPUTS.slice() });
        }, 15);
      },
      channels: function (cb) {
        setTimeout(function () { cb(null, MOCK_CHANNELS.slice()); }, 15);
      },
      open: function (kind, id, cb) {
        var label = id;
        var found = arrFind(MOCK_APPS.concat(MOCK_INPUTS).concat(MOCK_CHANNELS), function (x) { return x.id === id; });
        if (found) label = found.title;
        toast('Preview mode — would open ' + label + ' (' + kind + ') on TV');
        if (cb) cb(null);
      },
      lgHome: function (cb) {
        toast('Preview mode — would return to LG Home on TV');
        if (cb) cb(null);
      },
      iconUrl: function (appId) { return ''; },
      onCovered: function () {},
      isCovered: function () { return false; },
      onChanged: function () {},
      onHome: function () {},
      weather: function (cb) {
        setTimeout(function () {
          cb(null, { condition: 'Clear', temp: 21, city: 'Cupertino' });
        }, 15);
      },
      ha: {
        entities: function (cb) {
          setTimeout(function () { cb(null, JSON.parse(JSON.stringify(mockEntities))); }, 20);
        },
        act: function (id, action, value, cb) {
          if (typeof action === 'function') { cb = action; action = 'toggle'; value = undefined; }
          else if (typeof value === 'function') { cb = value; value = undefined; }
          mockEntities = mockEntities.map(function (ent) {
            if (ent.id !== id) return ent;
            var copy = extend({}, ent);
            if (action === 'toggle') {
              copy.active = !copy.active;
              copy.state = copy.active ? 'on' : 'off';
              copy.valueText = copy.active ? (copy.pct !== undefined ? copy.pct + '%' : 'On') : 'Off';
            } else if ((action === 'set_pct' || action === 'brightness') && typeof value === 'number') {
              copy.pct = Math.max(0, Math.min(100, Math.round(value)));
              copy.active = copy.pct > 0;
              copy.state = copy.active ? 'on' : 'off';
              copy.valueText = copy.active ? copy.pct + '%' : 'Off';
            } else if ((action === 'set_rgb' || action === 'color') && Array.isArray(value)) {
              copy.active = true;
              copy.state = 'on';
              copy.rgb = value;
            } else if ((action === 'set_temp' || action === 'temperature') && typeof copy.targetTemp === 'number') {
              copy.targetTemp = Math.max(copy.minTemp || 10, Math.min(copy.maxTemp || 30, Number(value)));
              copy.valueText = copy.targetTemp + (copy.tempUnit || '°');
              copy.subText = 'Target ' + copy.valueText;
            } else if (action === 'step_pct' && typeof copy.pct === 'number') {
              copy.pct = Math.max(0, Math.min(100, copy.pct + Number(value || 0)));
              copy.active = copy.pct > 0;
              copy.state = copy.active ? 'on' : 'off';
              copy.valueText = copy.active ? copy.pct + '%' : 'Off';
            } else if (action === 'set_temp' && typeof copy.targetTemp === 'number') {
              copy.targetTemp = Math.max(copy.minTemp || 10, Math.min(copy.maxTemp || 30, Number(value)));
              copy.valueText = copy.targetTemp + (copy.tempUnit || '°');
              copy.subText = 'Target ' + copy.valueText;
            }
            return copy;
          });
          if (cb) cb(null, { ok: true });
        },
        openBar: function (cb) {
          toast('Preview mode — would open Glasshouse HA Bar');
          if (cb) cb(null);
        }
      },
      storage: {
        get: function (key, cb) {
          var all = readLocalStore();
          cb(null, all[key]);
        },
        set: function (key, value, cb) {
          var all = readLocalStore();
          if (value === null || value === undefined) delete all[key];
          else all[key] = JSON.parse(JSON.stringify(value));
          writeLocalStore(all);
          if (cb) cb(null);
        },
        all: function (cb) {
          cb(null, readLocalStore());
        },
        onChange: function () {}
      }
    };
  }

  if (typeof window.Glasshouse === 'undefined') {
    installPreviewMock();
  }

  // ------------------------------------------------------------------
  // DOM Helpers & State
  // ------------------------------------------------------------------
  function $(id) { return document.getElementById(id); }
  function text(el, s) { if (el) el.textContent = s || ''; }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function extend(target) {
    var out = target || {};
    for (var i = 1; i < arguments.length; i++) {
      var src = arguments[i];
      if (!src) continue;
      for (var k in src) {
        if (Object.prototype.hasOwnProperty.call(src, k)) out[k] = src[k];
      }
    }
    return out;
  }
  function arrFind(arr, fn) {
    if (!arr) return undefined;
    for (var i = 0; i < arr.length; i++) {
      if (fn(arr[i], i, arr)) return arr[i];
    }
    return undefined;
  }
  function arrFindIndex(arr, fn) {
    if (!arr) return -1;
    for (var i = 0; i < arr.length; i++) {
      if (fn(arr[i], i, arr)) return i;
    }
    return -1;
  }
  function closestId(el, id) {
    var cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.id === id) return cur;
      cur = cur.parentNode;
    }
    return null;
  }
  function lockStageScroll() {
    var stage = $('stage');
    var inner = $('stageInner');
    if (stage && (stage.scrollLeft || stage.scrollTop)) {
      stage.scrollLeft = 0;
      stage.scrollTop = 0;
    }
    if (inner && (inner.scrollLeft || inner.scrollTop)) {
      inner.scrollLeft = 0;
      inner.scrollTop = 0;
    }
  }
  function blurActive() {
    try {
      if (document.activeElement && document.activeElement !== document.body && document.activeElement.blur) {
        document.activeElement.blur();
      }
    } catch (e) {}
    lockStageScroll();
  }

  var APP_GROUPS = {
    jellyfin: ['jellyfin', 'moonfin', 'litefin']
  };

  var COLOR_PRESETS = [
    { name: 'Red',        rgb: [255, 59, 48],   hex: '#ff3b30', ring: 1, idx: 0 },
    { name: 'Orange',     rgb: [255, 136, 0],   hex: '#ff8800', ring: 1, idx: 1 },
    { name: 'Amber',      rgb: [255, 196, 36],  hex: '#ffc424', ring: 1, idx: 2 },
    { name: 'Yellow',     rgb: [255, 234, 64],  hex: '#ffea40', ring: 1, idx: 3 },
    { name: 'Lime',       rgb: [132, 232, 56],  hex: '#84e838', ring: 1, idx: 4 },
    { name: 'Emerald',    rgb: [40, 214, 128],  hex: '#28d680', ring: 1, idx: 5 },
    { name: 'Cyan',       rgb: [36, 212, 245],  hex: '#24d4f5', ring: 1, idx: 6 },
    { name: 'Sky Blue',   rgb: [46, 138, 255],  hex: '#2e8aff', ring: 1, idx: 7 },
    { name: 'Indigo',     rgb: [94, 92, 255],   hex: '#5e5cff', ring: 1, idx: 8 },
    { name: 'Violet',     rgb: [176, 82, 255],  hex: '#b052ff', ring: 1, idx: 9 },
    { name: 'Magenta',    rgb: [255, 58, 178],  hex: '#ff3ab2', ring: 1, idx: 10 },
    { name: 'Coral',      rgb: [255, 96, 108],  hex: '#ff606c', ring: 1, idx: 11 },
    { name: 'Warm White', rgb: [255, 214, 150], hex: '#ffd696', ring: 0, idx: 0 },
    { name: 'Cool White', rgb: [232, 244, 255], hex: '#e8f4ff', ring: 0, idx: 1 }
  ];

  var INPUT_COLOR_PRESETS = [
    { id: '',        name: 'Default',  bg: '' },
    { id: 'ocean',   name: 'Ocean',    bg: 'linear-gradient(145deg, #1668b8, #082b54)' },
    { id: 'emerald', name: 'Emerald',  bg: 'linear-gradient(145deg, #178a46, #083d1d)' },
    { id: 'crimson', name: 'Crimson',  bg: 'linear-gradient(145deg, #b81d2c, #4d0a12)' },
    { id: 'lava',    name: 'Lava',     bg: 'linear-gradient(145deg, #a84212, #451605)' },
    { id: 'purple',  name: 'Purple',   bg: 'linear-gradient(145deg, #6b35c4, #2b1259)' },
    { id: 'gold',    name: 'Gold',     bg: 'linear-gradient(145deg, #b87c14, #4d3006)' },
    { id: 'obsidian',name: 'Obsidian', bg: 'linear-gradient(145deg, #2b303c, #101318)' }
  ];

  var HA_MODES = [
    { id: 'left',  name: 'Top Left',   desc: 'Left pill & dropdown' },
    { id: 'right', name: 'Top Right',  desc: 'Right bulb & drawer' },
    { id: 'tiles', name: 'Home Tiles', desc: 'Tiles on Home & Dock' },
    { id: 'dock',  name: 'Under Dock', desc: 'Bar below Top 6 Dock' },
    { id: 'off',   name: 'Hidden',     desc: 'No lights button' }
  ];

  var WALL_ROTATE_INTERVALS = [0, 5, 10, 15, 30, 60];

  var prefs = {
    theme: 'liquid',
    wallpaper: 2,
    wallRotateMin: 0,
    showMetrics: false,
    metricsMode: 'off',
    metricsPos: 'left',
    mediaWidgetEnabled: false,
    mediaWidgetPos: 'right',
    mediaWidgetEntity: '',
    mediaWidgetCoverEntity: '',
    debugMode: false,
    nativeKeyboard: false,
    iconStyle: 'branded',
    clock24: true,
    clockMode: '24h',
    showWeather: true,
    weatherSource: 'glasshouse',
    weatherCity: '',
    weatherUnit: 'auto',
    showDate: true,
    customWallpaperUrl: '',
    livePreview: true,
    customUploadSig: '',
    jellyfinUrl: '',
    jellyfinApiKey: '',
    jellyfinUser: '',
    jellyfinKeepShelf: false,
    jfEnabled: true,
    jfContentType: 'both',
    jfShowDesc: true,
    jfTitleCount: 5,
    jfAutoSec: 30,
    jfPillOpacity: 0,
    jfPillIncludeTitle: false,
    jfEyebrowMode: 'off',
    scenicKeepTopShelf: false,
    sounds: false,
    showTips: false,
    hideAppNames: false,
    dockGlassFx: true,
    dockGlassLevel: 'high',
    animSpeed: 'normal',
    startupTab: 0,
    hideUnusedInputs: false,
    pixelShift: true,
    idleDimMin: 0,
    scenicModeSec: 300,
    scenicHeaderOpacity: 20,
    scenicHideHeader: 'none',
    scenicHideDate: false,
    scenicHideClock: false,
    scenicHideWeather: false,
    scenicDockOpacity: 20,
    scenicAnimSpeed: 'slow',
    scenicWallRotateMin: 0,
    haMode: 'left',
    tileOpacity: 100,
    tileGloss: 55,
    dockOpacity: 22,
    tileRadius: 24,
    nightMode: { enabled: false, start: 22, end: 7 },
    appOrder: [],
    hiddenAppIds: [],
    homeHiddenAppIds: [],
    hiddenHaIds: [],
    inputOrder: [],
    haOrder: [],
    ccOrder: [],
    haColors: {},
    groupChoice: {},
    groupAppearance: {},
    customGroups: [],
    inputColors: {},
    favoriteChannels: []
  };

  var allApps = [];
  var mainApps = [];
  var folderApps = [];
  var allInputs = [];
  var allChannels = [];
  var recentIds = [];
  var view = [];

  var CTRL_NAV = 9;
  var tab = 0;         // 0=Home, 1=Apps, 2=Inputs, 3=Search
  var page = 0;
  var zone = 'grid';   // 'grid' | 'nav' | 'shows' | 'hadock'
  var index = 0;
  var lastGrid = 0;
  var nav = 1;         // 0=#haBtn, 1..vis.length=visible tabs, CTRL_NAV=#controlBtn
  var wheelDirection = 'vertical';
  var lastWheelAt = 0;

  var panelMode = '';  // '' | 'controls' | 'recents'
  var panelIndex = 0;
  var panelList = [];
  var panelFocusEl = null;

  var focusedTileEl = null;
  var focusedTabEl = null;
  var navAutoSwitchTimer = null;
  var tabDomCache = [null, null, null];
  var tabSlideFlip = false;
  var selectedTabEl = null;
  var lastHaFocus = false;
  var lastCtrlFocus = false;
  var lastLensZone = '';
  var lastLensTab = -1;
  var lastLensNav = -1;
  var lastStageCls = '';
  var lastGridY = null;
  var lastBadge = '';
  function activeGridEl() {
    return $('grid' + tab) || $('grid0');
  }
  function setActiveTabGrid(activeTab) {
    for (var ti = 0; ti < 3; ti++) {
      var tg = $('grid' + ti);
      if (tg) tg.classList.toggle('active', ti === activeTab);
    }
  }
  var cachedInputHdrs = null;
  var cachedTileTops = null;
  var sharedChargeSvg = null;
  function attachChargeSvg(tileEl) {
    if (!tileEl) return;
    var art = tileEl.querySelector('.art');
    if (!art) return;
    if (!sharedChargeSvg) {
      sharedChargeSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      sharedChargeSvg.setAttribute('class', 'charge-svg');
      sharedChargeSvg.setAttribute('viewBox', '0 0 268 160');
      sharedChargeSvg.setAttribute('aria-hidden', 'true');
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('pathLength', '100');
      path.setAttribute('d', 'M 134 157 H 29 A 26 26 0 0 1 3 131 V 29 A 26 26 0 0 1 29 3 H 239 A 26 26 0 0 1 265 29 V 131 A 26 26 0 0 1 239 157 Z');
      sharedChargeSvg.appendChild(path);
    }
    if (sharedChargeSvg.parentNode !== art) {
      art.appendChild(sharedChargeSvg);
    }
  }
  function detachChargeSvg() {
    if (sharedChargeSvg && sharedChargeSvg.parentNode) {
      sharedChargeSvg.parentNode.removeChild(sharedChargeSvg);
    }
  }

  var haOpening = false;
  var haDrawerOpen = false;
  var allHaEntities = [];
  var haEntities = [];
  var haEntitiesLoaded = false;
  var haEntitiesLoading = false;
  var haLoadGuardTimer = null;
  var haIndex = 0;
  var haFocusEl = null;

  var wallModalOpen = false;
  var wallModalIndex = 0;
  var wallModalBuilt = false;
  var wallRotateFocused = false;
  var wallVisibleList = [];
  var wallRotateTimer = null;
  var wallFocusEl = null;
  var wallActiveEl = null;

  var haModeModalOpen = false;
  var haModeModalIdx = 0;
  var haModeModalRow = 0;
  var haSubIndex = 0;
  var haSubFocusEl = null;
  var haSubArrangeMode = false;
  var haSubArrangeId = '';
  var haSubOriginOrder = [];
  var haLastKelvin = Object.create(null);
  var metricsModalOpen = false;
  var metricsModalRow = 0;
  var metricsModalIdx = 0;
  var widgetsModalOpen = false;
  var widgetsModalIdx = 0;
  var mediaModalOpen = false;
  var mediaModalRow = 0;
  var mediaModalIdx = 0;
  var mediaFocusIdx = 1;
  var mediaTickTimer = null;
  var hideHaModalOpen = false;
  var hideHaIdx = 0;
  var mergeFocusSec = 0;
  var frameModeActive = false;
  var debugRafId = 0;
  var debugLastKey = 0;
  var debugFps = 0;
  var debugFrameMs = 0;

  var advModalOpen = false;
  var advModalIdx = 0;
  var tileVisualsModalOpen = false;
  var tileVisualsIdx = 0;
  var mergeModalOpen = false;
  var mergeStep = 0;
  var mergeFirstId = '';
  var mergeIdx = 0;
  var hideAppsModalOpen = false;
  var hideAppsIdx = 0;
  var themeModalOpen = false;
  var themeModalIdx = 0;
  var themeModalSection = 0; // 0 = Glass Style, 1 = Tile Type
  var themeModalTileIdx = 0;
  var unmergeModalOpen = false;
  var unmergeIdx = 0;
  var statusBarModalOpen = false;
  var topShelfModalOpen = false;
  var topShelfIdx = 0;
  var topShelfUsersModalOpen = false;
  var topShelfUsersIdx = 0;
  var topShelfUsers = [];
  var topShelfServerName = '';
  var topShelfLoading = false;
  var statusBarIdx = 0;
  var sleepDimActive = false;
  var idleDimTimer = null;
  var scenicModeActive = false;
  var scenicTimer = null;
  var scenicDelayTimer = null;
  var scenicWakeTimer = null;
  var scenicWallTimer = null;
  var scenicSavedWallpaper = null;
  var scenicActiveWallpaper = null;
  var scenicModalOpen = false;
  var scenicModalIdx = 0;

  var nightModalOpen = false;
  var nightModalRow = 0;
  var nightActiveCached = false;
  var nightToggling = false;
  var themeSwitching = false;
  var ctrlBumpTimer = null;
  var gridTiles = [];
  var inputSections = [];

  var colorModalOpen = false;
  var colorModalEnt = null;
  var colorModalIdx = 0;
  var colorWheelBuilt = false;

  var haArrangeMode = false;
  var haArrangeId = '';
  var haOriginOrder = [];
  var haHoldStage = '';
  var haHoldTimer1 = null;
  var haHoldTimer2 = null;
  var haHoldHintTimer = null;

  var variantModalOpen = false;
  var variantGroupKey = '';
  var variantItems = [];
  var variantIdx = 0;
  var variantRow = 0; // 0 = client cards, 1 = "Use this tile" buttons
  var okHoldStage = '';
  var okHoldStartTime = 0;
  var variantTimer = null;
  var arrangeKind = 'app';
  var haPollTimer = null;
  var haSyncTimer = null;
  var haPendingFetch = false;
  var cachedTabBtns = null;
  var cachedTabMetrics = null;

  var inputColorModalOpen = false;
  var inputColorTargetId = '';
  var inputColorIdx = 0;
  var inputColorRow = 0;
  var inputColorAllowFav = false;
  var wallWatchTimer = null;
  var bootDone = false;

  var arrangeMode = false;
  var arrangeAppId = '';
  var arrangeOriginOrder = [];

  var searchOpen = false;
  var searchText = '';
  var searchZone = 'keys'; // 'results' | 'keys'
  var searchRow = 0;
  var searchCol = 0;
  var searchIndex = 0;
  var dockGlassCanvas = null;
  var dockGlassCtx = null;
  var dockGlassCache = Object.create(null);
  var lastDockGlassUrl = '';
  var searchResults = [];

  var loaded = false;
  var covered = false;
  var catalogueSeq = 0;
  var lastCatSig = '';
  var channelsLoaded = false;
  var channelsLoading = false;
  var pv = { webos: '', dwell: null, start: null, retry: null, gen: 0, key: '' };
  var bgBootTimer = null;
  var restGridTimer = null;
  var uncoverRefreshTimer = null;
  var haWarmTimer = null;

  var FROST_W = 64;
  var FROST_H = 36;
  var frostCanvas = null;
  var frostCtx = null;
  var frostCache = {};
  var activeFrostUrl = '';
  var lastFrostDataUrl = '';
  var frostTimer = null;

  var heroTimer = null;
  var heroKey = '';
  var toastTimer = null;

  var entranceActive = false;
  var entranceGen = 0;
  var entranceTimer = null;

  var clockTimer = null;
  var weatherTimer = null;
  var weatherBootTimer = null;
  var channelsBootTimer = null;
  var shiftTimer = null;
  var shiftStep = 0;

  var okTimer = null;
  var holdHintTimer = null;
  var okHoldStarted = false;
  var pressedEl = null;
  var holdEl = null;
  var okHeld = false;
  var okPressed = false;
  var backPressed = false;

  var pointerArmed = false;
  var pointerX = null;
  var pointerY = null;

  var audioCtx = null;
  var soundBridge = null;
  var soundPath = 'pending';
  var soundBusy = false;
  var lastSoundAt = 0;

  // ------------------------------------------------------------------
  // Viewport Scaling & OLED Protection
  // ------------------------------------------------------------------
  function fitStage() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    var x = (window.innerWidth - 1920 * s) / 2;
    var y = (window.innerHeight - 1080 * s) / 2;
    $('stage').style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + s + ')';
  }

  function stepPixelShift() {
    if (covered || document.hidden || !prefs.pixelShift) return;
    shiftStep = (shiftStep + 1) % 4;
    var coords = [[0, 0], [6, 0], [6, 5], [0, 5]][shiftStep];
    $('stageInner').style.transform = 'translate3d(' + coords[0] + 'px,' + coords[1] + 'px,0)';
  }

  // ------------------------------------------------------------------
  // 64x36 Pre-Baked Optical Frost (baked from tiny 384x216 thumbs!)
  // ------------------------------------------------------------------
  function sanitizeWallpaperUrl(u) {
    if (typeof u !== 'string') return '';
    var s = u.trim().slice(0, 500);
    return /^https?:\/\/.+/.test(s) ? s : '';
  }

  function currentWallpaperUrl() {
    if (jfShelfActive && jfShelfItem && jfShelfItem.backdrop && !scenicModeActive && (tab === 0 || tab === 1)) {
      return jfShelfItem.backdrop;
    }
    var idx = (scenicModeActive && scenicActiveWallpaper !== null) ? scenicActiveWallpaper : prefs.wallpaper;
    var wp = WALLPAPERS[idx] || WALLPAPERS[0];
    if (!wp) return '';
    if (wp.id === 'customurl') return sanitizeWallpaperUrl(prefs.customWallpaperUrl);
    return wp.url || '';
  }

  function currentFrostSourceUrl() {
    var idx = (scenicModeActive && scenicActiveWallpaper !== null) ? scenicActiveWallpaper : prefs.wallpaper;
    var wp = WALLPAPERS[idx] || WALLPAPERS[0];
    return (wp && (wp.thumb || wp.url)) ? (wp.thumb || wp.url) : '';
  }

  function isNightActive() {
    var nm = prefs.nightMode;
    if (!nm || !nm.enabled) return false;
    var h = new Date().getHours();
    var s = nm.start | 0;
    var e = nm.end | 0;
    if (s === e) return true;
    if (s < e) return h >= s && h < e;
    return h >= s || h < e;
  }

  function effectiveTheme() {
    if (isNightActive()) return 'oled';
    return prefs.theme || 'liquid';
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function syncFrostPositions() {
    var haEl = $('haBtn');
    var tabsEl = $('tabs');
    var statusEl = $('statusPill');
    if (haEl) {
      var hx = Math.round(88 + haEl.offsetLeft);
      var hy = Math.round(42 + haEl.offsetTop);
      haEl.style.backgroundPosition = '0 0, ' + (-hx) + 'px ' + (-hy) + 'px';
    }
    if (tabsEl) {
      var tx = Math.round(88 + tabsEl.offsetLeft - (tabsEl.offsetWidth / 2));
      var ty = Math.round(42 + tabsEl.offsetTop);
      tabsEl.style.backgroundPosition = '0 0, ' + (-tx) + 'px ' + (-ty) + 'px';
    }
    if (statusEl) {
      var sx = Math.round(88 + statusEl.offsetLeft);
      var sy = Math.round(42 + statusEl.offsetTop);
      statusEl.style.backgroundPosition = '0 0, ' + (-sx) + 'px ' + (-sy) + 'px';
    }
  }

  var FROST_TINTS = {
    liquid: {
      glass: 'linear-gradient(155deg, rgba(16, 24, 42, 0.54) 0%, rgba(12, 18, 34, 0.52) 48%, rgba(8, 13, 26, 0.68) 100%)',
      panel: 'linear-gradient(160deg, rgba(32, 42, 64, 0.78) 0%, rgba(14, 20, 34, 0.86) 100%)',
      overlay: 'linear-gradient(165deg, rgba(14, 20, 34, 0.86) 0%, rgba(7, 11, 20, 0.92) 100%)'
    },
    lava: {
      glass: 'linear-gradient(155deg, rgba(255, 168, 120, 0.13) 0%, rgba(26, 13, 14, 0.44) 48%, rgba(10, 6, 8, 0.64) 100%)',
      panel: 'linear-gradient(160deg, rgba(48, 22, 18, 0.76) 0%, rgba(18, 9, 10, 0.86) 100%)',
      overlay: 'linear-gradient(165deg, rgba(30, 14, 13, 0.88) 0%, rgba(12, 6, 7, 0.94) 100%)'
    },
    crystal: {
      glass: 'linear-gradient(155deg, rgba(255, 255, 255, 0.26) 0%, rgba(255, 255, 255, 0.11) 46%, rgba(24, 34, 56, 0.38) 100%)',
      panel: 'linear-gradient(160deg, rgba(64, 82, 116, 0.68) 0%, rgba(28, 38, 62, 0.78) 100%)',
      overlay: 'linear-gradient(165deg, rgba(32, 46, 74, 0.82) 0%, rgba(16, 24, 42, 0.88) 100%)'
    },
    aurora: {
      glass: 'linear-gradient(155deg, rgba(45, 212, 191, 0.16) 0%, rgba(12, 32, 42, 0.52) 48%, rgba(6, 16, 26, 0.68) 100%)',
      panel: 'linear-gradient(160deg, rgba(18, 54, 62, 0.76) 0%, rgba(8, 24, 34, 0.86) 100%)',
      overlay: 'linear-gradient(165deg, rgba(12, 36, 46, 0.88) 0%, rgba(6, 18, 26, 0.94) 100%)'
    },
    midnight: {
      glass: 'linear-gradient(155deg, rgba(99, 102, 241, 0.18) 0%, rgba(18, 22, 54, 0.54) 48%, rgba(9, 11, 30, 0.72) 100%)',
      panel: 'linear-gradient(160deg, rgba(30, 34, 80, 0.78) 0%, rgba(13, 16, 44, 0.88) 100%)',
      overlay: 'linear-gradient(165deg, rgba(20, 24, 58, 0.88) 0%, rgba(9, 11, 30, 0.94) 100%)'
    },
    rose: {
      glass: 'linear-gradient(148deg, rgba(255, 86, 178, 0.34) 0%, rgba(168, 42, 134, 0.44) 48%, rgba(44, 12, 46, 0.68) 100%)',
      panel: 'linear-gradient(155deg, rgba(126, 30, 92, 0.78) 0%, rgba(42, 12, 40, 0.88) 100%)',
      overlay: 'linear-gradient(160deg, rgba(84, 20, 64, 0.88) 0%, rgba(28, 9, 30, 0.94) 100%)'
    }
  };

  function setFrostCss(dataUrl) {
    lastFrostDataUrl = dataUrl || '';
    var st = $('dynamicFrostStyle');
    if (!st && document.head) {
      st = document.createElement('style');
      st.id = 'dynamicFrostStyle';
      document.head.appendChild(st);
    }
    var eff = effectiveTheme();
    if (st) {
      if (!dataUrl || eff === 'oled') {
        st.textContent = '';
      } else {
        var t = FROST_TINTS[eff] || FROST_TINTS.liquid;
        var img = 'url("' + dataUrl + '")';
        st.textContent =
          '.glass-surface { background-image: ' + t.glass + ', ' + img + '; }\n' +
          '#wallCard, #nightCard, #colorCard, #variantCard, #inputColorCard { background-image: ' + t.panel + ', ' + img + '; }\n' +
          '.glass-overlay { background-image: ' + t.overlay + ', ' + img + '; }';
      }
    }
    syncFrostPositions();
  }

  function boxBlurPass(src, dst, w, h, radius, horizontal) {
    var div = radius * 2 + 1;
    if (horizontal) {
      for (var y = 0; y < h; y++) {
        var row = y * w * 4;
        for (var x = 0; x < w; x++) {
          var r = 0, g = 0, b = 0;
          for (var k = -radius; k <= radius; k++) {
            var xx = x + k < 0 ? 0 : (x + k >= w ? w - 1 : x + k);
            var idx = row + xx * 4;
            r += src[idx];
            g += src[idx + 1];
            b += src[idx + 2];
          }
          var out = row + x * 4;
          dst[out] = (r / div) | 0;
          dst[out + 1] = (g / div) | 0;
          dst[out + 2] = (b / div) | 0;
          dst[out + 3] = 255;
        }
      }
    } else {
      for (var x = 0; x < w; x++) {
        for (var y = 0; y < h; y++) {
          var r = 0, g = 0, b = 0;
          for (var k = -radius; k <= radius; k++) {
            var yy = y + k < 0 ? 0 : (y + k >= h ? h - 1 : y + k);
            var idx = (yy * w + x) * 4;
            r += src[idx];
            g += src[idx + 1];
            b += src[idx + 2];
          }
          var out = (y * w + x) * 4;
          dst[out] = (r / div) | 0;
          dst[out + 1] = (g / div) | 0;
          dst[out + 2] = (b / div) | 0;
          dst[out + 3] = 255;
        }
      }
    }
  }

  function bakeFrostFromImage(img) {
    try {
      var iw = img.naturalWidth || img.width;
      var ih = img.naturalHeight || img.height;
      if (!iw || !ih) return null;
      if (!frostCanvas) {
        frostCanvas = document.createElement('canvas');
        frostCanvas.width = FROST_W;
        frostCanvas.height = FROST_H;
        frostCtx = frostCanvas.getContext('2d');
      }
      if (!frostCtx) return null;

      // Cover-crop source into 64x36 matching 1920x1080
      var targetRatio = FROST_W / FROST_H;
      var srcRatio = iw / ih;
      var sx = 0, sy = 0, sw = iw, sh = ih;
      if (srcRatio > targetRatio) {
        sw = Math.round(ih * targetRatio);
        sx = Math.round((iw - sw) / 2);
      } else if (srcRatio < targetRatio) {
        sh = Math.round(iw / targetRatio);
        sy = Math.round((ih - sh) * 0.22);
      }
      frostCtx.drawImage(img, sx, sy, sw, sh, 0, 0, FROST_W, FROST_H);

      var imgData = frostCtx.getImageData(0, 0, FROST_W, FROST_H);
      var bufA = imgData.data;
      var bufB = new Uint8ClampedArray(bufA.length);
      // 2 separable passes for silky optical frost
      boxBlurPass(bufA, bufB, FROST_W, FROST_H, 2, true);
      boxBlurPass(bufB, bufA, FROST_W, FROST_H, 2, false);
      boxBlurPass(bufA, bufB, FROST_W, FROST_H, 2, true);
      boxBlurPass(bufB, bufA, FROST_W, FROST_H, 2, false);

      // Liquid Glass vibrancy & gentle highlight lift
      for (var i = 0; i < bufA.length; i += 4) {
        var r = bufA[i], g = bufA[i + 1], b = bufA[i + 2];
        var lum = 0.299 * r + 0.587 * g + 0.114 * b;
        bufA[i]     = Math.min(255, Math.max(0, ((lum + (r - lum) * 1.45) * 1.06) | 0));
        bufA[i + 1] = Math.min(255, Math.max(0, ((lum + (g - lum) * 1.45) * 1.06) | 0));
        bufA[i + 2] = Math.min(255, Math.max(0, ((lum + (b - lum) * 1.45) * 1.06) | 0));
      }

      frostCtx.putImageData(imgData, 0, 0);
      return frostCanvas.toDataURL('image/jpeg', 0.72);
    } catch (e) {
      return null;
    }
  }

  function setDockGlassCss(dataUrl) {
    lastDockGlassUrl = dataUrl || '';
    var st = $('dynamicDockGlassStyle');
    if (!st && document.head) {
      st = document.createElement('style');
      st.id = 'dynamicDockGlassStyle';
      document.head.appendChild(st);
    }
    if (!st) return;
    var lvl = prefs.dockGlassLevel || (prefs.dockGlassFx === false ? 'off' : 'high');
    if (!dataUrl || effectiveTheme() === 'oled' || lvl === 'off' || lvl === 'lite') {
      st.textContent = '';
      return;
    }
    st.textContent =
      '#dockTray { background-image: linear-gradient(168deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 45%, rgba(12,18,34,0.26) 100%), url("' + dataUrl + '"); ' +
      'background-size: 100% 100%, 100% 100%; background-position: 0 0, 0 0; }';
  }

  function sampleBilinearChannel(buf, bw, bh, x, y, ch) {
    var cx = x < 0 ? 0 : (x > bw - 1 ? bw - 1 : x);
    var cy = y < 0 ? 0 : (y > bh - 1 ? bh - 1 : y);
    var x0 = cx | 0;
    var y0 = cy | 0;
    var x1 = x0 + 1 < bw ? x0 + 1 : x0;
    var y1 = y0 + 1 < bh ? y0 + 1 : y0;
    var fx = cx - x0;
    var fy = cy - y0;
    var i00 = (y0 * bw + x0) * 4 + ch;
    var i10 = (y0 * bw + x1) * 4 + ch;
    var i01 = (y1 * bw + x0) * 4 + ch;
    var i11 = (y1 * bw + x1) * 4 + ch;
    var top = buf[i00] + (buf[i10] - buf[i00]) * fx;
    var bot = buf[i01] + (buf[i11] - buf[i01]) * fx;
    return top + (bot - top) * fy;
  }

  function bakeDockRefractionFromImage(img) {
    try {
      var iw = img.naturalWidth || img.width;
      var ih = img.naturalHeight || img.height;
      if (!iw || !ih) return null;

      var DW = 320, DH = 37, PAD = 14;
      var SW = DW + PAD * 2, SH = DH + PAD * 2;
      if (!dockGlassCanvas) {
        dockGlassCanvas = document.createElement('canvas');
        dockGlassCanvas.width = DW;
        dockGlassCanvas.height = DH;
        dockGlassCtx = dockGlassCanvas.getContext('2d');
      }
      if (!dockGlassCtx) return null;

      var tmp = document.createElement('canvas');
      tmp.width = SW;
      tmp.height = SH;
      var tctx = tmp.getContext('2d');
      if (!tctx) return null;

      // Map 1920x1080 stage cover-crop + dock rect (left:84, top:634, w:1752, h:202)
      var targetRatio = 1920 / 1080;
      var srcRatio = iw / ih;
      var cx = 0, cy = 0, cw = iw, ch = ih;
      if (srcRatio > targetRatio) {
        cw = ih * targetRatio;
        cx = (iw - cw) * 0.5;
      } else if (srcRatio < targetRatio) {
        ch = iw / targetRatio;
        cy = (ih - ch) * 0.22;
      }
      var padStageX = PAD * (1752 / DW);
      var padStageY = PAD * (202 / DH);
      var sx = cx + ((84 - padStageX) / 1920) * cw;
      var sy = cy + ((634 - padStageY) / 1080) * ch;
      var sw = ((1752 + padStageX * 2) / 1920) * cw;
      var sh = ((202 + padStageY * 2) / 1080) * ch;
      tctx.drawImage(img, sx, sy, sw, sh, 0, 0, SW, SH);

      var srcData = tctx.getImageData(0, 0, SW, SH).data;
      var outImg = dockGlassCtx.createImageData(DW, DH);
      var out = outImg.data;

      var hw = DW * 0.5, hh = DH * 0.5, rad = 7, bevelW = 7.5;
      for (var y = 0; y < DH; y++) {
        for (var x = 0; x < DW; x++) {
          var px = (x + 0.5) - hw;
          var py = (y + 0.5) - hh;
          var ax = px < 0 ? -px : px;
          var ay = py < 0 ? -py : py;
          var qx = ax - (hw - rad);
          var qy = ay - (hh - rad);
          var mx = qx > 0 ? qx : 0;
          var my = qy > 0 ? qy : 0;
          var outDist = Math.sqrt(mx * mx + my * my);
          var inDist = Math.min(Math.max(qx, qy), 0);
          var sdf = outDist + inDist - rad;

          var nx = 0, ny = 0;
          if (outDist > 0.0001) {
            nx = (qx > 0 ? qx / outDist : 0) * (px < 0 ? -1 : 1);
            ny = (qy > 0 ? qy / outDist : 0) * (py < 0 ? -1 : 1);
          } else {
            if (qx > qy) nx = px < 0 ? -1 : 1;
            else ny = py < 0 ? -1 : 1;
          }

          var bevel = Math.max(0, Math.min(1, 1 + sdf / bevelW));
          var bend = bevel * bevel * 9.5;
          var bx = x + PAD;
          var by = y + PAD;

          var r = sampleBilinearChannel(srcData, SW, SH, bx + nx * bend * 1.45, by + ny * bend * 1.45, 0);
          var g = sampleBilinearChannel(srcData, SW, SH, bx + nx * bend * 1.0,  by + ny * bend * 1.0,  1);
          var b = sampleBilinearChannel(srcData, SW, SH, bx + nx * bend * 0.52, by + ny * bend * 0.52, 2);

          var lum = 0.299 * r + 0.587 * g + 0.114 * b;
          r = lum + (r - lum) * 1.32;
          g = lum + (g - lum) * 1.32;
          b = lum + (b - lum) * 1.32;

          var spec = Math.pow(bevel, 2.6) * (ny < 0 ? 58 : 24);
          var idx = (y * DW + x) * 4;
          out[idx]     = Math.min(255, Math.max(0, (r + spec) | 0));
          out[idx + 1] = Math.min(255, Math.max(0, (g + spec) | 0));
          out[idx + 2] = Math.min(255, Math.max(0, (b + spec) | 0));
          out[idx + 3] = 255;
        }
      }

      dockGlassCtx.putImageData(outImg, 0, 0);
      return dockGlassCanvas.toDataURL('image/jpeg', 0.86);
    } catch (e) {
      return null;
    }
  }

  function applyFrostUrl(url) {
    activeFrostUrl = url || '';
    if (!url || effectiveTheme() === 'oled') {
      setFrostCss('');
      setDockGlassCss('');
      return;
    }
    if (frostCache[url]) {
      setFrostCss(frostCache[url]);
      setDockGlassCss(dockGlassCache[url] || '');
      return;
    }
    clearTimeout(frostTimer);
    frostTimer = setTimeout(function () {
      if (covered || document.hidden || activeFrostUrl !== url) return;
      var img = new Image();
      if (url.indexOf('http') === 0) img.crossOrigin = 'anonymous';
      img.onload = function () {
        var lvl = prefs.dockGlassLevel || (prefs.dockGlassFx === false ? 'off' : 'high');
        var dataUrl = bakeFrostFromImage(img);
        var dockUrl = (lvl === 'ultra' || lvl === 'high') ? bakeDockRefractionFromImage(img) : '';
        if (dataUrl) {
          var fk = Object.keys(frostCache);
          if (fk.length >= 2) delete frostCache[fk[0]];
          frostCache[url] = dataUrl;
          if (dockUrl) {
            var dk = Object.keys(dockGlassCache);
            if (dk.length >= 2) delete dockGlassCache[dk[0]];
            dockGlassCache[url] = dockUrl;
          }
          if (activeFrostUrl === url && !covered) {
            setFrostCss(dataUrl);
            setDockGlassCss(dockUrl || '');
          }
        }
      };
      img.src = url;
    }, 30);
  }

  // ------------------------------------------------------------------
  // Preferences & Storage (Glasshouse.storage)
  // ------------------------------------------------------------------
  var DASH_SETTING_KEYS = [
    'theme', 'iconStyle', 'dockGlassLevel', 'wallpaper', 'customWallpaperUrl', 'wallRotateMin',
    'haMode', 'metricsMode', 'metricsPos', 'startupTab', 'clockMode',
    'showDate', 'showWeather', 'weatherSource', 'weatherCity', 'weatherUnit',
    'hideAppNames', 'hideUnusedInputs', 'livePreview', 'sounds', 'showTips', 'nativeKeyboard',
    'animSpeed', 'scenicModeSec', 'idleDimMin', 'pixelShift',
    'jellyfinUrl', 'jellyfinApiKey', 'jellyfinKeepShelf', 'jfEnabled'
  ];
  var DASH_NUM_KEYS = { wallpaper: true, wallRotateMin: true, startupTab: true, scenicModeSec: true, idleDimMin: true };
  var DASH_BOOL_KEYS = { showDate: true, showWeather: true, hideAppNames: true, hideUnusedInputs: true, livePreview: true, sounds: true, showTips: true, nativeKeyboard: true, pixelShift: true, jellyfinKeepShelf: true, jfEnabled: true };
  var lastSyncedDash = Object.create(null);

  function dashValueForPref(k) {
    if (DASH_BOOL_KEYS[k]) return !!prefs[k];
    if (DASH_NUM_KEYS[k]) return String(Number(prefs[k]) || 0);
    return String(prefs[k] || '');
  }

  function syncDashboardSettingsToStorage(forceAll) {
    for (var i = 0; i < DASH_SETTING_KEYS.length; i++) {
      var k = DASH_SETTING_KEYS[i];
      var v = dashValueForPref(k);
      if (forceAll || lastSyncedDash[k] !== v) {
        lastSyncedDash[k] = v;
        Glasshouse.storage.set(k, v);
      }
    }
  }

  function applyDashboardSettingsFromAll(all, isLiveUpdate) {
    var out = { anyChanged: false, visualChanged: false, dockChanged: false, clockChanged: false, weatherChanged: false, metricsChanged: false, wallRotChanged: false };
    if (!all || typeof all !== 'object') return out;
    function changed(k, nextVal) {
      if (prefs[k] === nextVal) return false;
      prefs[k] = nextVal;
      out.anyChanged = true;
      return true;
    }
    for (var i = 0; i < DASH_SETTING_KEYS.length; i++) {
      var k = DASH_SETTING_KEYS[i];
      var raw = all[k];
      if (raw === undefined || raw === null) continue;
      if (isLiveUpdate && lastSyncedDash[k] === raw) continue;
      if (k === 'theme') {
        if (THEMES.some(function (t) { return t.id === raw; }) && changed('theme', raw)) out.visualChanged = true;
      } else if (k === 'iconStyle') {
        if (TILE_STYLES.some(function (ts) { return ts.id === raw; }) && changed('iconStyle', raw)) { out.dockChanged = true; out.visualChanged = true; }
      } else if (k === 'dockGlassLevel') {
        if (raw === 'ultra' || raw === 'high' || raw === 'lite' || raw === 'off') {
          if (changed('dockGlassLevel', raw)) { prefs.dockGlassFx = (raw !== 'off'); out.visualChanged = true; }
        }
      } else if (k === 'wallpaper') {
        var wi = parseInt(raw, 10);
        if (!isNaN(wi) && wi >= 0 && wi < WALLPAPERS.length && changed('wallpaper', wi)) out.visualChanged = true;
      } else if (k === 'customWallpaperUrl') {
        var cleanUrl = sanitizeWallpaperUrl(String(raw));
        if (changed('customWallpaperUrl', cleanUrl)) {
          out.visualChanged = true;
          wallModalBuilt = false;
          if (cleanUrl) {
            if (prefs.wallpaper !== 18) { prefs.wallpaper = 18; out.anyChanged = true; }
          } else if (prefs.wallpaper === 18) {
            prefs.wallpaper = 0;
            out.anyChanged = true;
          }
        }
      } else if (k === 'wallRotateMin') {
        var wr = parseInt(raw, 10);
        if (!isNaN(wr) && WALL_ROTATE_INTERVALS.indexOf(wr) !== -1 && changed('wallRotateMin', wr)) out.wallRotChanged = true;
      } else if (k === 'haMode') {
        if ((raw === 'left' || raw === 'right' || raw === 'tiles' || raw === 'dock' || raw === 'off') && changed('haMode', raw)) { out.dockChanged = true; out.visualChanged = true; }
      } else if (k === 'metricsMode') {
        if ((raw === 'off' || raw === 'bars' || raw === 'compact') && changed('metricsMode', raw)) { prefs.showMetrics = (raw !== 'off'); out.metricsChanged = true; }
      } else if (k === 'metricsPos') {
        if ((raw === 'left' || raw === 'right') && changed('metricsPos', raw)) out.metricsChanged = true;
      } else if (k === 'startupTab') {
        var st = parseInt(raw, 10);
        if (st === 0 || st === 1 || st === 2) changed('startupTab', st);
      } else if (k === 'clockMode') {
        if ((raw === '24h' || raw === '12h' || raw === 'off') && changed('clockMode', raw)) { prefs.clock24 = (raw === '24h'); out.clockChanged = true; }
      } else if (k === 'weatherSource') {
        if ((raw === 'glasshouse' || raw === 'open-meteo') && changed('weatherSource', raw)) out.weatherChanged = true;
      } else if (k === 'weatherCity') {
        var cleanCity = String(raw).replace(/\s+/g, ' ').trim().slice(0, 80);
        if (changed('weatherCity', cleanCity)) out.weatherChanged = true;
      } else if (k === 'weatherUnit') {
        if ((raw === 'auto' || raw === 'c' || raw === 'f') && changed('weatherUnit', raw)) out.weatherChanged = true;
      } else if (k === 'animSpeed') {
        if ((raw === 'normal' || raw === 'fast' || raw === 'instant') && changed('animSpeed', raw)) out.visualChanged = true;
      } else if (k === 'scenicModeSec') {
        var sm = parseInt(raw, 10);
        if (!isNaN(sm) && SCENIC_MODE_SECS.indexOf(sm) !== -1) changed('scenicModeSec', sm);
      } else if (k === 'idleDimMin') {
        var idm = parseInt(raw, 10);
        if (!isNaN(idm) && IDLE_DIM_MINS.indexOf(idm) !== -1) changed('idleDimMin', idm);
      } else if (k === 'jellyfinUrl') {
        var cleanJfUrl = sanitizeJellyfinUrl(raw);
        if (changed('jellyfinUrl', cleanJfUrl)) resetJellyfinState();
      } else if (k === 'jellyfinApiKey') {
        var cleanJfKey = sanitizeJellyfinApiKey(raw);
        if (changed('jellyfinApiKey', cleanJfKey)) resetJellyfinState();
      } else if (k === 'jellyfinUser') {
        var cleanJfUser = sanitizeJellyfinUser(raw);
        if (changed('jellyfinUser', cleanJfUser)) resetJellyfinState();
      } else if (DASH_BOOL_KEYS[k] && typeof raw === 'boolean') {
        if (changed(k, raw)) {
          if (k === 'showDate') out.clockChanged = true;
          else if (k === 'showWeather') { out.clockChanged = true; out.weatherChanged = true; }
          else if (k === 'hideAppNames' || k === 'showTips') out.visualChanged = true;
          else if (k === 'hideUnusedInputs') out.dockChanged = true;
          else if (k === 'livePreview') {
            if (!raw) stopPreview();
            else if (loaded) followPreview();
          }
        }
      }
      lastSyncedDash[k] = dashValueForPref(k);
    }
    if (all.customWallpaperUrl !== undefined && lastSyncedDash.wallpaper !== String(prefs.wallpaper)) {
      lastSyncedDash.wallpaper = String(prefs.wallpaper);
    }
    return out;
  }

  function savePrefs() {
    Glasshouse.storage.set(PREFS_KEY, prefs);
    syncDashboardSettingsToStorage(false);
  }

  function advanceBoot(pct) {
    if (bootDone) return;
    var b = $('bootBar');
    if (b) {
      var clamped = Math.max(0.12, Math.min(1, pct));
      b.style.transform = 'scaleX(' + clamped.toFixed(3) + ')';
    }
  }

  function finishBootSplash() {
    if (bootDone) return;
    bootDone = true;
    var b = $('bootBar');
    if (b) b.style.transform = 'scaleX(1)';
    var splash = $('bootSplash');
    if (!splash) return;
    setTimeout(function () {
      splash.className = 'fade';
      setTimeout(function () {
        splash.className = 'done';
      }, 220);
    }, 120);
  }

  function checkWallpaperHealth() {
    if (covered || document.hidden || !loaded || scenicModeActive || sleepDimActive) return;
    var eff = effectiveTheme();
    var wp = $('wallpaper');
    if (!wp || eff === 'oled') return;
    var url = currentWallpaperUrl();
    if (!url) return;
    var expected = 'url("' + url + '")';
    if (!wp.style.backgroundImage || wp.style.backgroundImage === 'none') {
      wp.style.backgroundImage = expected;
    }
  }

  function applyHaMode() {
    var mode = prefs.haMode || 'left';
    var leftBtn = $('haBtn');
    var rightBtn = $('haRightBtn');
    var drawer = $('haDrawer');
    if (mode === 'right') {
      if (leftBtn) leftBtn.classList.add('hidden');
      if (rightBtn) rightBtn.classList.remove('hidden');
      if (drawer) drawer.classList.add('right');
    } else if (mode === 'left') {
      if (leftBtn) leftBtn.classList.remove('hidden');
      if (rightBtn) rightBtn.classList.add('hidden');
      if (drawer) drawer.classList.remove('right');
    } else {
      if (leftBtn) leftBtn.classList.add('hidden');
      if (rightBtn) rightBtn.classList.add('hidden');
      if (haDrawerOpen) closeHaDrawer(false);
    }
    syncFrostPositions();
  }

  function safeApplyThemeClass(effTheme) {
    try { sessionStorage.setItem('glasstv_theme_guard', '1'); } catch (e) {}
    var themeCls = 'theme-' + effTheme;
    var tileCls = prefs.iconStyle === 'clear' ? 'tiles-clear' : (prefs.iconStyle === 'tinted' ? 'tiles-tinted' : '');
    var tipsCls = prefs.showTips ? '' : 'tips-off';
    var covCls = covered ? 'covered' : '';
    var haCls = haDrawerOpen ? 'ha-open' : '';
    var haRightCls = (prefs.haMode === 'right') ? 'ha-right' : '';
    var animCls = prefs.animSpeed === 'instant' ? 'anim-instant' : (prefs.animSpeed === 'fast' ? 'anim-fast' : '');
    var namesCls = prefs.hideAppNames ? 'hide-app-names' : '';
    var lvl = prefs.dockGlassLevel || (prefs.dockGlassFx === false ? 'off' : 'high');
    var dockFxCls = lvl === 'off' ? 'dock-fx-off' : (lvl === 'lite' ? 'dock-fx-lite' : (lvl === 'high' ? 'dock-fx-static' : ''));
    document.body.className = [themeCls, tileCls, tipsCls, covCls, haCls, haRightCls, animCls, namesCls, dockFxCls].filter(Boolean).join(' ');
    // Watchdog: clear guard once a real paint frame succeeds; revert to safe liquid if stalled
    var frameOk = false;
    requestAnimationFrame(function () {
      frameOk = true;
      try { sessionStorage.removeItem('glasstv_theme_guard'); } catch (e) {}
    });
    setTimeout(function () {
      if (!frameOk && prefs.theme !== 'liquid') {
        prefs.theme = 'liquid';
        savePrefs();
        document.body.className = ['theme-liquid', tileCls, tipsCls, covCls, haCls, haRightCls, animCls, namesCls, dockFxCls].filter(Boolean).join(' ');
        toast('Glass style reset for stability');
      }
    }, 900);
  }

  function applyTileVisuals() {
    var op = Math.max(40, Math.min(100, Number(prefs.tileOpacity) || 100)) / 100;
    var gl = Math.max(0, Math.min(100, prefs.tileGloss === undefined ? 55 : Number(prefs.tileGloss))) / 100;
    var rad = Math.max(14, Math.min(34, Number(prefs.tileRadius) || 24));
    var dockOp = Math.max(10, Math.min(60, Number(prefs.dockOpacity) || 22)) / 100;
    var st = $('dynamicTileStyle');
    if (!st && document.head) {
      st = document.createElement('style');
      st.id = 'dynamicTileStyle';
      document.head.appendChild(st);
    }
    if (st) {
      st.textContent =
        '.art { border-radius: ' + rad + 'px; opacity: ' + op + '; }\n' +
        '.art::before { border-radius: ' + (rad + 5) + 'px; }\n' +
        '.art::after { border-radius: ' + rad + 'px; opacity: ' + gl + '; }';
    }
    var dt = $('dockTray');
    if (dt) dt.style.backgroundColor = 'rgba(18, 26, 44, ' + dockOp.toFixed(2) + ')';
  }

  function applyThemeAndWall(deferWall, themeOnly) {
    nightActiveCached = isNightActive();
    var effTheme = effectiveTheme();
    safeApplyThemeClass(effTheme);

    // Never transition #wallpaper opacity directly (PowerVR crash fix); #oledCurtain handles 1.5s fade!
    if (!deferWall && !themeOnly) {
      var wallUrl = currentWallpaperUrl();
      var targetBg = wallUrl ? 'url("' + wallUrl + '")' : 'none';
      if ($('wallpaper').style.backgroundImage !== targetBg) {
        $('wallpaper').style.backgroundImage = targetBg;
      }
      applyFrostUrl(currentFrostSourceUrl());
    } else if (themeOnly) {
      setFrostCss(lastFrostDataUrl);
      setDockGlassCss(lastDockGlassUrl);
    }
    updateStageClasses();
  }

  var heroCopyEl = null;
  var lastIsLower = null;
  function updateStageClasses() {
    var row = Math.floor(index / 6);
    var isLower = (tab === 0 && zone === 'grid' && row >= 1);
    var hasSubDock = (tab === 0 && prefs.haMode === 'dock' && haEntities.length > 0);
    var isPlain = !currentWallpaperUrl();
    var cls = [
      isPlain ? 'plain' : '',
      tab === 1 ? 'library' : (tab === 2 ? 'inputs' : ''),
      isLower ? 'lower' : '',
      hasSubDock ? 'ha-subdock' : '',
      jfShelfActive ? 'jf-shelf' : '',
      (jfShelfActive && !prefs.jfShowDesc) ? 'jf-hide-desc' : '',
      (jfShelfActive && prefs.jfPillOpacity > 0) ? 'jf-always-pill' : '',
      (jfShelfActive && prefs.jfPillIncludeTitle) ? 'jf-pill-title' : '',
      (jfShelfActive && (prefs.jfEyebrowMode || 'off') === 'off') ? 'jf-hide-eyebrow' : ''
    ].filter(Boolean).join(' ');
    if (cls !== lastStageCls) {
      lastStageCls = cls;
      $('stageInner').className = cls;
    }
    if (isLower !== lastIsLower) {
      lastIsLower = isLower;
      var lowerEls = ['hero', 'dockTray', 'haSubDock', 'showShelfWrap', 'grid0'];
      for (var li = 0; li < lowerEls.length; li++) {
        var lNode = $(lowerEls[li]);
        if (lNode) lNode.classList.toggle('is-lower', isLower);
      }
    }
    if (jfShelfActive) {
      var descNode = $('heroDesc');
      if (!heroCopyEl) heroCopyEl = document.querySelector('.hero-copy');
      var copyNode = heroCopyEl;
      var pillOp = (typeof prefs.jfPillOpacity === 'number' && prefs.jfPillOpacity > 0) ? (prefs.jfPillOpacity / 100) : 0;
      var THEME_PILL_RGB = {
        liquid: '16, 24, 42', lava: '38, 14, 14', crystal: '32, 46, 74', aurora: '10, 34, 42',
        midnight: '14, 16, 44', rose: '44, 18, 34', darkglass: '18, 22, 30', oled: '6, 8, 12'
      };
      var pillRgb = THEME_PILL_RGB[effectiveTheme()] || '16, 24, 42';
      var nextDescBg = (pillOp > 0 && !prefs.jfPillIncludeTitle) ? ('rgba(' + pillRgb + ', ' + pillOp.toFixed(2) + ')') : '';
      var nextCopyBg = (pillOp > 0 && prefs.jfPillIncludeTitle) ? ('rgba(' + pillRgb + ', ' + pillOp.toFixed(2) + ')') : '';
      if (descNode && descNode.style.backgroundColor !== nextDescBg) descNode.style.backgroundColor = nextDescBg;
      if (copyNode && copyNode.style.backgroundColor !== nextCopyBg) copyNode.style.backgroundColor = nextCopyBg;
    }

    var gridY = 0;
    if (tab === 0 && row >= 1) {
      var rowStep = hasSubDock ? 302 : 244;
      var baseDrop = hasSubDock ? 518 : 460;
      gridY = -(baseDrop + (row - 1) * rowStep);
    } else if (tab === 1 && row >= 2) {
      gridY = -((row - 1) * 244);
    } else if (tab === 2) {
      if (!cachedTileTops || cachedTileTops.length !== gridTiles.length) {
        cachedTileTops = [];
        for (var tt = 0; tt < gridTiles.length; tt++) {
          cachedTileTops.push(gridTiles[tt] ? gridTiles[tt].offsetTop : 0);
        }
      }
      var tileTop = (index >= 0 && index < cachedTileTops.length) ? cachedTileTops[index] : 0;
      if (tileTop > 400) {
        gridY = -(tileTop - 286);
      }
      var curSecIdx = 0;
      for (var s = 0; s < inputSections.length; s++) {
        var sec = inputSections[s];
        if (index >= sec.start && index < sec.start + sec.count) {
          curSecIdx = s;
          break;
        }
      }
      if (!cachedInputHdrs) {
        var curG = activeGridEl();
        var hdrNodes = curG ? curG.querySelectorAll('.grid-section-hdr') : [];
        cachedInputHdrs = [];
        for (var hn = 0; hn < hdrNodes.length; hn++) {
          cachedInputHdrs.push({ el: hdrNodes[hn], top: hdrNodes[hn].offsetTop });
        }
      }
      for (var h = 0; h < cachedInputHdrs.length; h++) {
        var isPassed = (h < curSecIdx) || (gridY < 0 && (cachedInputHdrs[h].top + gridY) < 0);
        cachedInputHdrs[h].el.classList.toggle('passed', isPassed);
      }
    }
    if (gridY !== lastGridY) {
      lastGridY = gridY;
      var curG2 = activeGridEl();
      if (curG2) curG2.style.transform = 'translate3d(0,' + gridY + 'px,0)';
    }
    var activeRow = Math.floor(index / 6);
    var minRow = Math.max(0, activeRow - 2);
    var maxRow = activeRow + 3;
    for (var gi = 0; gi < gridTiles.length; gi++) {
      var r = Math.floor(gi / 6);
      var inWin = (r >= minRow && r <= maxRow);
      var nextVis = inWin ? '' : 'hidden';
      if (gridTiles[gi].style.visibility !== nextVis) {
        gridTiles[gi].style.visibility = nextVis;
      }
    }
  }

  function loadStorage(done) {
    Glasshouse.storage.all(function (err, all) {
      var visualChanged = false;
      var dockChanged = false;
      var clockChanged = false;
      if (!err && all) {
        var hasV3 = !!(all[PREFS_KEY] && typeof all[PREFS_KEY] === 'object');
        var hasV2 = !hasV3 && !!(all[PREFS_V2_KEY] && typeof all[PREFS_V2_KEY] === 'object');
        var hasV1 = !hasV3 && !hasV2 && !!(all[PREFS_V1_KEY] && typeof all[PREFS_V1_KEY] === 'object');
        var p = hasV3 ? all[PREFS_KEY] : (hasV2 ? all[PREFS_V2_KEY] : (hasV1 ? all[PREFS_V1_KEY] : null));
        if (p) {
          if (THEMES.some(function (t) { return t.id === p.theme; }) && p.theme !== prefs.theme) { prefs.theme = p.theme; visualChanged = true; }
          if (typeof p.wallpaper === 'number' && p.wallpaper >= 0 && p.wallpaper < WALLPAPERS.length && p.wallpaper !== prefs.wallpaper) { prefs.wallpaper = p.wallpaper; visualChanged = true; }
          if (hasV3 && (p.metricsMode === 'off' || p.metricsMode === 'bars' || p.metricsMode === 'compact')) {
            prefs.metricsMode = p.metricsMode;
            prefs.showMetrics = p.metricsMode !== 'off';
          }
          if (hasV3 && typeof p.mediaWidgetEnabled === 'boolean') prefs.mediaWidgetEnabled = p.mediaWidgetEnabled;
          if (hasV3 && (p.mediaWidgetPos === 'left' || p.mediaWidgetPos === 'right')) prefs.mediaWidgetPos = p.mediaWidgetPos;
          if (hasV3 && typeof p.mediaWidgetEntity === 'string') prefs.mediaWidgetEntity = p.mediaWidgetEntity;
          if (hasV3 && typeof p.mediaWidgetCoverEntity === 'string') prefs.mediaWidgetCoverEntity = p.mediaWidgetCoverEntity; else if (hasV3 && typeof p.showMetrics === 'boolean') {
            prefs.showMetrics = p.showMetrics;
            prefs.metricsMode = p.showMetrics ? 'bars' : 'off';
          }
          if (hasV3 && (p.metricsPos === 'left' || p.metricsPos === 'right')) {
            prefs.metricsPos = p.metricsPos;
          }
          if (hasV3 && typeof p.nativeKeyboard === 'boolean') {
            prefs.nativeKeyboard = p.nativeKeyboard;
          }
          if (hasV3 && (p.debugMode === false || p.debugMode === true || p.debugMode === 'minimal' || p.debugMode === 'expanded')) {
            prefs.debugMode = p.debugMode === true ? 'minimal' : p.debugMode;
          }
          if (TILE_STYLES.some(function (ts) { return ts.id === p.iconStyle; }) && p.iconStyle !== prefs.iconStyle) { prefs.iconStyle = p.iconStyle; dockChanged = true; visualChanged = true; }
          if (hasV3 && (p.animSpeed === 'normal' || p.animSpeed === 'fast' || p.animSpeed === 'instant')) { prefs.animSpeed = p.animSpeed; visualChanged = true; }
          if (hasV3 && (p.startupTab === 0 || p.startupTab === 1 || p.startupTab === 2)) { prefs.startupTab = p.startupTab; }
          if (hasV3 && typeof p.hideUnusedInputs === 'boolean') { prefs.hideUnusedInputs = p.hideUnusedInputs; dockChanged = true; }
          if (hasV3 && typeof p.hideAppNames === 'boolean') { prefs.hideAppNames = p.hideAppNames; visualChanged = true; }
          if (hasV3 && (p.dockGlassLevel === 'ultra' || p.dockGlassLevel === 'high' || p.dockGlassLevel === 'lite' || p.dockGlassLevel === 'off')) {
            prefs.dockGlassLevel = p.dockGlassLevel;
            prefs.dockGlassFx = (p.dockGlassLevel !== 'off');
            visualChanged = true;
          } else if (hasV3 && typeof p.dockGlassFx === 'boolean') {
            prefs.dockGlassFx = p.dockGlassFx;
            prefs.dockGlassLevel = p.dockGlassFx ? 'high' : 'off';
            visualChanged = true;
          }
          if (hasV3 && typeof p.idleDimMin === 'number' && IDLE_DIM_MINS.indexOf(p.idleDimMin) !== -1) { prefs.idleDimMin = p.idleDimMin; }
          if (hasV3 && typeof p.scenicModeSec === 'number' && SCENIC_MODE_SECS.indexOf(p.scenicModeSec) !== -1) { prefs.scenicModeSec = p.scenicModeSec; }
          if (hasV3 && typeof p.scenicHeaderOpacity === 'number' && p.scenicHeaderOpacity >= 0 && p.scenicHeaderOpacity <= 100) { prefs.scenicHeaderOpacity = p.scenicHeaderOpacity; }
          if (hasV3 && (p.scenicHideHeader === 'none' || p.scenicHideHeader === 'lights' || p.scenicHideHeader === 'tabs' || p.scenicHideHeader === 'lights_tabs' || p.scenicHideHeader === 'all')) { prefs.scenicHideHeader = p.scenicHideHeader; }
          if (hasV3 && typeof p.scenicHideDate === 'boolean') { prefs.scenicHideDate = p.scenicHideDate; }
          if (hasV3 && typeof p.scenicHideClock === 'boolean') { prefs.scenicHideClock = p.scenicHideClock; }
          if (hasV3 && typeof p.scenicHideWeather === 'boolean') { prefs.scenicHideWeather = p.scenicHideWeather; }
          if (hasV3 && typeof p.scenicDockOpacity === 'number' && p.scenicDockOpacity >= 0 && p.scenicDockOpacity <= 100) { prefs.scenicDockOpacity = p.scenicDockOpacity; }
          if (hasV3 && (p.scenicAnimSpeed === 'slow' || p.scenicAnimSpeed === 'normal' || p.scenicAnimSpeed === 'fast' || p.scenicAnimSpeed === 'instant')) { prefs.scenicAnimSpeed = p.scenicAnimSpeed; }
          if (hasV3 && typeof p.scenicWallRotateMin === 'number' && [0, 1, 3, 5, 10, 15, 30].indexOf(p.scenicWallRotateMin) !== -1) { prefs.scenicWallRotateMin = p.scenicWallRotateMin; }
          if (hasV3 && Array.isArray(p.hiddenAppIds)) {
            prefs.hiddenAppIds = p.hiddenAppIds.filter(function (x) { return typeof x === 'string' && x; });
            dockChanged = true;
          }
          if (hasV3 && Array.isArray(p.homeHiddenAppIds)) {
            prefs.homeHiddenAppIds = p.homeHiddenAppIds.filter(function (x) { return typeof x === 'string' && x; });
            dockChanged = true;
          }
          if (hasV3 && Array.isArray(p.hiddenHaIds)) {
            prefs.hiddenHaIds = p.hiddenHaIds.filter(function (x) { return typeof x === 'string' && x; });
          }
          // clockMode ('24h' | '12h' | 'off') defaults to '24h' on upgrade
          if (hasV3 && (p.clockMode === '24h' || p.clockMode === '12h' || p.clockMode === 'off')) {
            if (p.clockMode !== prefs.clockMode) { prefs.clockMode = p.clockMode; prefs.clock24 = (p.clockMode === '24h'); clockChanged = true; }
          } else if (hasV3 && typeof p.clock24 === 'boolean') {
            var migrated = p.clock24 ? '24h' : '12h';
            if (migrated !== prefs.clockMode) { prefs.clockMode = migrated; prefs.clock24 = p.clock24; clockChanged = true; }
          }
          if ((hasV3 || hasV2) && typeof p.sounds === 'boolean') prefs.sounds = p.sounds;
          if (hasV3 && typeof p.showTips === 'boolean' && p.showTips !== prefs.showTips) { prefs.showTips = p.showTips; visualChanged = true; }
          if (hasV3 && p.nightMode && typeof p.nightMode === 'object') {
            var nm = p.nightMode;
            var en = !!nm.enabled;
            var st = (typeof nm.start === 'number' && nm.start >= 0 && nm.start <= 23) ? (nm.start | 0) : 22;
            var ed = (typeof nm.end === 'number' && nm.end >= 0 && nm.end <= 23) ? (nm.end | 0) : 7;
            if (en !== prefs.nightMode.enabled || st !== prefs.nightMode.start || ed !== prefs.nightMode.end) {
              prefs.nightMode = { enabled: en, start: st, end: ed };
              visualChanged = true;
            }
          }
          if (hasV3 && Array.isArray(p.appOrder)) {
            var seenIds = Object.create(null);
            var cleaned = [];
            for (var i = 0; i < p.appOrder.length; i++) {
              var id = p.appOrder[i];
              if (typeof id === 'string' && id && !seenIds[id]) { seenIds[id] = true; cleaned.push(id); }
            }
            if (cleaned.join('\n') !== prefs.appOrder.join('\n')) {
              prefs.appOrder = cleaned;
              dockChanged = true;
            }
          }
          if (hasV3 && Array.isArray(p.inputOrder)) {
            prefs.inputOrder = p.inputOrder.filter(function (x) { return typeof x === 'string' && x; });
          }
          if (hasV3 && Array.isArray(p.haOrder)) {
            prefs.haOrder = p.haOrder.filter(function (x) { return typeof x === 'string' && x; });
          }
          if (hasV3 && Array.isArray(p.ccOrder)) {
            prefs.ccOrder = p.ccOrder.filter(function (x) { return typeof x === 'string' && x; });
          }
          if (hasV3 && p.groupChoice && typeof p.groupChoice === 'object') {
            prefs.groupChoice = extend({}, p.groupChoice);
            dockChanged = true;
          }
          if (hasV3 && p.groupAppearance && typeof p.groupAppearance === 'object') {
            prefs.groupAppearance = extend({}, p.groupAppearance);
            dockChanged = true;
          }
          if (hasV3 && p.inputColors && typeof p.inputColors === 'object') {
            prefs.inputColors = extend({}, p.inputColors);
            dockChanged = true;
          }
          if (hasV3 && Array.isArray(p.favoriteChannels)) {
            prefs.favoriteChannels = p.favoriteChannels.filter(function (x) { return typeof x === 'string' && x; });
            dockChanged = true;
          }
          if (hasV3 && (p.haMode === 'left' || p.haMode === 'right' || p.haMode === 'tiles' || p.haMode === 'dock' || p.haMode === 'off') && p.haMode !== prefs.haMode) {
            prefs.haMode = p.haMode;
            dockChanged = true;
            visualChanged = true;
          }
          if (hasV3 && typeof p.wallRotateMin === 'number' && WALL_ROTATE_INTERVALS.indexOf(p.wallRotateMin) !== -1) {
            prefs.wallRotateMin = p.wallRotateMin;
          }
          if (hasV3 && p.haColors && typeof p.haColors === 'object') {
            prefs.haColors = extend({}, p.haColors);
          }
          if (hasV3 && Array.isArray(p.customGroups)) {
            prefs.customGroups = p.customGroups.slice();
            dockChanged = true;
          }
          if (hasV3 && typeof p.pixelShift === 'boolean') prefs.pixelShift = p.pixelShift;
          if (hasV3 && typeof p.showWeather === 'boolean') prefs.showWeather = p.showWeather;
          if (hasV3 && (p.weatherSource === 'glasshouse' || p.weatherSource === 'open-meteo')) prefs.weatherSource = p.weatherSource;
          if (hasV3 && typeof p.weatherCity === 'string') prefs.weatherCity = p.weatherCity;
          if (hasV3 && (p.weatherUnit === 'auto' || p.weatherUnit === 'c' || p.weatherUnit === 'f')) prefs.weatherUnit = p.weatherUnit;
          if (hasV3 && typeof p.customWallpaperUrl === 'string') prefs.customWallpaperUrl = sanitizeWallpaperUrl(p.customWallpaperUrl);
          if (hasV3 && typeof p.livePreview === 'boolean') prefs.livePreview = p.livePreview;
          if (hasV3 && typeof p.customUploadSig === 'string') prefs.customUploadSig = p.customUploadSig;
          if (hasV3 && typeof p.jellyfinUrl === 'string') prefs.jellyfinUrl = sanitizeJellyfinUrl(p.jellyfinUrl);
          if (hasV3 && typeof p.jellyfinApiKey === 'string') prefs.jellyfinApiKey = sanitizeJellyfinApiKey(p.jellyfinApiKey);
          if (hasV3 && typeof p.jellyfinUser === 'string') prefs.jellyfinUser = sanitizeJellyfinUser(p.jellyfinUser);
          if (hasV3 && typeof p.jellyfinKeepShelf === 'boolean') prefs.jellyfinKeepShelf = p.jellyfinKeepShelf;
          if (hasV3 && typeof p.jfEnabled === 'boolean') prefs.jfEnabled = p.jfEnabled;
          if (hasV3 && (p.jfContentType === 'both' || p.jfContentType === 'movies' || p.jfContentType === 'shows')) prefs.jfContentType = p.jfContentType;
          if (hasV3 && typeof p.jfShowDesc === 'boolean') prefs.jfShowDesc = p.jfShowDesc;
          if (hasV3 && typeof p.jfTitleCount === 'number' && p.jfTitleCount >= 1 && p.jfTitleCount <= 12) prefs.jfTitleCount = p.jfTitleCount | 0;
          if (hasV3 && typeof p.jfAutoSec === 'number') prefs.jfAutoSec = p.jfAutoSec | 0;
          if (hasV3 && typeof p.jfPillOpacity === 'number') prefs.jfPillOpacity = Math.max(0, Math.min(100, p.jfPillOpacity | 0));
          if (hasV3 && typeof p.jfPillIncludeTitle === 'boolean') prefs.jfPillIncludeTitle = p.jfPillIncludeTitle;
          if (hasV3 && (p.jfEyebrowMode === 'off' || p.jfEyebrowMode === 'all' || p.jfEyebrowMode === 'type_year' || p.jfEyebrowMode === 'provider_type' || p.jfEyebrowMode === 'type')) prefs.jfEyebrowMode = p.jfEyebrowMode;
          if (hasV3 && typeof p.scenicKeepTopShelf === 'boolean') prefs.scenicKeepTopShelf = p.scenicKeepTopShelf;
          if (hasV3 && typeof p.showDate === 'boolean') { prefs.showDate = p.showDate; clockChanged = true; }
          if (hasV3 && typeof p.tileOpacity === 'number') prefs.tileOpacity = p.tileOpacity;
          if (hasV3 && typeof p.tileGloss === 'number') prefs.tileGloss = p.tileGloss;
          if (hasV3 && typeof p.dockOpacity === 'number') prefs.dockOpacity = p.dockOpacity;
          if (hasV3 && typeof p.tileRadius === 'number') prefs.tileRadius = p.tileRadius;
          applyTileVisuals();
          applyScenicStyles();
          resetIdleDimTimer();
          // legacy pinnedIds are intentionally dropped
          if (!hasV3) {
            savePrefs();
          }
        }
        var dashRes = applyDashboardSettingsFromAll(all, false);
        if (dashRes.visualChanged) visualChanged = true;
        if (dashRes.dockChanged) dockChanged = true;
        if (dashRes.clockChanged) clockChanged = true;
        if (dashRes.anyChanged) Glasshouse.storage.set(PREFS_KEY, prefs);
        syncDashboardSettingsToStorage(false);
        checkCustomWallpaperUpload();
        if (Array.isArray(all[RECENTS_KEY])) {
          recentIds = all[RECENTS_KEY].slice(0, 8);
        }
      }
      if (visualChanged) applyThemeAndWall();
      if (clockChanged) updateClock();
      if (dockChanged && loaded) {
        heroKey = '';
        makeView();
      } else if (visualChanged && loaded && zone === 'grid' && view[index]) {
        heroKey = '';
        scheduleHero(view[index], true);
      }
      if (done) done();
    });
  }

  function checkCustomWallpaperUpload() {
    if (typeof window.Glasshouse === 'undefined' || window.Glasshouse._isMock) return;
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('HEAD', 'assets/wallpapers/custom.jpg', true);
      xhr.timeout = 4000;
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4 || xhr.status < 200 || xhr.status >= 300) return;
        var sig = [xhr.getResponseHeader('ETag') || '', xhr.getResponseHeader('Last-Modified') || '', xhr.getResponseHeader('Content-Length') || ''].join('|');
        if (!sig || sig === '||') return;
        if (!prefs.customUploadSig) {
          prefs.customUploadSig = sig;
          Glasshouse.storage.set(PREFS_KEY, prefs);
          return;
        }
        if (prefs.customUploadSig !== sig) {
          prefs.customUploadSig = sig;
          prefs.wallpaper = 17;
          savePrefs();
          applyThemeAndWall();
        }
      };
      xhr.send();
    } catch (e) {}
  }

  function recordRecent(appId) {
    if (!appId) return;
    recentIds = [appId].concat(recentIds.filter(function (id) { return id !== appId; })).slice(0, 8);
    Glasshouse.storage.set(RECENTS_KEY, recentIds);
  }

  // ------------------------------------------------------------------
  // Sound Feedback (webOS PalmServiceBridge -> gentle Web Audio fallback)
  // ------------------------------------------------------------------
  function playTone(kind) {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = kind === 'select' ? 'triangle' : 'sine';
      var freq = kind === 'select' ? 620 : kind === 'back' ? 340 : 480;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * (kind === 'back' ? 0.72 : 1.15), now + 0.032);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    } catch (e) {}
  }

  function playSoundNow(kind) {
    if (!prefs.sounds || covered || document.hidden) return;
    var now = Date.now();
    if (now - lastSoundAt < 95) return;
    lastSoundAt = now;

    if (window.__GLASSHOUSE_PREVIEW__ || soundPath === 'webaudio') {
      playTone(kind);
      return;
    }

    if (typeof window.PalmServiceBridge === 'function' && !soundBusy) {
      try {
        if (!soundBridge) {
          soundBridge = new window.PalmServiceBridge();
          soundBridge.onservicecallback = function (raw) {
            soundBusy = false;
            try {
              var res = JSON.parse(raw);
              soundPath = res && res.returnValue ? 'native' : 'webaudio';
            } catch (e) {
              soundPath = 'webaudio';
            }
          };
        }
        var map = { move: 'generic-keypress', select: '4_app-click', back: 'helper-close' };
        soundBusy = true;
        soundBridge.call('luna://com.webos.service.audio/systemsounds/playFeedback', JSON.stringify({ name: map[kind] || 'generic-keypress' }));
        setTimeout(function () { soundBusy = false; }, 250);
        return;
      } catch (e) {
        soundPath = 'webaudio';
        soundBusy = false;
      }
    }
    playTone(kind);
  }

  function sound(kind) {
    if (!prefs.sounds || covered || document.hidden) return;
    setTimeout(function () { playSoundNow(kind); }, 0);
  }

  // ------------------------------------------------------------------
  // Toast, Clock & Weather
  // ------------------------------------------------------------------
  function toast(msg) {
    text($('toast'), msg);
    $('toast').className = 'show';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { $('toast').className = ''; }, 3000);
  }

  var DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var lastClockSig = null;
  var pillLastW = 0;
  var frostSyncTimers = [];
  function syncFrostSoon() {
    for (var i = 0; i < frostSyncTimers.length; i++) clearTimeout(frostSyncTimers[i]);
    frostSyncTimers = [];
    var d = [60, 140, 230, 340, 480];
    for (var j = 0; j < d.length; j++) frostSyncTimers.push(setTimeout(syncFrostPositions, d[j]));
  }
  var weatherAnimUntil = 0;
  var weatherLeaveTimer = null;
  var pillFlipTimer = null;
  var pillMorphTimer = null;
  var pillMorphTimer2 = null;
  function animateStatusPill(toggleFn) {
    var pill = $('statusPill');
    if (!pill || covered || document.hidden || prefs.animSpeed === 'instant') {
      toggleFn();
      syncFrostPositions();
      return;
    }
    clearTimeout(pillFlipTimer);
    clearTimeout(pillMorphTimer);
    clearTimeout(pillMorphTimer2);
    pill.style.width = '';
    pill.classList.remove('resizing', 'cc-morph', 'cc-closing');
    var kids = pill.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].style.transition = '';
      kids[i].style.transform = '';
    }
    var ow = pill.offsetWidth;
    var oldLefts = [];
    for (var j = 0; j < kids.length; j++) {
      oldLefts[j] = kids[j].offsetLeft;
    }
    toggleFn();
    var nw = pill.offsetWidth;
    pillLastW = nw;
    if (!ow || !nw || Math.abs(nw - ow) < 2) {
      syncFrostPositions();
      return;
    }
    if (nw < ow) {
      pill.style.width = ow + 'px';
      pill.classList.add('cc-closing');
      var packedLefts = [];
      for (var k = 0; k < kids.length; k++) {
        packedLefts[k] = kids[k].offsetLeft;
      }
      for (var m = 0; m < kids.length; m++) {
        var dx = oldLefts[m] - packedLefts[m];
        if (dx) {
          kids[m].style.transition = 'none';
          kids[m].style.transform = 'translate3d(' + dx + 'px, 0, 0)';
        }
      }
      void pill.offsetWidth;
      for (var n = 0; n < kids.length; n++) {
        kids[n].style.transition = '';
        kids[n].style.transform = 'translate3d(0, 0, 0)';
      }
      pillMorphTimer = setTimeout(function () {
        for (var p = 0; p < kids.length; p++) {
          kids[p].style.transition = '';
          kids[p].style.transform = '';
        }
        pill.classList.add('cc-morph');
        pill.style.width = nw + 'px';
        pillMorphTimer2 = setTimeout(function () {
          pill.style.width = '';
          pill.classList.remove('cc-morph', 'cc-closing');
          syncFrostPositions();
        }, 195);
      }, 145);
      return;
    }
    pill.style.width = ow + 'px';
    void pill.offsetWidth;
    pill.classList.add('cc-morph');
    pill.style.width = nw + 'px';
    pillMorphTimer = setTimeout(function () {
      pill.style.width = '';
      pill.classList.remove('cc-morph');
      syncFrostPositions();
    }, 200);
  }

  function statusPillFlip() {
    var pill = $('statusPill');
    if (!pill || pill.classList.contains('cc-morph') || pill.classList.contains('cc-closing')) return;
    if (Date.now() < weatherAnimUntil) { pillLastW = 0; return; }
    clearTimeout(pillFlipTimer);
    pill.style.width = '';
    pill.classList.remove('resizing');
    var nw = pill.offsetWidth;
    var ow = pillLastW;
    pillLastW = nw;
    if (!ow || !nw || Math.abs(nw - ow) < 6 || covered || document.hidden || prefs.animSpeed === 'instant') return;
    pill.style.width = ow + 'px';
    pill.classList.add('resizing');
    void pill.offsetWidth;
    pill.style.width = nw + 'px';
    pillFlipTimer = setTimeout(function () {
      pill.style.width = '';
      pill.classList.remove('resizing');
      syncFrostPositions();
    }, 340);
  }

  function syncStatusSep() {
    var sep = $('statusSep');
    var box = $('weather');
    if (!sep) return;
    var hasWeather = !!(prefs.showWeather && box && !box.classList.contains('empty') && box.innerHTML);
    var hasTimeOrDate = !!(prefs.showDate || prefs.clockMode !== 'off');
    sep.className = (hasWeather && hasTimeOrDate) ? 'status-sep' : 'status-sep hidden';
  }

  function updateClock() {
    var d = new Date();
    var dateEl = $('dateLabel');
    if (dateEl) {
      if (prefs.showDate) {
        dateEl.style.display = '';
        text(dateEl, DAY_NAMES[d.getDay()] + ' ' + d.getDate() + ' ' + MONTH_NAMES[d.getMonth()]);
      } else {
        dateEl.style.display = 'none';
        text(dateEl, '');
      }
    }
    var clockEl = $('clock');
    if (clockEl) {
      if (prefs.clockMode === 'off') {
        clockEl.style.display = 'none';
        text(clockEl, '');
      } else {
        clockEl.style.display = '';
        var h = d.getHours();
        var m = d.getMinutes();
        var mm = (m < 10 ? '0' : '') + m;
        if (prefs.clockMode === '24h') {
          var hh = (h < 10 ? '0' : '') + h;
          text(clockEl, hh + ':' + mm);
        } else {
          text(clockEl, (h % 12 || 12) + ':' + mm + (h < 12 ? ' AM' : ' PM'));
        }
      }
    }
    syncStatusSep();
    var clkSig = (prefs.showDate ? 'd' : '') + prefs.clockMode;
    if (clkSig !== lastClockSig) { lastClockSig = clkSig; statusPillFlip(); }
    if (isNightActive() !== nightActiveCached) {
      applyThemeAndWall(false);
    }
  }

  function weatherSvg(cond) {
    var c = String(cond || '').toLowerCase();
    if (c.indexOf('rain') !== -1 || c.indexOf('drizzle') !== -1 || c.indexOf('shower') !== -1) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">' +
        '<path d="M6.5 14.5a4.5 4.5 0 1 1 1.1-8.85 5.5 5.5 0 0 1 10.6 1.65A3.75 3.75 0 0 1 18 14.5Z"/>' +
        '<path class="w-drop-1" d="M8.5 17.5l-1 3"/><path class="w-drop-2" d="M12.5 17.5l-1 3"/><path class="w-drop-3" d="M16.5 17.5l-1 3"/></svg>';
    }
    if (c.indexOf('snow') !== -1 || c.indexOf('sleet') !== -1) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">' +
        '<path d="M6.5 14.5a4.5 4.5 0 1 1 1.1-8.85 5.5 5.5 0 0 1 10.6 1.65A3.75 3.75 0 0 1 18 14.5Z"/>' +
        '<circle class="w-drop-1" cx="9" cy="18.5" r="0.9" fill="currentColor"/><circle class="w-drop-2" cx="13" cy="20" r="0.9" fill="currentColor"/><circle class="w-drop-3" cx="16.5" cy="18.5" r="0.9" fill="currentColor"/></svg>';
    }
    if (c.indexOf('cloud') !== -1 || c.indexOf('overcast') !== -1 || c.indexOf('fog') !== -1) {
      return '<svg class="w-clouds" viewBox="0 0 28 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
        '<path class="w-cloud-b" opacity="0.82" d="M14.5 11.2a2.9 2.9 0 1 1 .8-5.7 3.7 3.7 0 0 1 7.1 1.1A2.5 2.5 0 0 1 22.4 11.2Z"/>' +
        '<path class="w-cloud-a" d="M4.8 18.2a3.7 3.7 0 1 1 .9-7.3 4.6 4.6 0 0 1 8.9 1.4A3.1 3.1 0 0 1 14.6 18.2Z"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">' +
      '<g class="w-sun-spin"><circle cx="12" cy="12" r="4.2"/>' +
      '<path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></g></svg>';
  }

  var OPEN_METEO_FAHRENHEIT = ['US', 'LR', 'MM', 'BS', 'BZ', 'KY', 'PW', 'FM', 'MH'];
  var openMeteoPlaceCache = null;

  function openMeteoCondition(code, isDay) {
    if (code === 0) return isDay ? 'sunny' : 'clear-night';
    if (code === 1 || code === 2) return isDay ? 'partlycloudy' : 'clear-night';
    if (code === 3) return 'cloudy';
    if (code === 45 || code === 48) return 'fog';
    if (code === 65 || code === 82) return 'pouring';
    if (code === 66 || code === 67) return 'snowy-rainy';
    if ((code >= 51 && code <= 63) || code === 80 || code === 81) return 'rainy';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snowy';
    if (code === 95) return 'lightning-rainy';
    if (code === 96 || code === 99) return 'hail';
    return '';
  }

  function fetchOpenMeteoWeather(city, unit, cb) {
    var q = String(city || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (q.length < 2) { cb(new Error('empty city')); return; }
    function loadForecast(place) {
      var useF = unit === 'f' || (unit !== 'c' && OPEN_METEO_FAHRENHEIT.indexOf(String(place.countryCode || '').toUpperCase()) !== -1);
      var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + place.lat + '&longitude=' + place.lon +
        '&current=temperature_2m,weather_code,is_day&timezone=auto' + (useF ? '&temperature_unit=fahrenheit' : '');
      var fx = new XMLHttpRequest();
      fx.open('GET', url, true);
      fx.timeout = 8000;
      fx.onerror = fx.ontimeout = function () { cb(new Error('forecast failed')); };
      fx.onreadystatechange = function () {
        if (fx.readyState !== 4) return;
        if (fx.status !== 200) { cb(new Error('forecast http ' + fx.status)); return; }
        try {
          var doc = JSON.parse(fx.responseText || '{}');
          var now = doc && doc.current;
          if (!now || typeof now.temperature_2m !== 'number') { cb(new Error('no current weather')); return; }
          cb(null, { condition: openMeteoCondition(now.weather_code, now.is_day !== 0), temp: now.temperature_2m, city: place.name });
        } catch (e) { cb(e); }
      };
      fx.send();
    }
    if (openMeteoPlaceCache && openMeteoPlaceCache.query === q) {
      loadForecast(openMeteoPlaceCache);
      return;
    }
    var gx = new XMLHttpRequest();
    gx.open('GET', 'https://geocoding-api.open-meteo.com/v1/search?name=' + encodeURIComponent(q) + '&count=1&language=en&format=json', true);
    gx.timeout = 8000;
    gx.onerror = gx.ontimeout = function () { cb(new Error('geocode failed')); };
    gx.onreadystatechange = function () {
      if (gx.readyState !== 4) return;
      if (gx.status !== 200) { cb(new Error('geocode http ' + gx.status)); return; }
      try {
        var doc = JSON.parse(gx.responseText || '{}');
        var r = doc && Array.isArray(doc.results) ? doc.results[0] : null;
        if (!r || typeof r.latitude !== 'number' || typeof r.longitude !== 'number') { cb(new Error('city not found')); return; }
        openMeteoPlaceCache = {
          query: q,
          name: r.name || q,
          countryCode: r.country_code || '',
          lat: Math.round(r.latitude * 10000) / 10000,
          lon: Math.round(r.longitude * 10000) / 10000
        };
        loadForecast(openMeteoPlaceCache);
      } catch (e) { cb(e); }
    };
    gx.send();
  }

  function renderWeatherData(err, w) {
    var box = $('weather');
    var sep = $('statusSep');
    if (err || !w || w.temp === undefined || w.temp === null) {
      box.className = 'empty';
      box.innerHTML = '';
      sep.className = 'status-sep hidden';
      statusPillFlip();
      return;
    }
    var tempVal = typeof w.temp === 'number' ? Math.round(w.temp) + '°' : esc(String(w.temp));
    var sub = [w.condition, w.city].filter(Boolean).join(' · ');
    var wasEmpty = box.classList.contains('empty');
    var wHtml = '<span class="weather-temp">' + tempVal + '</span><span class="weather-stack">' +
      weatherSvg(w.condition) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>';
    if (box.getAttribute('data-sig') === wHtml && !wasEmpty) { syncStatusSep(); return; }
    box.setAttribute('data-sig', wHtml);
    box.innerHTML = wHtml;
    if (wasEmpty && prefs.animSpeed !== 'instant' && !covered) {
      weatherAnimUntil = Date.now() + 400;
      box.className = 'leaving';
      void box.offsetWidth;
    }
    box.className = '';
    syncStatusSep();
    syncFrostPositions();
  }

  function updateWeather() {
    if (covered || document.hidden || scenicModeActive || sleepDimActive) return;
    var box = $('weather');
    var sep = $('statusSep');
    if (!prefs.showWeather) {
      clearTimeout(weatherLeaveTimer);
      if (sep) sep.className = 'status-sep hidden';
      if (box && !box.classList.contains('empty') && box.innerHTML && prefs.animSpeed !== 'instant') {
        weatherAnimUntil = Date.now() + 400;
        box.className = 'leaving';
        weatherLeaveTimer = setTimeout(function () {
          if (!prefs.showWeather) { box.className = 'empty'; box.innerHTML = ''; }
          syncFrostPositions();
        }, 340);
      syncFrostSoon();
      } else if (box) {
        box.className = 'empty'; box.innerHTML = '';
      }
      syncFrostPositions();
      return;
    }
    clearTimeout(weatherLeaveTimer);
    if (prefs.weatherSource === 'open-meteo' && prefs.weatherCity && prefs.weatherCity.length >= 2) {
      fetchOpenMeteoWeather(prefs.weatherCity, prefs.weatherUnit || 'auto', function (err, w) {
        if (!err && w) renderWeatherData(null, w);
        else Glasshouse.weather(renderWeatherData);
      });
      return;
    }
    Glasshouse.weather(renderWeatherData);
  }

  // ------------------------------------------------------------------
  // Non-Blocking Entrance Lifecycle
  // ------------------------------------------------------------------
  function finishEntrance() {
    entranceGen++;
    clearTimeout(entranceTimer);
    if (entranceActive) {
      entranceActive = false;
      updateStageClasses();
    }
  }

  function revealHome() {
    if (!loaded || covered || document.hidden) return;
    var gen = ++entranceGen;
    clearTimeout(entranceTimer);
    entranceActive = true;
    updateStageClasses();
    entranceTimer = setTimeout(function () {
      if (gen === entranceGen) finishEntrance();
    }, 420);
  }

  // ------------------------------------------------------------------
  // Catalogue & View Construction
  // ------------------------------------------------------------------
  function makeAppItem(a) {
    var m = GlassLogos.matchApp(a);
    var savedGen = (!GlassLogos.hasSvg(m.brand) && prefs.generatedAppSvgs && prefs.generatedAppSvgs[a.id]) ? prefs.generatedAppSvgs[a.id] : null;
    return {
      id: a.id,
      title: a.title || a.id,
      kind: 'app',
      icon: a.icon || Glasshouse.iconUrl(a.id),
      folder: !!a.folder,
      brand: m.brand,
      customSvg: savedGen ? savedGen.svg : '',
      customBg: savedGen ? savedGen.bg : '',
      cls: m.cls,
      glow: m.glow
    };
  }

  function makeInputItem(d) {
    var m = GlassLogos.matchInput(d);
    var savedGen = (prefs.generatedAppSvgs && prefs.generatedAppSvgs[d.id]) ? prefs.generatedAppSvgs[d.id] : null;
    return {
      id: d.id,
      title: d.title || ('HDMI ' + d.port),
      kind: 'input',
      port: d.port || 0,
      tuner: !!d.tuner,
      unused: !!d.unused,
      brand: m.brand,
      customSvg: savedGen ? savedGen.svg : '',
      customBg: savedGen ? savedGen.bg : '',
      cls: m.cls,
      glow: m.glow
    };
  }

  function makeChannelItem(ch) {
    return {
      id: ch.id,
      title: (ch.number ? ch.number + ' · ' : '') + (ch.title || 'Channel'),
      kind: 'channel',
      channelNumber: ch.number,
      radio: !!ch.radio,
      brand: 'tv',
      cls: 'brand-livetv',
      glow: 'rgba(95, 165, 235, 0.36)'
    };
  }

  function makeUtilityItem(id, title, desc) {
    var m = GlassLogos.getUtilityMeta(id);
    return {
      id: id,
      title: title,
      desc: desc,
      kind: 'utility',
      brand: m.brand,
      cls: m.cls,
      glow: m.glow
    };
  }

  function loadChannels(cb) {
    if (channelsLoading) {
      if (cb) cb();
      return;
    }
    channelsLoading = true;
    Glasshouse.channels(function (chErr, channels) {
      channelsLoading = false;
      channelsLoaded = true;
      allChannels = (!chErr && Array.isArray(channels)) ? channels.map(makeChannelItem) : [];
      if (tab === 2 && loaded) makeView();
      if (searchOpen) updateSearch();
      if (cb) cb();
    });
  }

  function computeCatalogueSig(cat) {
    var apps = cat.apps || [];
    var inputs = cat.inputs || [];
    var s = apps.length + ':' + inputs.length + '|';
    for (var i = 0; i < apps.length; i++) {
      if (!apps[i].hidden) s += apps[i].id + ',' + (apps[i].title || '') + ';';
    }
    s += '|';
    for (var i = 0; i < inputs.length; i++) {
      if (!inputs[i].hidden) s += inputs[i].id + ',' + (inputs[i].unused ? '0' : '1') + ';';
    }
    return s;
  }

  function loadCatalogue(cb, silent) {
    var seq = ++catalogueSeq;
    Glasshouse.catalogue(function (err, cat) {
      if (seq !== catalogueSeq) return;
      if (err || !cat) {
        if (!loaded) {
          $('fault').className = 'glass-surface visible';
          setTimeout(function () { loadCatalogue(cb, false); }, 2000);
        }
        return;
      }

      $('fault').className = 'glass-surface';
      if (cat && cat.wheelDirection) wheelDirection = cat.wheelDirection;
      if (cat && cat.supported && cat.supported.webos) pv.webos = String(cat.supported.webos);
      var sig = computeCatalogueSig(cat);
      var firstLoad = !loaded;
      if (silent && loaded && sig === lastCatSig) {
        if (cb) cb();
        return;
      }
      lastCatSig = sig;

      var visibleApps = (cat.apps || []).filter(function (a) {
        if (a.hidden) return false;
        var id = String(a.id || '').toLowerCase();
        if (id === 'com.webos.app.voice' || id === 'com.webos.app.search') return false;
        return true;
      }).map(makeAppItem).filter(function (a) {
        return a.brand !== 'searchapp';
      });
      mainApps = visibleApps.filter(function (a) { return !a.folder; });
      folderApps = visibleApps.filter(function (a) { return a.folder; });
      allApps = mainApps.concat(folderApps);
      allInputs = (cat.inputs || []).filter(function (d) {
        if (d.hidden) return false;
        var id = String(d.id || '').toLowerCase();
        var title = String(d.title || '').toLowerCase().replace(/\s+/g, ' ').trim();
        if (id.indexOf('allinput') !== -1 || title === 'all inputs') return false;
        return true;
      }).map(makeInputItem);

      loaded = true;
      // Stage 1: On cold boot, render Top 6 Dock icons first, then background, then rest!
      makeView(firstLoad && tab === 0);
      if (cb) cb();

      if (!channelsLoaded && !channelsBootTimer) {
        channelsBootTimer = setTimeout(function () {
          channelsBootTimer = null;
          if (!covered && !document.hidden) loadChannels();
        }, 2000);
      }
    });
  }

  function getOrderedApps() {
    var hiddenMap = Object.create(null);
    if (Array.isArray(prefs.hiddenAppIds)) {
      for (var i = 0; i < prefs.hiddenAppIds.length; i++) hiddenMap[prefs.hiddenAppIds[i]] = true;
    }
    var visibleApps = allApps.filter(function (a) { return !hiddenMap[a.id]; });
    var order = prefs.appOrder;
    if (!order || !order.length) return visibleApps;
    var byId = Object.create(null);
    for (var i = 0; i < visibleApps.length; i++) byId[visibleApps[i].id] = visibleApps[i];
    var out = [];
    var seen = Object.create(null);
    for (var i = 0; i < order.length; i++) {
      var a = byId[order[i]];
      if (a && !seen[a.id]) { seen[a.id] = true; out.push(a); }
    }
    for (var i = 0; i < visibleApps.length; i++) {
      if (!seen[visibleApps[i].id]) out.push(visibleApps[i]);
    }
    return out;
  }

  function isWirelessOrMiscInput(d) {
    if (!d) return false;
    var id = String(d.id || '').toLowerCase();
    var title = String(d.title || '').toLowerCase();
    if (d.tuner) return false;
    if (id.indexOf('airplay') !== -1 || id.indexOf('screen') !== -1 || id.indexOf('allinput') !== -1 ||
        title.indexOf('airplay') !== -1 || title.indexOf('screen') !== -1 || title.indexOf('all input') !== -1) {
      return true;
    }
    return !(d.port > 0);
  }

  function getAppGroupKey(appItem) {
    if (!appItem || appItem.kind !== 'app') return '';
    if (Array.isArray(prefs.customGroups)) {
      for (var i = 0; i < prefs.customGroups.length; i++) {
        var g = prefs.customGroups[i];
        if (g && Array.isArray(g.ids) && g.ids.indexOf(appItem.id) !== -1) return g.key;
      }
    }
    var brand = String(appItem.brand || '').toLowerCase();
    var keys = Object.keys(APP_GROUPS);
    for (var i = 0; i < keys.length; i++) {
      if (APP_GROUPS[keys[i]].indexOf(brand) !== -1) return keys[i];
    }
    return '';
  }

  function getGroupSiblings(groupKey) {
    if (!groupKey) return [];
    if (Array.isArray(prefs.customGroups)) {
      for (var i = 0; i < prefs.customGroups.length; i++) {
        var g = prefs.customGroups[i];
        if (g && g.key === groupKey && Array.isArray(g.ids)) {
          return allApps.filter(function (a) { return g.ids.indexOf(a.id) !== -1; });
        }
      }
    }
    if (!APP_GROUPS[groupKey]) return [];
    var brands = APP_GROUPS[groupKey];
    return allApps.filter(function (a) {
      return brands.indexOf(String(a.brand || '').toLowerCase()) !== -1;
    });
  }

  function getHomeAppsOrdered() {
    var ordered = getOrderedApps();
    var homeHid = Object.create(null);
    if (Array.isArray(prefs.homeHiddenAppIds)) {
      for (var h = 0; h < prefs.homeHiddenAppIds.length; h++) homeHid[prefs.homeHiddenAppIds[h]] = true;
    }
    var usedGroup = Object.create(null);
    var out = [];
    for (var i = 0; i < ordered.length; i++) {
      var a = ordered[i];
      if (homeHid[a.id]) continue;
      var gk = getAppGroupKey(a);
      if (!gk) {
        out.push(a);
        continue;
      }
      if (usedGroup[gk]) continue;
      usedGroup[gk] = true;
      var sibs = getGroupSiblings(gk);
      var chosenId = prefs.groupChoice && prefs.groupChoice[gk];
      var pick = a;
      if (chosenId) {
        for (var j = 0; j < sibs.length; j++) {
          if (sibs[j].id === chosenId) { pick = sibs[j]; break; }
        }
      }
      var lookId = prefs.groupAppearance && prefs.groupAppearance[gk];
      if (lookId && lookId !== pick.id) {
        for (var j = 0; j < sibs.length; j++) {
          if (sibs[j].id === lookId) {
            pick = extend({}, pick, {
              brand: sibs[j].brand,
              cls: sibs[j].cls,
              icon: sibs[j].icon,
              glow: sibs[j].glow
            });
            break;
          }
        }
      }
      out.push(pick);
    }
    return out;
  }

  function getOrderedInputs() {
    var order = prefs.inputOrder;
    if (!order || !order.length) return allInputs.slice();
    var byId = Object.create(null);
    for (var i = 0; i < allInputs.length; i++) byId[allInputs[i].id] = allInputs[i];
    var out = [];
    var seen = Object.create(null);
    for (var i = 0; i < order.length; i++) {
      var d = byId[order[i]];
      if (d && !seen[d.id]) { seen[d.id] = true; out.push(d); }
    }
    for (var i = 0; i < allInputs.length; i++) {
      if (!seen[allInputs[i].id]) out.push(allInputs[i]);
    }
    return out;
  }

  function makeView(staged, keepCache) {
    if (!keepCache) tabDomCache = [null, null, null];
    inputSections = [];
    if (tab === 0) {
      var ordered = getHomeAppsOrdered();
      var connectedInputs = getOrderedInputs().filter(function (d) {
        if (isWirelessOrMiscInput(d)) return false;
        return !d.unused && (d.port > 0 || !!d.tuner);
      });
      var homeUtil = makeUtilityItem('settings', 'Control Center', 'Glass themes, wallpapers & smart home.');
      var homeIoBase = connectedInputs.concat([homeUtil]);
      var homeIoOrdered = homeIoBase;
      if (prefs.inputOrder && prefs.inputOrder.length) {
        var byId = Object.create(null);
        for (var i = 0; i < homeIoBase.length; i++) byId[homeIoBase[i].id] = homeIoBase[i];
        var out = [];
        var seen = Object.create(null);
        for (var i = 0; i < prefs.inputOrder.length; i++) {
          var it = byId[prefs.inputOrder[i]];
          if (it && !seen[it.id]) { seen[it.id] = true; out.push(it); }
        }
        for (var i = 0; i < homeIoBase.length; i++) {
          if (!seen[homeIoBase[i].id]) out.push(homeIoBase[i]);
        }
        homeIoOrdered = out;
      }
      var haTiles = [];
      if (prefs.haMode === 'tiles' && haEntities.length) {
        var orderedHa = getOrderedHaEntities();
        for (var i = 0; i < orderedHa.length; i++) {
          var e = orderedHa[i];
          haTiles.push({ id: e.id, title: e.name || e.id, kind: 'ha', entity: e, cls: 'ha-home-art' });
        }
      }

      // Unified Home ordering via prefs.appOrder: apps, connected inputs, Control Center, and HA tiles can all move freely
      var homeById = Object.create(null);
      for (var i = 0; i < ordered.length; i++) homeById[ordered[i].id] = ordered[i];
      for (var i = 0; i < homeIoOrdered.length; i++) homeById[homeIoOrdered[i].id] = homeIoOrdered[i];
      for (var i = 0; i < haTiles.length; i++) homeById[haTiles[i].id] = haTiles[i];

      var mixed = [];
      var seen = Object.create(null);
      var order = prefs.appOrder || [];
      for (var i = 0; i < order.length; i++) {
        var it = homeById[order[i]];
        if (it && !seen[it.id]) { seen[it.id] = true; mixed.push(it); }
      }
      for (var i = 0; i < ordered.length; i++) {
        if (!seen[ordered[i].id]) { seen[ordered[i].id] = true; mixed.push(ordered[i]); }
      }
      var unplacedHa = haTiles.filter(function (ht) { return !seen[ht.id]; });
      var unplacedIo = homeIoOrdered.filter(function (io) { return !seen[io.id]; });
      var dock = mixed.slice(0, 6);
      view = dock.concat(unplacedHa).concat(unplacedIo).concat(mixed.slice(6));
      if (prefs.haMode === 'dock') renderHaSubDock();
    } else if (tab === 1) {
      page = 0;
      view = getOrderedApps();
    } else if (tab === 2) {
      var homeDashApp = arrFind(allApps, function (a) {
        var id = String(a.id || '').toLowerCase();
        var t = String(a.title || '').toLowerCase();
        return id === 'com.webos.app.homeconnect' || a.brand === 'home' || t.indexOf('home dashboard') !== -1;
      });
      var baseInputs = allInputs.concat(homeDashApp ? [homeDashApp] : []).concat([
        makeUtilityItem('settings', 'Control Center', 'Quick controls & appearance.'),
        makeUtilityItem('lghome', 'LG Home', 'Switch back to LG\u2019s default Home screen.')
      ]).concat(allChannels.slice(0, 24));
      var order = prefs.inputOrder || [];
      var orderedIn = baseInputs;
      if (order.length) {
        var byId = Object.create(null);
        for (var i = 0; i < baseInputs.length; i++) byId[baseInputs[i].id] = baseInputs[i];
        var out = [];
        var seen = Object.create(null);
        for (var i = 0; i < order.length; i++) {
          var it = byId[order[i]];
          if (it && !seen[it.id]) { seen[it.id] = true; out.push(it); }
        }
        for (var i = 0; i < baseInputs.length; i++) {
          if (!seen[baseInputs[i].id]) out.push(baseInputs[i]);
        }
        orderedIn = out;
      }
      var favMap = Object.create(null);
      if (Array.isArray(prefs.favoriteChannels)) {
        for (var i = 0; i < prefs.favoriteChannels.length; i++) favMap[prefs.favoriteChannels[i]] = true;
      }
      var tvInputs = orderedIn.filter(function (d) { return d.kind === 'input' && d.port > 0 && !d.tuner && !isWirelessOrMiscInput(d) && !favMap[d.id] && !(prefs.hideUnusedInputs !== false && d.unused); });
      var favChannels = orderedIn.filter(function (d) { return !!favMap[d.id]; });
      var wireless = orderedIn.filter(function (d) { return !favMap[d.id] && (d.kind === 'utility' || d.kind === 'app' || (d.kind === 'input' && isWirelessOrMiscInput(d))); });
      var tvChannels = orderedIn.filter(function (d) { return !favMap[d.id] && ((d.kind === 'input' && !!d.tuner) || d.kind === 'channel'); });
      var flat = [];
      if (tvInputs.length) {
        inputSections.push({ title: 'TV Inputs', start: flat.length, count: tvInputs.length });
        for (var i = 0; i < tvInputs.length; i++) flat.push(tvInputs[i]);
      }
      if (favChannels.length) {
        inputSections.push({ title: 'Favorite Channels', start: flat.length, count: favChannels.length });
        for (var i = 0; i < favChannels.length; i++) flat.push(favChannels[i]);
      }
      if (wireless.length) {
        inputSections.push({ title: 'Wireless & Settings', start: flat.length, count: wireless.length });
        for (var i = 0; i < wireless.length; i++) flat.push(wireless[i]);
      }
      if (tvChannels.length) {
        inputSections.push({ title: 'TV', start: flat.length, count: tvChannels.length });
        for (var i = 0; i < tvChannels.length; i++) flat.push(tvChannels[i]);
      }
      view = flat;
    }

    index = Math.max(0, Math.min(index, Math.max(0, view.length - 1)));
    renderGrid(!!staged);
  }

  function createTileElement(item, i, forceNative) {
    var tile = document.createElement('button');
    tile.type = 'button';
    var isGroupedTile = (tab === 0 && item.kind === 'app' && getAppGroupKey(item) && getGroupSiblings(getAppGroupKey(item)).length >= 2);
    var isInputTile = (item.kind === 'input' || item.kind === 'channel');
    tile.className = 'tile' + (isGroupedTile ? ' grouped' : '') + (isInputTile ? ' tile-input' : '');
    tile.setAttribute('data-index', String(i));
    tile.setAttribute('aria-label', item.title);

    var art = document.createElement('div');
    if (item.kind === 'ha' && item.entity) {
      var ent = item.entity;
      art.className = 'art ha-home-art' + (ent.active ? ' on' : '');
      applyHaTintToEl(art, ent, true);
      art.innerHTML = '<span class="ha-charge-fill" aria-hidden="true"></span>' +
        haEntityIconSvg(ent.domain) +
        '<span class="ha-home-state">' + esc(ent.valueText || (ent.active ? 'On' : 'Off')) + '</span>';
    } else {
      var useBrandSurface = !forceNative || item.kind !== 'app' || !item.icon;
      art.className = 'art ' + (useBrandSurface ? item.cls : 'brand-native');
      if ((item.kind === 'input' || item.kind === 'utility' || item.kind === 'channel') && prefs.inputColors && prefs.inputColors[item.id]) {
        var preset = arrFind(INPUT_COLOR_PRESETS, function (p) { return p.id === prefs.inputColors[item.id]; });
        if (preset && preset.bg) {
          art.style.setProperty('background', preset.bg, 'important');
          art.classList.add('custom-colored');
        }
      }
      art.appendChild(GlassLogos.renderArtwork(item, { large: false, forceNative: forceNative && item.kind === 'app', artEl: art }));
    }

    // .charge-svg is lazy-attached during Hold-OK only (see attachChargeSvg)

    if (arrangeMode && item.id === arrangeAppId) {
      tile.className += ' arranging';
      var badge = document.createElement('span');
      badge.className = 'arrange-badge';
      badge.textContent = '\u25C0 MOVE \u25B6';
      art.appendChild(badge);
    }

    if (item.kind === 'input' && item.brand !== 'airplay' && item.brand !== 'screenshare') {
      var port = document.createElement('span');
      port.className = item.tuner ? 'port' : 'port dot-only';
      var dot = document.createElement('i');
      dot.className = 'port-dot' + (item.unused ? ' idle' : '');
      port.appendChild(dot);
      if (item.tuner) {
        port.appendChild(document.createTextNode('LIVE TV'));
      }
      art.appendChild(port);
    } else if (item.kind === 'channel') {
      var chTag = document.createElement('span');
      chTag.className = 'port';
      chTag.textContent = item.radio ? 'RADIO' : 'TV';
      art.appendChild(chTag);
    }

    var name = document.createElement('div');
    name.className = 'nm';
    text(name, item.title);

    tile.appendChild(art);
    tile.appendChild(name);
    return tile;
  }

  function renderGrid(staged) {
    clearTimeout(bgBootTimer);
    clearTimeout(restGridTimer);
    var grid = activeGridEl();
    setActiveTabGrid(tab);
    focusedTileEl = null;
    cachedInputHdrs = null;
    cachedTileTops = null;
    gridTiles = [];
    grid.innerHTML = '';
    var forceNative = prefs.iconStyle === 'native';

    $('pageDots').innerHTML = '';
    text($('footerHint'), 'Blue · Control Center');

    if (staged && tab === 0 && view.length > 6) {
      // Stage 1 (0ms): Paint Top 6 Dock icons immediately so launcher is interactive first
      var dockFrag = document.createDocumentFragment();
      for (var i = 0; i < 6; i++) {
        var t = createTileElement(view[i], i, forceNative);
        gridTiles[i] = t;
        dockFrag.appendChild(t);
      }
      grid.appendChild(dockFrag);
      updateFocus(false);
      advanceBoot(0.55);

      // Stage 2 (~30ms): Paint background + tiny-thumb optical frost + dismiss boot splash
      bgBootTimer = setTimeout(function () {
        applyThemeAndWall(false);
        finishBootSplash();
      }, 30);

      // Stage 3 (~180ms): Append remaining lower rows without touching Top 6 Dock
      var snapView = view;
      restGridTimer = setTimeout(function () {
        restGridTimer = null;
        if (view !== snapView || tab !== 0) return;
        var restFrag = document.createDocumentFragment();
        for (var i = 6; i < view.length; i++) {
          var t = createTileElement(view[i], i, forceNative);
          gridTiles[i] = t;
          restFrag.appendChild(t);
        }
        grid.appendChild(restFrag);
        if (zone === 'grid' && view[index]) {
          updateFocus(false);
        }
      }, 180);
      return;
    }

    var frag = document.createDocumentFragment();
    if (tab === 2 && inputSections.length) {
      for (var s = 0; s < inputSections.length; s++) {
        var sec = inputSections[s];
        var hdr = document.createElement('div');
        hdr.className = 'grid-section-hdr';
        hdr.appendChild(document.createTextNode(sec.title));
        var cnt = document.createElement('span');
        cnt.textContent = String(sec.count);
        hdr.appendChild(cnt);
        frag.appendChild(hdr);
        for (var i = sec.start; i < sec.start + sec.count; i++) {
          var t = createTileElement(view[i], i, forceNative);
          gridTiles[i] = t;
          frag.appendChild(t);
        }
      }
    } else {
      for (var i = 0; i < view.length; i++) {
        var t = createTileElement(view[i], i, forceNative);
        gridTiles[i] = t;
        frag.appendChild(t);
      }
    }
    grid.appendChild(frag);
    updateFocus(true);
    if (!bootDone) {
      applyThemeAndWall(false);
      finishBootSplash();
    }
  }

  // ------------------------------------------------------------------
  // Navigation Lens & Focus State (O(1) diffing)
  // ------------------------------------------------------------------
  function getTabButtons() {
    if (!cachedTabBtns) {
      cachedTabBtns = Array.prototype.slice.call($('tabs').querySelectorAll('.tab'));
    }
    return cachedTabBtns;
  }

  function getVisibleTabs() {
    var btns = getTabButtons();
    var out = [];
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.classList.contains('hidden')) continue;
      out.push({ tabId: +b.getAttribute('data-tab'), btn: b });
    }
    return out;
  }

  function navIdxForTab(tabId) {
    var vis = getVisibleTabs();
    for (var i = 0; i < vis.length; i++) {
      if (vis[i].tabId === tabId) return i + 1;
    }
    return 1;
  }

  function getTabButtonById(tabId) {
    var btns = getTabButtons();
    for (var i = 0; i < btns.length; i++) {
      if (+btns[i].getAttribute('data-tab') === tabId) return btns[i];
    }
    return null;
  }

  function getTabMetric(idx) {
    var vis = getVisibleTabs();
    if (!cachedTabMetrics) {
      cachedTabMetrics = vis.map(function (entry) {
        return { left: entry.btn.offsetLeft, width: entry.btn.offsetWidth };
      });
    }
    var m = cachedTabMetrics[idx];
    if (m && m.width > 0) return m;
    var entry = vis[idx];
    if (!entry) return null;
    var fresh = { left: entry.btn.offsetLeft, width: entry.btn.offsetWidth };
    if (fresh.width > 0) cachedTabMetrics[idx] = fresh;
    return fresh;
  }

  function positionTabLens() {
    var tabsEl = $('tabs');
    var lens = $('tabLens');
    var vis = getVisibleTabs();
    var isNavOut = zone === 'nav' && (nav === 0 || nav === CTRL_NAV);
    if (isNavOut) {
      // Fade lens out in place — do NOT slide it backward across the bar!
      tabsEl.className = 'glass-surface nav-out';
      lastLensZone = zone;
      lastLensTab = tab;
      lastLensNav = nav;
      return;
    }
    var isTabFocus = zone === 'nav' && nav >= 1 && nav <= vis.length;
    var activeTabId = isTabFocus ? vis[nav - 1].tabId : tab;
    var visIdx = -1;
    for (var i = 0; i < vis.length; i++) {
      if (vis[i].tabId === activeTabId) { visIdx = i; break; }
    }
    if (visIdx < 0) visIdx = 0;
    var metric = getTabMetric(visIdx);
    if (!metric) return;
    lens.style.transform = 'translate3d(' + metric.left + 'px, 0, 0)';
    lens.style.width = metric.width + 'px';
    tabsEl.className = 'glass-surface' + (isTabFocus ? ' nav-focus' : '');
    lastLensZone = zone;
    lastLensTab = tab;
    lastLensNav = nav;
  }

  function useOldBroadcast() {
    if (pv.webos) return parseInt(pv.webos, 10) <= 4;
    var ua = (typeof navigator !== 'undefined' && navigator && navigator.userAgent) ? String(navigator.userAgent) : '';
    return /Chrome\/(3[0-9]|4[0-9]|5[0-9]|6[0-8])\./.test(ua);
  }
  function anyModalOrOverlayOpen() {
    return !!(panelMode || searchOpen || haDrawerOpen || wallModalOpen || nightModalOpen || scenicModalOpen ||
      colorModalOpen || variantModalOpen || inputColorModalOpen || haModeModalOpen || metricsModalOpen ||
      widgetsModalOpen || mediaModalOpen || topShelfModalOpen || topShelfUsersModalOpen ||
      advModalOpen || tileVisualsModalOpen || mergeModalOpen || unmergeModalOpen || hideAppsModalOpen ||
      hideHaModalOpen || svgModalOpen || themeModalOpen || statusBarModalOpen || arrangeMode ||
      haArrangeMode || haSubArrangeMode || scenicModeActive || frameModeActive || sleepDimActive);
  }
  function makeVideoTarget(kind, key, mime, src, badge, title, fallbackMime, fallbackSrc, unused) {
    return { mode: 'video', kind: kind, key: key, mime: mime, fallbackMime: fallbackMime || '', src: src, fallbackSrc: fallbackSrc || '', badge: badge, title: title, unused: !!unused };
  }
  function getPreviewTarget() {
    if (prefs.livePreview === false || !loaded || covered || document.hidden || zone !== 'grid' || anyModalOrOverlayOpen()) return null;
    if (tab !== 0 && tab !== 2) return null;
    var it = view[index];
    if (!it) return null;
    var bcMime = useOldBroadcast() ? 'service/webos-broadcast' : 'service/webos-broadcast-preview';
    if (it.kind === 'input' && it.tuner) {
      var fbSrc = (allChannels.length && allChannels[0] && allChannels[0].id) ? ('tv://' + allChannels[0].id) : '';
      return makeVideoTarget('tuner', 'tuner:' + it.id, bcMime, 'tv://', 'LIVE TV', it.title, 'service/webos-broadcast', fbSrc, false);
    }
    if (it.kind === 'input') {
      var labelStr = String(it.id || '') + ' ' + String(it.title || '');
      var cm = labelStr.match(/comp(?:onent)?[\s_-]*([1-9])?/i);
      if (cm) { var compN = cm[1] || '1'; return makeVideoTarget('ext', 'ext:comp:' + compN, 'service/webos-external', 'ext://comp:' + compN, 'COMPONENT', it.title, '', '', it.unused); }
      var am = labelStr.match(/(?:^|[^a-z])(av|composite)[\s_-]*([1-9])?/i);
      if (am) { var avN = am[2] || '1'; return makeVideoTarget('ext', 'ext:av:' + avN, 'service/webos-external', 'ext://av:' + avN, 'AV', it.title, '', '', it.unused); }
      var hm = labelStr.match(/hdmi[\s_-]*([1-9])/i);
      var port = (it.port > 0 && !isWirelessOrMiscInput(it)) ? it.port : (hm ? parseInt(hm[1], 10) : 0);
      if (port > 0) return makeVideoTarget('hdmi', 'hdmi:' + port, 'service/webos-external', 'ext://hdmi:' + port, 'HDMI ' + port, it.title, '', '', it.unused);
      return { mode: 'card', kind: 'input-card', key: 'incard:' + it.id, badge: it.brand === 'airplay' ? 'AIRPLAY' : (it.brand === 'screenshare' ? 'SCREEN SHARE' : 'INPUT'), title: it.title, sub: it.desc || (it.unused ? 'Ready when connected' : 'Press OK to open'), logo: it.icon || '', brand: it.brand || 'hdmi' };
    }
    if (it.kind === 'channel' && it.id) {
      return makeVideoTarget('channel', 'ch:' + it.id, bcMime, 'tv://' + it.id, it.radio ? 'RADIO' : (it.channelNumber ? 'CH ' + it.channelNumber : 'TV'), it.title, 'service/webos-broadcast', '', false);
    }
    return null;
  }
  function releasePreviewVideo() {
    var v = $('pvVideo');
    if (!v) return;
    v.onplaying = null; v.oncanplay = null; v.onloadeddata = null; v.onerror = null;
    v.onwaiting = null; v.onstalled = null; v.ontimeupdate = null; v.onloadedmetadata = null;
    v.onended = null; v.onseeked = null;
    try { v.pause(); } catch (e) {}
    while (v.firstChild) v.removeChild(v.firstChild);
    if (v.getAttribute('src') !== null) v.removeAttribute('src');
    try { v.load(); } catch (e) {}
  }
  function stopPreview() {
    pv.gen++;
    clearTimeout(pv.dwell); clearTimeout(pv.start); clearTimeout(pv.retry);
    pv.dwell = pv.start = pv.retry = null;
    pv.key = '';
    releasePreviewVideo();
    var box = $('inputPreview');
    if (box) { box.className = ''; box.setAttribute('aria-hidden', 'true'); }
  }
  function showCardPreview(target, gen) {
    if (gen !== pv.gen || covered || document.hidden) return;
    releasePreviewVideo();
    var box = $('inputPreview');
    if (!box) return;
    text($('pvBadge'), target.badge || '');
    text($('pvTitle'), target.title || '');
    text($('pvCardSub'), target.sub || '');
    var logoBox = $('pvCardLogo'), fbBrand = target.brand || 'tv';
    function renderFallbackLogo() {
      logoBox.innerHTML = '';
      var fb = GlassLogos.buildBrandSvg(fbBrand, 'logo-sm') || GlassLogos.buildBrandSvg('tv', 'logo-sm');
      if (fb) logoBox.appendChild(fb);
    }
    if (logoBox) {
      if (target.logo) {
        logoBox.innerHTML = '';
        var img = document.createElement('img');
        img.alt = '';
        img.src = target.logo;
        img.onerror = renderFallbackLogo;
        logoBox.appendChild(img);
      } else {
        renderFallbackLogo();
      }
    }
    box.className = 'on card-mode pv-input';
    box.setAttribute('aria-hidden', 'false');
  }
  function startVideoPreview(target, gen, retried, mimeOverride, srcOverride) {
    if (gen !== pv.gen || covered || document.hidden) return;
    if (window.Glasshouse && Glasshouse._isMock) {
      showCardPreview({ mode: 'card', kind: target.kind, key: target.key, badge: target.badge, title: 'Live Preview (' + target.badge + ')', sub: 'Hardware preview runs on webOS TV', logo: '', brand: target.kind === 'tuner' || target.kind === 'channel' ? 'tv' : 'hdmi' }, gen);
      return;
    }
    var box = $('inputPreview'), v = $('pvVideo');
    if (!box || !v) return;
    releasePreviewVideo();
    text($('pvBadge'), target.badge || '');
    text($('pvTitle'), target.title || '');
    text($('pvNote'), target.unused ? 'No signal' : 'No picture');
    box.className = 'on';
    box.setAttribute('aria-hidden', 'false');
    v.muted = v.defaultMuted = true;
    try { v.volume = 0; } catch (e) {}
    var mime = mimeOverride || target.mime, src = srcOverride || target.src;
    var s = document.createElement('source');
    s.setAttribute('type', mime);
    s.setAttribute('src', src);
    v.appendChild(s);
    clearTimeout(pv.start);
    pv.start = setTimeout(function () {
      if (gen !== pv.gen) return;
      text($('pvNote'), target.unused ? 'No signal' : 'No picture');
      box.classList.add('blank');
    }, 8000);
    v.onplaying = v.oncanplay = v.onloadeddata = function () {
      if (gen !== pv.gen) return;
      clearTimeout(pv.start);
      box.classList.remove('blank');
      box.classList.add('pv-live');
    };
    v.onerror = function () {
      if (gen !== pv.gen) return;
      clearTimeout(pv.start);
      releasePreviewVideo();
      if (!retried) {
        var nextMime = (target.fallbackMime && mime !== target.fallbackMime) ? target.fallbackMime : mime;
        var nextSrc = (target.fallbackSrc && src !== target.fallbackSrc) ? target.fallbackSrc : src;
        pv.retry = setTimeout(function () { pv.retry = null; startVideoPreview(target, gen, true, nextMime, nextSrc); }, 300);
      } else {
        text($('pvNote'), target.unused ? 'No signal' : 'No picture');
        box.classList.add('blank');
      }
    };
    try { v.load(); } catch (e) {}
    try { var pr = v.play(); if (pr && pr.then) pr.then(null, function () {}); } catch (e) {}
  }
  function followPreview() {
    var target = getPreviewTarget();
    if (!target) { if (pv.key || pv.dwell || pv.start || pv.retry) stopPreview(); return; }
    if (target.key === pv.key) return;
    stopPreview();
    pv.key = target.key;
    var gen = ++pv.gen;
    if (target.mode === 'card') {
      pv.dwell = setTimeout(function () { pv.dwell = null; showCardPreview(target, gen); }, 140);
    } else {
      pv.dwell = setTimeout(function () { pv.dwell = null; startVideoPreview(target, gen, false, '', ''); }, 450);
    }
  }

  function updateFocus(immediateHero) {
    var vis = getVisibleTabs();

    var targetTile = (zone === 'grid' && gridTiles[index]) ? gridTiles[index] : null;
    if (focusedTileEl !== targetTile) {
      if (focusedTileEl) {
        focusedTileEl.classList.remove('focus');
        focusedTileEl.setAttribute('aria-current', 'false');
      }
      if (targetTile) {
        targetTile.classList.add('focus');
        targetTile.setAttribute('aria-current', 'true');
      }
      focusedTileEl = targetTile;
    }

    updateStageClasses();

    var targetSelectedTab = getTabButtonById(tab);
    if (selectedTabEl !== targetSelectedTab) {
      if (selectedTabEl) selectedTabEl.classList.remove('selected');
      if (targetSelectedTab) targetSelectedTab.classList.add('selected');
      selectedTabEl = targetSelectedTab;
    }

    var targetFocusedTab = (zone === 'nav' && nav >= 1 && nav <= vis.length) ? vis[nav - 1].btn : null;
    if (focusedTabEl !== targetFocusedTab) {
      if (focusedTabEl) focusedTabEl.classList.remove('focus');
      if (targetFocusedTab) targetFocusedTab.classList.add('focus');
      focusedTabEl = targetFocusedTab;
      clearTimeout(navAutoSwitchTimer);
      navAutoSwitchTimer = null;
    }

    var isHaFocus = zone === 'nav' && nav === 0;
    if (isHaFocus !== lastHaFocus) {
      lastHaFocus = isHaFocus;
      if ($('haBtn')) $('haBtn').classList.toggle('focus', isHaFocus && prefs.haMode !== 'right');
      if ($('haRightBtn')) $('haRightBtn').classList.toggle('focus', isHaFocus && prefs.haMode === 'right');
    }

    var isCtrlFocus = zone === 'nav' && nav === CTRL_NAV;
    if (isCtrlFocus !== lastCtrlFocus) {
      lastCtrlFocus = isCtrlFocus;
      $('controlBtn').classList.toggle('focus', isCtrlFocus);
    }

    if (zone === 'nav' || tab !== lastLensTab || lastLensZone === 'nav') {
      if (zone === 'nav' || tab !== lastLensTab || lastLensZone !== zone || nav !== lastLensNav) {
        positionTabLens();
      }
    }

    if (targetFocusedTab) {
      var hovTabId = +targetFocusedTab.getAttribute('data-tab');
      if (hovTabId !== tab && hovTabId !== 3 && !navAutoSwitchTimer) {
        (function (tid, keepNav, targetBtn) {
          navAutoSwitchTimer = setTimeout(function () {
            navAutoSwitchTimer = null;
            if (zone === 'nav' && focusedTabEl === targetBtn && tab !== tid) {
              zone = 'nav';
              nav = keepNav;
              changeTab(tid, true);
            }
          }, 220);
        })(hovTabId, nav, targetFocusedTab);
      }
    }

    var playBtn = $('heroPlayBtn');
    if (playBtn) {
      playBtn.classList.toggle('focus', zone === 'hero' && jfShelfActive && heroFocusIdx === 0);
      playBtn.setAttribute('aria-hidden', jfShelfActive ? 'false' : 'true');
    }
    var timerBtn = $('heroTimerBar');
    if (timerBtn) {
      timerBtn.classList.toggle('focus', zone === 'hero' && jfShelfActive && heroFocusIdx === 1);
      timerBtn.setAttribute('aria-hidden', jfShelfActive ? 'false' : 'true');
    }

    var focusedItem = view[index];
    if ((zone === 'grid' || zone === 'hero') && focusedItem && !arrangeMode) {
      scheduleHero(focusedItem, !!immediateHero);
    } else if (jfShelfActive && zone !== 'nav' && zone !== 'media') {
      if (prefs.jellyfinKeepShelf && tab === 0 && (zone === 'grid' || zone === 'hero')) {
        return;
      }
      clearJfShelf();
      if (focusedItem) {
        heroKey = '';
        drawHero(focusedItem, true);
      }
    }

    var sh = $('dockShimmer');
    if (sh && (prefs.dockGlassLevel || (prefs.dockGlassFx === false ? 'off' : 'high')) === 'ultra') {
      if (tab === 0 && zone === 'grid' && index >= 0 && index < 6) {
        var sx = Math.round(index * 288 - 75);
        sh.style.webkitTransform = 'translate3d(' + sx + 'px, 0, 0) skewX(-18deg)';
        sh.style.transform = 'translate3d(' + sx + 'px, 0, 0) skewX(-18deg)';
        sh.style.opacity = '1';
      } else {
        sh.style.opacity = '0.22';
      }
    }

    pointerArmed = false;
    followPreview();
  }

  // ------------------------------------------------------------------
  // Hero & Jellyfin Top Shelf + Litefin Integration
  // ------------------------------------------------------------------
  var JELLYFIN_APP_RE = /(jellyfin|litefin|lightfin|moonfin|findroid|fladder|streamyfin)/i;
  var jfShelfActive = false;
  var jfShelfItem = null;
  var jfSuggestions = [];
  var jfSuggestionsTs = 0;
  var jfSuggestionIdx = 0;
  var jfSuggestionsBusy = false;
  var jfResolvedUserId = '';
  var jfResolvedUserFor = '';
  var jfAutoTimer = null;
  var jfPreloadedImgs = [];
  var jfLastLeftTs = 0;
  var heroFocusIdx = 0; // 0 = Play button, 1 = 30s slim bar under description
  var jfSearchQuery = '';
  var jfSearchResults = [];
  var jfSearchTimer = null;
  var jfSearchXhr = null;

  function sanitizeJellyfinUrl(v) {
    var s = String(v || '').replace(/^\s+|\s+$/g, '').replace(/\/+$/, '');
    if (!s || s.length > 200) return '';
    if (!/^https?:\/\/[^\s\/?#]+(\/[^\s?#]*)?$/i.test(s)) return '';
    return s;
  }

  function sanitizeJellyfinApiKey(v) {
    return String(v || '').replace(/\s+/g, '').slice(0, 120);
  }

  function sanitizeJellyfinUser(v) {
    return String(v || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  }

  function isJellyfinConfigured() {
    return !!(prefs.jellyfinUrl && prefs.jellyfinApiKey);
  }

  function isJellyfinApp(item) {
    if (!item || item.kind !== 'app') return false;
    return JELLYFIN_APP_RE.test(String(item.id || '') + ' ' + String(item.title || ''));
  }

  var jfCurtainTimer = null;
  var jfTimerFlip = false;
  function stopJfAutoTimer() {
    clearTimeout(jfAutoTimer);
    jfAutoTimer = null;
    var bar = $('heroTimerBar');
    if (bar) bar.classList.remove('running');
    var fill = $('heroTimerFill');
    if (fill) {
      fill.style.webkitAnimation = 'none';
      fill.style.animation = 'none';
      fill.style.webkitTransform = 'scaleX(0)';
      fill.style.transform = 'scaleX(0)';
    }
  }

  function startJfAutoTimer() {
    stopJfAutoTimer();
    if (prefs.jfEnabled === false) return;
    if (covered || document.hidden || scenicModeActive || sleepDimActive) return;
    var sec = (typeof prefs.jfAutoSec === 'number') ? prefs.jfAutoSec : 30;
    if (!jfShelfActive || jfSuggestions.length < 2 || sec <= 0) return;
    var bar = $('heroTimerBar');
    var fill = $('heroTimerFill');
    jfTimerFlip = !jfTimerFlip;
    var animName = jfTimerFlip ? 'jfTimerFillA' : 'jfTimerFillB';
    if (bar) bar.classList.add('running');
    if (fill) {
      fill.style.webkitTransform = '';
      fill.style.transform = '';
      fill.style.webkitAnimation = animName + ' ' + sec + 's linear forwards';
      fill.style.animation = animName + ' ' + sec + 's linear forwards';
    }
    jfAutoTimer = setTimeout(function () {
      jfAutoTimer = null;
      if (prefs.jfEnabled === false || !jfShelfActive || covered || scenicModeActive || sleepDimActive || document.hidden) {
        stopJfAutoTimer();
        return;
      }
      cycleJfShelf(1);
    }, sec * 1000);
  }

  function resetJellyfinState() {
    stopJfAutoTimer();
    jfSuggestions = [];
    jfSuggestionsTs = 0;
    jfSuggestionIdx = 0;
    jfSuggestionsBusy = false;
    jfPreloadedImgs = [];
    jfResolvedUserId = '';
    jfResolvedUserFor = '';
    jfSearchQuery = '';
    jfSearchResults = [];
    if (jfSearchXhr) { try { jfSearchXhr.abort(); } catch (e) {} jfSearchXhr = null; }
    if (jfShelfActive) clearJfShelf();
    if (zone === 'grid' && view[index] && isJellyfinApp(view[index])) {
      heroKey = '';
      scheduleHero(view[index], true);
    }
  }

  function launchLitefinItem(itemId, title) {
    var cleanId = String(itemId || '');
    var cleanTitle = String(title || '');
    if (!/^[A-Za-z0-9-]{1,64}$/.test(cleanId)) {
      Glasshouse.open('app', 'org.litefin.app', function (err) {
        if (err) toast(err.message || 'Could not open Litefin');
      });
      return;
    }
    if (typeof window.PalmServiceBridge === 'function') {
      try {
        var br = new window.PalmServiceBridge();
        br.onservicecallback = function (resStr) {
          try {
            var r = JSON.parse(resStr || '{}');
            if (r && r.returnValue === false) {
              Glasshouse.open('app', 'org.litefin.app', function (err) {
                if (err) toast(err.message || 'Could not open Litefin');
              });
            }
          } catch (e) {}
        };
        br.call('luna://com.webos.applicationManager/launch', JSON.stringify({
          id: 'org.litefin.app',
          params: { itemId: cleanId, title: cleanTitle }
        }));
        recordRecent('org.litefin.app');
        return;
      } catch (e) {}
    }
    Glasshouse.open('app', 'org.litefin.app', function (err) {
      if (err) toast(err.message || 'Could not open Litefin');
    });
  }

  function formatJfTicks(ticks) {
    var totalSec = Math.floor((Number(ticks) || 0) / 10000000);
    if (totalSec <= 0) return '';
    var h = Math.floor(totalSec / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    var mm = (h > 0 && m < 10) ? ('0' + m) : String(m);
    var ss = s < 10 ? ('0' + s) : String(s);
    return h > 0 ? (h + ':' + mm + ':' + ss) : (mm + ':' + ss);
  }

  function jfMapItem(base, item, isNextUp, isResume) {
    if (!item || !item.Id || !item.Name) return null;
    var isEpisode = (item.Type === 'Episode');
    var kind = (item.Type === 'Series' || isEpisode) ? 'Series' : 'Movie';
    var year = typeof item.ProductionYear === 'number' ? item.ProductionYear : '';
    var genres = Array.isArray(item.Genres) ? item.Genres.slice(0, 3).join(', ') : '';
    var overview = typeof item.Overview === 'string' ? item.Overview.replace(/\s+/g, ' ').trim() : '';
    var fallbackDesc = kind + (year ? ' \u00B7 ' + year : '') + (genres ? ' \u00B7 ' + genres : '');
    var desc = overview || fallbackDesc;
    var posterTag = item.ImageTags && typeof item.ImageTags.Primary === 'string' ? item.ImageTags.Primary : '';
    var poster = posterTag ? (base + '/Items/' + encodeURIComponent(item.Id) + '/Images/Primary?maxHeight=360&tag=' + encodeURIComponent(posterTag)) : '';
    var backdropTag = (Array.isArray(item.BackdropImageTags) && item.BackdropImageTags.length) ? item.BackdropImageTags[0] : '';
    var parentBdTag = (Array.isArray(item.ParentBackdropImageTags) && item.ParentBackdropImageTags.length) ? item.ParentBackdropImageTags[0] : '';
    var parentBdId = item.ParentBackdropItemId || item.SeriesId || item.Id;
    var backdrop = '';
    if (backdropTag) {
      backdrop = base + '/Items/' + encodeURIComponent(item.Id) + '/Images/Backdrop/0?maxWidth=1920&tag=' + encodeURIComponent(backdropTag);
    } else if (parentBdTag && parentBdId) {
      backdrop = base + '/Items/' + encodeURIComponent(parentBdId) + '/Images/Backdrop/0?maxWidth=1920&tag=' + encodeURIComponent(parentBdTag);
    } else if (posterTag) {
      backdrop = base + '/Items/' + encodeURIComponent(item.Id) + '/Images/Primary?maxWidth=1920&tag=' + encodeURIComponent(posterTag);
    } else if (item.SeriesPrimaryImageTag && item.SeriesId) {
      backdrop = base + '/Items/' + encodeURIComponent(item.SeriesId) + '/Images/Primary?maxWidth=1920&tag=' + encodeURIComponent(item.SeriesPrimaryImageTag);
    }
    var displayTitle = ((isNextUp || isResume) && isEpisode && item.SeriesName) ? (item.SeriesName + ' \u2014 ' + item.Name) : String(item.Name);
    var epCode = (isEpisode && typeof item.ParentIndexNumber === 'number' && typeof item.IndexNumber === 'number')
      ? ('S' + item.ParentIndexNumber + 'E' + item.IndexNumber) : '';
    var eyebrow = isResume
      ? ('CONTINUE WATCHING' + (epCode ? ' \u00B7 ' + epCode : ''))
      : (isNextUp ? ('NEXT UP' + (epCode ? ' \u00B7 ' + epCode : '')) : ('JELLYFIN \u00B7 ' + kind.toUpperCase() + (year ? ' \u00B7 ' + year : '')));
    if (isNextUp) {
      desc = 'Next up' + (epCode ? ' (' + epCode + ')' : '') + ' \u2014 ' + desc;
    }
    var resumeTime = (isResume && item.UserData && item.UserData.PlaybackPositionTicks) ? formatJfTicks(item.UserData.PlaybackPositionTicks) : '';
    return {
      itemId: String(item.Id),
      title: displayTitle,
      kind: kind,
      year: year,
      sub: kind + (year ? ' \u00B7 ' + year : ''),
      eyebrow: eyebrow,
      desc: desc,
      poster: poster,
      backdrop: backdrop,
      resumeTime: resumeTime
    };
  }

  function jfRawGet(pathQuery, cb) {
    var base = prefs.jellyfinUrl;
    var key = prefs.jellyfinApiKey;
    if (!base || !key) { cb(null); return null; }
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', base + pathQuery, true);
      xhr.timeout = 6000;
      xhr.setRequestHeader('Authorization', 'MediaBrowser Client="Glass TV", Token="' + key + '"');
      xhr.setRequestHeader('Accept', 'application/json');
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        if (xhr.status >= 200 && xhr.status < 300) {
          try { cb(JSON.parse(xhr.responseText || '{}')); return; } catch (e) {}
        }
        cb(null);
      };
      xhr.ontimeout = function () { cb(null); };
      xhr.onerror = function () { cb(null); };
      xhr.send();
      return xhr;
    } catch (e) {
      cb(null);
      return null;
    }
  }

  function jfQueryItems(pathQuery, cb, isNextUp, isResume) {
    var base = prefs.jellyfinUrl;
    return jfRawGet(pathQuery, function (data) {
      if (!data) { cb(null); return; }
      var list = Array.isArray(data.Items) ? data.Items : [];
      var out = [];
      for (var i = 0; i < list.length; i++) {
        var mapped = jfMapItem(base, list[i], !!isNextUp, !!isResume);
        if (mapped) out.push(mapped);
      }
      cb(out);
    });
  }

  function jfResolveUserId(cb) {
    var want = sanitizeJellyfinUser(prefs.jellyfinUser);
    if (!want) { cb(''); return; }
    if (jfResolvedUserId && jfResolvedUserFor === want) { cb(jfResolvedUserId); return; }
    jfRawGet('/Users', function (users) {
      if (!Array.isArray(users)) { cb(''); return; }
      var lower = want.toLowerCase();
      for (var i = 0; i < users.length; i++) {
        var u = users[i];
        if (!u || !u.Id) continue;
        if (String(u.Id).toLowerCase() === lower || String(u.Name || '').toLowerCase() === lower) {
          jfResolvedUserId = String(u.Id);
          jfResolvedUserFor = want;
          cb(jfResolvedUserId);
          return;
        }
      }
      cb('');
    });
  }

  function preloadNextJfBackdrop() {
    jfPreloadedImgs = [];
    if (prefs.jfEnabled === false || jfSuggestions.length < 2) return;
    var nextIdx = (jfSuggestionIdx + 1) % jfSuggestions.length;
    var nextItem = jfSuggestions[nextIdx];
    if (nextItem && nextItem.backdrop) {
      var preImg = new Image();
      preImg.src = nextItem.backdrop;
      jfPreloadedImgs.push(preImg);
    }
  }

  function ensureJfSuggestions(onReady) {
    if (prefs.jfEnabled === false) return;
    if (!isJellyfinConfigured()) return;
    var now = Date.now();
    if (jfSuggestions.length && (now - jfSuggestionsTs) < 300000) {
      if (onReady) onReady();
      return;
    }
    if (jfSuggestionsBusy) return;
    jfSuggestionsBusy = true;

    function fetchRoll(specialList) {
      var maxTitles = Math.max(1, Math.min(12, Number(prefs.jfTitleCount) || 5));
      var roll = Array.isArray(specialList) ? specialList.slice(0, maxTitles) : [];
      var need = maxTitles - roll.length;
      if (need <= 0) {
        jfSuggestionsBusy = false;
        jfSuggestions = roll;
        jfSuggestionsTs = Date.now();
        if (jfSuggestionIdx >= jfSuggestions.length) jfSuggestionIdx = 0;
        if (onReady) onReady();
        return;
      }
      var itemTypes = prefs.jfContentType === 'movies' ? 'Movie' : (prefs.jfContentType === 'shows' ? 'Series' : 'Movie,Series');
      jfQueryItems('/Items?IncludeItemTypes=' + itemTypes + '&Recursive=true&SortBy=Random&Limit=' + need + '&Fields=Genres,ProductionYear,Overview,BackdropImageTags&EnableTotalRecordCount=false', function (items) {
        jfSuggestionsBusy = false;
        if (items && items.length) {
          for (var i = 0; i < items.length && roll.length < maxTitles; i++) {
            var dup = false;
            for (var r = 0; r < roll.length; r++) { if (roll[r].itemId === items[i].itemId) { dup = true; break; } }
            if (!dup) roll.push(items[i]);
          }
        }
        if (roll.length) {
          jfSuggestions = roll;
          jfSuggestionsTs = Date.now();
          if (jfSuggestionIdx >= jfSuggestions.length) jfSuggestionIdx = 0;
          preloadNextJfBackdrop();
          if (onReady) onReady();
        }
      }, false, false);
    }

    if (sanitizeJellyfinUser(prefs.jellyfinUser)) {
      var maxTitles = Math.max(1, Math.min(12, Number(prefs.jfTitleCount) || 5));
      var nextUpLimit = maxTitles >= 11 ? 3 : (maxTitles >= 6 ? 2 : 1);
      var wantResume = (maxTitles >= 8 && maxTitles <= 10);
      jfResolveUserId(function (uid) {
        if (!uid) { fetchRoll([]); return; }
        jfQueryItems('/Shows/NextUp?UserId=' + encodeURIComponent(uid) + '&Limit=' + nextUpLimit + '&Fields=Genres,ProductionYear,Overview,BackdropImageTags&EnableTotalRecordCount=false', function (nextItems) {
          var combined = Array.isArray(nextItems) ? nextItems.slice() : [];
          if (wantResume) {
            jfQueryItems('/Users/' + encodeURIComponent(uid) + '/Items/Resume?Limit=1&IncludeItemTypes=Movie,Episode&Fields=Genres,ProductionYear,Overview,BackdropImageTags&EnableTotalRecordCount=false', function (resItems) {
              if (Array.isArray(resItems) && resItems.length) combined.unshift(resItems[0]);
              fetchRoll(combined);
            }, false, true);
          } else {
            fetchRoll(combined);
          }
        }, true, false);
      });
    } else {
      fetchRoll([]);
    }
  }

  function applyJfShelfBackdrop(skipFade) {
    if (!skipFade && prefs.jfEnabled === false) return;
    if (scenicModeActive) return;
    var wallUrl = currentWallpaperUrl();
    var targetBg = wallUrl ? 'url("' + wallUrl + '")' : 'none';
    if ($('wallpaper') && $('wallpaper').style.backgroundImage !== targetBg) {
      var curtain = !skipFade ? $('jfWallCurtain') : null;
      if (curtain) {
        clearTimeout(jfCurtainTimer);
        curtain.classList.remove('fade-out');
        curtain.classList.add('fading');
      }
      $('wallpaper').style.backgroundImage = targetBg;
      if (curtain) {
        jfCurtainTimer = setTimeout(function () {
          curtain.classList.remove('fading');
          curtain.classList.add('fade-out');
          jfCurtainTimer = setTimeout(function () {
            curtain.classList.remove('fade-out');
            jfCurtainTimer = null;
          }, 440);
        }, 16);
      }
      if (jfShelfActive && jfShelfItem && jfShelfItem.backdrop === wallUrl) {
        var chk = new Image();
        var expectedUrl = wallUrl;
        chk.onerror = function () {
          setTimeout(function () {
            if (!jfShelfActive || !jfShelfItem || jfShelfItem.backdrop !== expectedUrl) return;
            var retry = new Image();
            retry.onload = function () {
              if (jfShelfActive && jfShelfItem && jfShelfItem.backdrop === expectedUrl && $('wallpaper')) {
                $('wallpaper').style.backgroundImage = 'url("' + expectedUrl + '")';
              }
            };
            retry.onerror = function () {
              if (jfShelfActive && jfShelfItem && jfShelfItem.poster && $('wallpaper')) {
                $('wallpaper').style.backgroundImage = 'url("' + jfShelfItem.poster + '")';
              }
            };
            retry.src = expectedUrl;
          }, 600);
        };
        chk.src = expectedUrl;
      }
    }
    if (jfShelfActive) {
      activeFrostUrl = '';
      setFrostCss('');
      setDockGlassCss('');
    } else {
      setTimeout(function () {
        if (!jfShelfActive && !covered) applyFrostUrl(currentFrostSourceUrl());
      }, 90);
    }
  }

  function renderJfShelfDots() {
    var dotsEl = $('heroShelfDots');
    if (!dotsEl) return;
    var count = jfSuggestions.length;
    if (!jfShelfActive || count < 2) {
      dotsEl.innerHTML = '';
      return;
    }
    var html = '';
    for (var i = 0; i < count; i++) {
      html += '<span class="hero-shelf-dot' + (i === jfSuggestionIdx ? ' active' : '') + '"></span>';
    }
    dotsEl.innerHTML = html;
  }

  function formatJfEyebrow(sug) {
    var mode = prefs.jfEyebrowMode || 'off';
    if (mode === 'off') return '';
    var k = String(sug.kind || 'Movie').toUpperCase();
    var y = sug.year ? String(sug.year) : '';
    if (mode === 'type') return k;
    if (mode === 'type_year') return k + (y ? ' \u00B7 ' + y : '');
    if (mode === 'provider_type') return 'JELLYFIN \u00B7 ' + k;
    return 'JELLYFIN \u00B7 ' + k + (y ? ' \u00B7 ' + y : '');
  }

  function applyJfShelf(sug) {
    if (!sug) return;
    jfShelfActive = true;
    jfShelfItem = sug;
    text($('eyebrow'), formatJfEyebrow(sug));
    text($('heroTitle'), sug.title);
    var descEl = $('heroDesc');
    if (descEl) {
      descEl.className = '';
      text(descEl, sug.desc);
    }
    var playBtn = $('heroPlayBtn');
    if (playBtn) {
      playBtn.classList.toggle('focus', zone === 'hero' && heroFocusIdx === 0);
      playBtn.setAttribute('aria-hidden', 'false');
      var playLbl = playBtn.querySelector('span');
      if (playLbl) text(playLbl, sug.resumeTime ? ('Play \u00B7 ' + sug.resumeTime) : 'Play');
    }
    var timerBtn = $('heroTimerBar');
    if (timerBtn) {
      timerBtn.classList.toggle('focus', zone === 'hero' && heroFocusIdx === 1);
      timerBtn.setAttribute('aria-hidden', 'false');
    }
    updateStageClasses();
    applyJfShelfBackdrop();
    renderJfShelfDots();
    preloadNextJfBackdrop();
    startJfAutoTimer();
  }

  function clearJfShelf() {
    stopJfAutoTimer();
    jfPreloadedImgs = [];
    clearTimeout(jfCurtainTimer);
    jfCurtainTimer = null;
    var curtain = $('jfWallCurtain');
    if (curtain) curtain.classList.remove('fading', 'fade-out');
    if (!jfShelfActive && !jfShelfItem) return;
    jfShelfActive = false;
    jfShelfItem = null;
    heroFocusIdx = 0;
    if (zone === 'hero') zone = 'grid';
    var playBtn = $('heroPlayBtn');
    if (playBtn) {
      playBtn.classList.remove('focus');
      playBtn.setAttribute('aria-hidden', 'true');
    }
    var timerBtn = $('heroTimerBar');
    if (timerBtn) {
      timerBtn.classList.remove('focus');
      timerBtn.setAttribute('aria-hidden', 'true');
    }
    updateStageClasses();
    applyJfShelfBackdrop(true);
  }

  function cycleJfShelf(dir) {
    if (!jfSuggestions.length) return;
    jfSuggestionIdx = (jfSuggestionIdx + dir + jfSuggestions.length) % jfSuggestions.length;
    applyJfShelf(jfSuggestions[jfSuggestionIdx]);
  }

  function scheduleHero(item, immediate) {
    clearTimeout(heroTimer);
    if (immediate) {
      drawHero(item, true);
      return;
    }
    heroTimer = setTimeout(function () {
      drawHero(item, false);
    }, 210);
  }

  function drawHero(item, immediate) {
    var inHeroOrGrid = (zone === 'grid' || zone === 'hero');
    var wantShelf = prefs.jfEnabled !== false && isJellyfinConfigured() && tab === 0 && (
      (inHeroOrGrid && isJellyfinApp(item)) ||
      (prefs.jellyfinKeepShelf && (inHeroOrGrid || zone === 'nav'))
    );
    if (wantShelf) {
      if (jfSuggestions.length) {
        if (jfShelfActive && (prefs.jellyfinKeepShelf && tab === 0 || (heroKey && heroKey.indexOf(item.kind + ':' + item.id + ':jf:') === 0))) {
          return;
        }
        if (!jfShelfActive) jfSuggestionIdx = (jfSuggestionIdx + 1) % jfSuggestions.length;
        heroKey = item.kind + ':' + item.id + ':jf:' + jfSuggestionIdx;
        applyJfShelf(jfSuggestions[jfSuggestionIdx]);
        return;
      }
      ensureJfSuggestions(function () {
        if ((zone === 'grid' || zone === 'hero') && view[index] && view[index].id === item.id) {
          heroKey = '';
          drawHero(view[index], true);
        }
      });
    } else if (jfShelfActive) {
      if (prefs.jellyfinKeepShelf && tab === 0 && (zone === 'grid' || zone === 'hero')) {
        return;
      }
      clearJfShelf();
    }

    var key = item.kind + ':' + item.id + ':' + prefs.iconStyle;
    if (heroKey === key) return;
    heroKey = key;

    text($('eyebrow'), '');
    text($('heroTitle'), item.title);
    var descEl = $('heroDesc');
    if (descEl) descEl.className = 'is-tip';
    if (item.kind === 'ha' && item.entity) {
      text(descEl, (item.entity.valueText || (item.entity.active ? 'On' : 'Off')) + ' · Press OK to toggle.');
    } else if (item.kind === 'input') {
      var portLabel = item.tuner ? 'Live TV Tuner' : ('HDMI ' + item.port);
      text(descEl, portLabel + ' · ' + (item.unused ? 'Ready when a device is connected.' : 'Press OK to switch input.'));
    } else if (item.kind === 'channel') {
      text(descEl, (item.radio ? 'Radio channel' : 'Broadcast channel') + ' · Press OK to tune.');
    } else if (item.kind === 'utility') {
      text(descEl, item.desc || 'Press OK to open.');
    } else {
      text(descEl, 'OK Open \u00B7 Hold Move');
    }
  }

  // ------------------------------------------------------------------
  // Tab Switching & Launching
  // ------------------------------------------------------------------
  function animateGridTabSwitch(dir) {
    var clip = $('gridClip');
    if (!clip) return;
    clip.classList.remove('tab-slide-r-a', 'tab-slide-r-b', 'tab-slide-l-a', 'tab-slide-l-b');
    if (prefs.animSpeed === 'instant') return;
    tabSlideFlip = !tabSlideFlip;
    clip.classList.add((dir >= 0 ? 'tab-slide-r-' : 'tab-slide-l-') + (tabSlideFlip ? 'a' : 'b'));
  }

  function changeTab(nextTab, keepNavFocus) {
    if (nextTab === 3) {
      openSearch();
      return;
    }
    var prevTab = tab;
    var dir = (nextTab > prevTab) ? 1 : -1;
    if (prevTab === nextTab) {
      if (!keepNavFocus) {
        zone = 'grid';
        updateFocus(false);
      }
      return;
    }
    var prevGrid = $('grid' + prevTab);
    if (prevTab >= 0 && prevTab <= 2 && !restGridTimer && gridTiles.length && prevGrid) {
      if (focusedTileEl) {
        focusedTileEl.classList.remove('focus');
        focusedTileEl.setAttribute('aria-current', 'false');
        focusedTileEl = null;
      }
      tabDomCache[prevTab] = {
        mounted: true,
        view: view,
        gridTiles: gridTiles,
        inputSections: inputSections
      };
    }
    tab = nextTab;
    var nextGrid = activeGridEl();
    setActiveTabGrid(tab);
    if (!keepNavFocus) zone = 'grid';
    page = 0;
    index = 0;
    lastGrid = 0;
    heroKey = '';
    clearJfShelf();
    if (nextGrid) {
      nextGrid.style.transform = 'translate3d(0,0,0)';
      lastGridY = 0;
    }
    if (tab === 2 && !channelsLoaded) loadChannels();
    if (tabDomCache[nextTab] && nextGrid && tabDomCache[nextTab].mounted) {
      var cached = tabDomCache[nextTab];
      tabDomCache[nextTab] = null;
      cachedInputHdrs = null;
      cachedTileTops = null;
      view = cached.view;
      gridTiles = cached.gridTiles;
      inputSections = cached.inputSections;
      if (tab === 0 && prefs.haMode === 'dock') renderHaSubDock();
      updateFocus(true);
      animateGridTabSwitch(dir);
    } else {
      makeView(false, true);
      requestAnimationFrame(function () { animateGridTabSwitch(dir); });
    }
    if (zone === 'nav' && view[index]) {
      heroKey = '';
      drawHero(view[index], true);
    }
    syncMetricsWidget();
  }

  function launchItem(item) {
    if (!item) return;
    if (item.kind === 'ha' && item.entity) {
      var ent = item.entity;
      ent.active = !ent.active;
      ent.state = ent.active ? 'on' : 'off';
      ent.valueText = ent.active ? (typeof ent.pct === 'number' && ent.pct > 0 ? ent.pct + '%' : 'On') : 'Off';
      var tileEl = gridTiles[index];
      if (tileEl) {
        var artEl = tileEl.querySelector('.ha-home-art');
        if (artEl) {
          artEl.classList.toggle('on', !!ent.active);
          applyHaTintToEl(artEl, ent, true);
          var stEl = artEl.querySelector('.ha-home-state');
          if (stEl) text(stEl, ent.valueText);
        }
      }
        Glasshouse.ha.act(ent.id, 'toggle', function (err) {
        if (err) fetchHaEntities();
        else if (ent.domain === 'scene' || ent.domain === 'script') {
          setTimeout(function () { fetchHaEntities(); }, 700);
          setTimeout(function () { fetchHaEntities(); }, 1600);
          setTimeout(function () { fetchHaEntities(); }, 3000);
        } else {
          scheduleHaSync();
        }
      });
      return;
    }
    if (item.kind === 'utility') {
      if (item.id === 'apps') {
        zone = 'grid';
        changeTab(1);
      } else if (item.id === 'settings') {
        openPanel('controls');
      } else if (item.id === 'lghome') {
        Glasshouse.lgHome(function (err) {
          if (err) toast(err.message || 'Could not open LG Home.');
        });
      }
      return;
    }
    if (item.kind === 'app') recordRecent(item.id);
    Glasshouse.open(item.kind, item.id, function (err) {
      if (err) toast(err.message || 'Could not open ' + item.title);
    });
  }

  // ------------------------------------------------------------------
  // Control Center & Recent Apps Drawer
  // ------------------------------------------------------------------
  var ccArrangeMode = false;
  var ccArrangeAction = '';
  var ccOriginOrder = [];

  function openPanel(mode) {
    stopPreview();
    panelMode = mode;
    panelIndex = 0;
    ccArrangeMode = false;
    ccArrangeAction = '';
    pointerArmed = false;
    animateStatusPill(function () {
      document.body.classList.add('panel-open');
    });

    var panelEl = $('panel');
    if (mode === 'recents') {
      if (panelEl) panelEl.className = '';
      text($('panelTitle'), 'Recent Apps');
      buildRecentsList();
      renderPanel();
      $('shade').className = 'open';
      return;
    }

    if (panelEl) panelEl.className = 'compact';
    buildControlsList();
    renderPanel();
    $('shade').className = 'open';
  }

  function closePanel() {
    if (wallModalOpen) closeWallModal();
    if (nightModalOpen) closeNightModal();
    ccArrangeMode = false;
    ccArrangeAction = '';
    panelMode = '';
    panelFocusEl = null;
    animateStatusPill(function () {
      document.body.classList.remove('panel-open');
    });
    $('shade').className = '';
    var pBox = $('panelItems');
    if (pBox) pBox.innerHTML = '';
    blurActive();
    updateFocus(false);
  }

  function buildRecentsList() {
    var byId = {};
    for (var i = 0; i < allApps.length; i++) byId[allApps[i].id] = allApps[i];
    var items = [];
    for (var i = 0; i < recentIds.length; i++) {
      var appItem = byId[recentIds[i]];
      if (appItem) {
        items.push({ label: appItem.title, detail: 'Recently opened', action: 'openRecent', item: appItem });
      }
    }
    if (!items.length) {
      items.push({ label: 'No recent apps yet', detail: 'Apps opened from Glass TV appear here', action: 'noop' });
    } else {
      items.push({ label: 'Clear recent history', detail: 'Remove saved shortcuts', action: 'clearRecents' });
    }
    items.push({ label: 'Open Control Center', detail: 'Themes, wallpapers & settings', action: 'toControls' });
    panelList = items;
  }

  function ccIconSvg(name) {
    if (name === 'theme') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor" stroke="none"/></svg>';
    if (name === 'wall') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6" fill="currentColor" stroke="none"/><path d="M21 16l-5-5-6 6-3-3-4 4"/></svg>';
    if (name === 'night') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
    if (name === 'lights') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.8 10.65c.68.56 1.15 1.32 1.3 2.18L9.65 16h4.7l.15-.17c.15-.86.62-1.62 1.3-2.18A6 6 0 0 0 12 3z"/></svg>';
    if (name === 'previews') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></svg>';
    if (name === 'back') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
    if (name === 'tiles') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>';
    if (name === 'clock') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>';
    if (name === 'tips') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>';
    if (name === 'sounds') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12"/></svg>';
    if (name === 'shift') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3"/></svg>';
    if (name === 'dim') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2"/></svg>';
    if (name === 'weather') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.5 1.5M17.2 17.2l1.5 1.5M5.3 18.7l1.5-1.5M17.2 6.8l1.5-1.5"/></svg>';
    if (name === 'date') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M3.5 9.5h17M8 2.5v3M16 2.5v3"/></svg>';
    if (name === 'home') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>';
    if (name === 'metrics') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>';
    if (name === 'hdmi') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16v5l-2 2v3H6v-3l-2-2V7z"/><path d="M8 7V5h8v2"/><path d="M9 11h6"/></svg>';
    if (name === 'frame') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M4 16l4.5-4.5 3.5 3.5 3-3 5 4.5"/><circle cx="8.5" cy="9" r="1.4" fill="currentColor" stroke="none"/></svg>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="2.2" fill="currentColor" stroke="none"/></svg>';
  }

  function buildControlsList() {
    var themeObj = arrFind(THEMES, function (t) { return t.id === prefs.theme; }) || THEMES[0];
    var wallObj = WALLPAPERS[prefs.wallpaper] || WALLPAPERS[0];
    var nm = prefs.nightMode || { enabled: false, start: 22, end: 7 };
    var oledParts = [];
    if (nm.enabled) oledParts.push(pad2(nm.start) + ':00\u2013' + pad2(nm.end) + ':00');
    if (prefs.pixelShift) oledParts.push('Shift');
    if (prefs.idleDimMin) oledParts.push('Idle ' + prefs.idleDimMin + 'm');
    var oledSub = oledParts.length ? oledParts.join(' \u00B7 ') : 'Off';
    var scenicSub = prefs.scenicModeSec ? (scenicModeLabel(prefs.scenicModeSec) + (prefs.scenicWallRotateMin ? ' \u00B7 Cycle' : '')) : 'Off';
    var haModeObj = arrFind(HA_MODES, function (m) { return m.id === prefs.haMode; }) || HA_MODES[0];

    var styleObj = arrFind(TILE_STYLES, function (ts) { return ts.id === prefs.iconStyle; }) || TILE_STYLES[0];
    var barParts = [];
    if (prefs.clockMode !== 'off') barParts.push(prefs.clockMode === '12h' ? '12h' : '24h');
    if (prefs.showDate) barParts.push('Date');
    if (prefs.showWeather) barParts.push('Weather');
    var statusSub = barParts.length ? barParts.join(' \u00B7 ') : 'Minimal';

    var hidCount = (Array.isArray(prefs.hiddenAppIds) ? prefs.hiddenAppIds.length : 0) + (Array.isArray(prefs.homeHiddenAppIds) ? prefs.homeHiddenAppIds.length : 0);
    var grpCount = Array.isArray(prefs.customGroups) ? prefs.customGroups.length : 0;

    var baseList = [
      { kind: 'wide', icon: 'theme', label: 'Appearance', sub: themeObj.name + ' \u00B7 ' + styleObj.name, action: 'theme', swatch: themeObj.swatch, on: true },
      { kind: 'wide', icon: 'wall', label: 'Wallpaper', sub: wallObj.name, action: 'wallpaper', thumb: wallObj.thumb, on: true },
      { kind: 'wide', icon: 'lights', label: 'Lights Control', sub: haModeObj.name, action: 'haMode', on: prefs.haMode !== 'off' },
      { kind: 'wide', icon: 'previews', label: 'Top Shelf', sub: 'Jellyfin & Next Up', action: 'topShelf', on: prefs.jfEnabled !== false && isJellyfinConfigured() },
      { kind: 'bubble', icon: 'clock', label: 'Status Bar', action: 'statusBar', on: barParts.length > 0 },
      { kind: 'bubble', icon: 'metrics', label: 'Widgets', action: 'openMetricsModal', on: (prefs.metricsMode !== 'off' || !!prefs.mediaWidgetEnabled) },
      { kind: 'bubble', icon: 'night', label: 'Night', action: 'nightMode', on: !!(prefs.nightMode && prefs.nightMode.enabled) },
      { kind: 'bubble', icon: 'back', label: 'Recents', action: 'openRecents' },
      { kind: 'wide', icon: 'theme', label: 'App Groups', sub: grpCount ? (grpCount + ' Active') : 'Merge & Split', action: 'manageGroups', on: grpCount > 0 },
      { kind: 'wide', icon: 'dim', label: 'Hide Apps', sub: hidCount ? (hidCount + ' Hidden') : 'All Shown', action: 'hideApps', on: hidCount > 0 },
      { kind: 'wide', icon: 'frame', label: 'Scenic Mode', sub: scenicSub, action: 'scenicMode', on: !!(prefs.scenicModeSec > 0) },
      { kind: 'bubble', icon: 'home', label: 'LG Home', action: 'lgHome' },
      { kind: 'bubble', icon: 'adv', label: 'System', action: 'advanced', danger: true }
    ];

    var list = baseList;
    if (Array.isArray(prefs.ccOrder) && prefs.ccOrder.length) {
      var byAct = Object.create(null);
      for (var i = 0; i < baseList.length; i++) byAct[baseList[i].action] = baseList[i];
      var ordered = [];
      var seen = Object.create(null);
      for (var i = 0; i < prefs.ccOrder.length; i++) {
        var act = prefs.ccOrder[i];
        if (byAct[act] && !seen[act]) { seen[act] = true; ordered.push(byAct[act]); }
      }
      for (var i = 0; i < baseList.length; i++) {
        if (!seen[baseList[i].action]) ordered.push(baseList[i]);
      }
      list = ordered;
    }
    var curRow = 0;
    var curCol = 0;
    for (var r = 0; r < list.length; r++) {
      var sp = list[r].kind === 'full' ? 4 : (list[r].kind === 'wide' ? 2 : 1);
      if (curCol > 0 && curCol + sp > 4) {
        curRow++;
        curCol = 0;
      }
      list[r].span = sp;
      list[r].row = curRow;
      list[r].col = curCol;
      curCol += sp;
      if (curCol >= 4) {
        curRow++;
        curCol = 0;
      }
    }

    panelList = list;
    panelIndex = Math.max(0, Math.min(panelIndex, panelList.length - 1));
  }

  function updatePanelFocus() {
    var box = $('panelItems');
    if (!box) return;
    var target = box.children[panelIndex] || null;
    if (panelFocusEl !== target) {
      if (panelFocusEl) panelFocusEl.classList.remove('focus');
      if (target) target.classList.add('focus');
      panelFocusEl = target;
    }
    if (target) {
      var top = target.offsetTop;
      var bottom = top + target.offsetHeight;
      var viewTop = box.scrollTop;
      var viewH = box.clientHeight;
      if (top < viewTop + 12) {
        box.scrollTop = Math.max(0, top - 12);
      } else if (bottom > viewTop + viewH - 12) {
        box.scrollTop = Math.max(0, bottom - viewH + 12);
      }
    }
  }

  function renderPanel() {
    var box = $('panelItems');
    panelFocusEl = null;
    box.innerHTML = '';
    var isBento = (panelMode === 'controls');
    box.className = isBento ? 'cc-bento' : '';
    var frag = document.createDocumentFragment();
    for (var i = 0; i < panelList.length; i++) {
      var item = panelList[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-setting', String(i));
      if (i === panelIndex) panelFocusEl = btn;

      if (isBento) {
        btn.className = 'cc-tile ' + (item.kind || 'wide') + (item.thumb ? ' has-thumb' : '') + (item.on ? ' on' : '') + (item.danger ? ' danger' : '') + (ccArrangeMode && item.action === ccArrangeAction ? ' arranging' : '') + (i === panelIndex ? ' focus' : '');
        var badgeHtml = '<span class="cc-icon-badge">' + ccIconSvg(item.icon) + '</span>';
        if (item.thumb) {
          btn.innerHTML = '<span class="cc-thumb-half"><img src="' + esc(item.thumb) + '" alt=""></span>' +
            '<span class="cc-copy-half"><div class="cc-lbl">' + esc(item.label) + '</div><div class="cc-sub">' + esc(item.sub || '') + '</div></span>';
        } else if (item.kind === 'bubble') {
          btn.innerHTML = badgeHtml + '<span class="cc-lbl">' + esc(item.label) + '</span>';
        } else if (item.kind === 'full') {
          btn.innerHTML = '<span style="display:flex;align-items:center">' + badgeHtml +
            '<span style="display:flex;flex-direction:column;margin-left:14px"><span class="cc-lbl">' + esc(item.label) + '</span><span class="cc-sub">' + esc(item.sub || '') + '</span></span></span>' +
            '<span style="font-size:22px;opacity:0.75">\u203A</span>';
        } else {
          btn.innerHTML = '<div class="cc-head-row">' + badgeHtml + '</div>' +
            '<div><div class="cc-lbl">' + esc(item.label) + '</div><div class="cc-sub">' + esc(item.sub || '') + '</div></div>';
        }
      } else {
        btn.className = 'setting' + (i === panelIndex ? ' focus' : '');
        var left = document.createElement('span');
        left.appendChild(document.createTextNode(item.label));
        if (item.detail) {
          var sm = document.createElement('small');
          text(sm, item.detail);
          left.appendChild(sm);
        }
        btn.appendChild(left);
        var chev = document.createElement('span');
        chev.style.opacity = '0.55';
        chev.textContent = '\u203A';
        btn.appendChild(chev);
      }
      frag.appendChild(btn);
    }
    box.appendChild(frag);
    updatePanelFocus();
  }

  function startCcArrange(item) {
    if (!item || !item.action) return;
    ccOriginOrder = (prefs.ccOrder && prefs.ccOrder.length) ? prefs.ccOrder.slice() : panelList.map(function (x) { return x.action; });
    prefs.ccOrder = panelList.map(function (x) { return x.action; });
    ccArrangeMode = true;
    ccArrangeAction = item.action;
    renderPanel();
    toast('Moving ' + item.label + ' \u00B7 \u2191\u2193\u2190\u2192 \u00B7 OK Save \u00B7 \u21B5 Cancel');
  }

  function commitCcArrange() {
    if (!ccArrangeMode) return;
    ccArrangeMode = false;
    ccArrangeAction = '';
    savePrefs();
    renderPanel();
    toast('Control Center layout saved');
  }

  function cancelCcArrange() {
    if (!ccArrangeMode) return;
    ccArrangeMode = false;
    ccArrangeAction = '';
    prefs.ccOrder = ccOriginOrder.slice();
    savePrefs();
    buildControlsList();
    renderPanel();
    toast('Control Center layout restored');
  }

  function panelKey(k) {
    if (panelMode !== 'controls') {
      if (k === 38 && panelIndex > 0) { panelIndex--; updatePanelFocus(); }
      else if (k === 40 && panelIndex < panelList.length - 1) { panelIndex++; updatePanelFocus(); }
      return;
    }
    if (ccArrangeMode) {
      var curIdx = panelIndex;
      var cur = panelList[curIdx];
      if (!cur) return;
      var targetIdx = -1;
      if (k === 37 && curIdx > 0) targetIdx = curIdx - 1;
      else if (k === 39 && curIdx < panelList.length - 1) targetIdx = curIdx + 1;
      else if (k === 38 || k === 40) {
        var targetRow = cur.row + (k === 38 ? -1 : 1);
        var curCenter = cur.col + cur.span * 0.5;
        var bestDist = 999;
        for (var i = 0; i < panelList.length; i++) {
          if (panelList[i].row === targetRow) {
            var c = panelList[i].col + panelList[i].span * 0.5;
            var d = Math.abs(c - curCenter);
            if (d < bestDist) { bestDist = d; targetIdx = i; }
          }
        }
      }
      if (targetIdx !== -1 && targetIdx !== curIdx) {
        var ord = panelList.map(function (x) { return x.action; });
        var tmp = ord[curIdx];
        ord[curIdx] = ord[targetIdx];
        ord[targetIdx] = tmp;
        prefs.ccOrder = ord;
        buildControlsList();
        for (var j = 0; j < panelList.length; j++) {
          if (panelList[j].action === ccArrangeAction) { panelIndex = j; break; }
        }
        renderPanel();
      }
      return;
    }
    // 2D Bento Grid navigation across rows of 2 / 4 / 1 tiles
    var cur = panelList[panelIndex];
    if (!cur) return;
    var curRow = cur.row;
    var rowItems = [];
    for (var i = 0; i < panelList.length; i++) {
      if (panelList[i].row === curRow) rowItems.push(i);
    }
    var posInRow = rowItems.indexOf(panelIndex);
    if (k === 37) {
      if (posInRow > 0) {
        panelIndex = rowItems[posInRow - 1];
        updatePanelFocus();
      } else {
        // Pressing Left from the left edge of Control Center moves cleanly onto the Search tab
        closePanel();
        zone = 'nav';
        nav = navIdxForTab(3);
        updateFocus(false);
      }
    } else if (k === 39) {
      if (posInRow < rowItems.length - 1) panelIndex = rowItems[posInRow + 1];
      updatePanelFocus();
    } else if (k === 38 || k === 40) {
      var targetRow = curRow + (k === 38 ? -1 : 1);
      var nextRowItems = [];
      for (var i = 0; i < panelList.length; i++) {
        if (panelList[i].row === targetRow) nextRowItems.push(i);
      }
      if (nextRowItems.length) {
        var frac = rowItems.length > 1 ? (posInRow / (rowItems.length - 1)) : 0;
        var mapped = Math.round(frac * (nextRowItems.length - 1));
        panelIndex = nextRowItems[Math.max(0, Math.min(nextRowItems.length - 1, mapped))];
        updatePanelFocus();
      }
    }
  }

  function popPanelTile() {
    if (!panelFocusEl) return;
    panelFocusEl.classList.remove('pop');
    void panelFocusEl.offsetWidth;
    panelFocusEl.classList.add('pop');
  }

  function panelActivate(dir) {
    var item = panelList[panelIndex];
    if (!item || item.action === 'noop') return;
    popPanelTile();

    if (item.action === 'theme') {
      if ($('themeModal') && $('themeGrid')) {
        openThemeModal();
      } else {
        var idx = arrFindIndex(THEMES, function (t) { return t.id === prefs.theme; });
        var step = dir === -1 ? -1 : 1;
        applyThemeSelection(THEMES[(idx + step + THEMES.length) % THEMES.length].id);
      }
    } else if (item.action === 'openRecents') {
      openPanel('recents');
    } else if (item.action === 'haMode') {
      openHaModeModal();
    } else if (item.action === 'wallpaper') {
      openWallModal();
    } else if (item.action === 'statusBar') {
      openStatusBarModal();
    } else if (item.action === 'nightMode') {
      openNightModal();
    } else if (item.action === 'showTips') {
      prefs.showTips = !prefs.showTips;
      savePrefs();
      applyThemeAndWall(true);
      buildControlsList();
      renderPanel();
    } else if (item.action === 'showWeather') {
      prefs.showWeather = !prefs.showWeather;
      savePrefs();
      updateWeather();
      buildControlsList();
      renderPanel();
      toast('Status Bar Weather: ' + (prefs.showWeather ? 'Shown' : 'Hidden'));
    } else if (item.action === 'showDate') {
      prefs.showDate = !prefs.showDate;
      savePrefs();
      updateClock();
      buildControlsList();
      renderPanel();
      toast('Status Bar Date: ' + (prefs.showDate ? 'Shown' : 'Hidden'));
    } else if (item.action === 'clock24') {
      var nextClock = prefs.clockMode === '24h' ? '12h' : (prefs.clockMode === '12h' ? 'off' : '24h');
      prefs.clockMode = nextClock;
      prefs.clock24 = (nextClock === '24h');
      savePrefs();
      updateClock();
      syncFrostPositions();
      buildControlsList();
      renderPanel();
      toast('Clock: ' + (nextClock === 'off' ? 'Hidden' : (nextClock === '12h' ? '12-Hour' : '24-Hour')));
    } else if (item.action === 'sounds') {
      prefs.sounds = !prefs.sounds;
      savePrefs();
      buildControlsList();
      renderPanel();
    } else if (item.action === 'pixelShift') {
      prefs.pixelShift = !prefs.pixelShift;
      savePrefs();
      if (!prefs.pixelShift) $('stageInner').style.transform = '';
      buildControlsList();
      renderPanel();
      toast('OLED Pixel Shift: ' + (prefs.pixelShift ? 'On' : 'Off'));
    } else if (item.action === 'openMediaModal') {
      openMediaModal();
    } else if (item.action === 'openMetricsModal') {
      openMetricsModal();
    } else if (item.action === 'topShelf') {
      closePanel();
      openTopShelfModal();
    } else if (item.action === 'manageGroups') {
      openMergeModal();
    } else if (item.action === 'hideApps') {
      openHideAppsModal();
    } else if (item.action === 'scenicMode') {
      openScenicModal();
    } else if (item.action === 'frameMode') {
      enterFrameMode();
    } else if (item.action === 'advanced') {
      openAdvModal();
    } else if (item.action === 'resetOrder') {
      prefs.appOrder = [];
      savePrefs();
      makeView();
      buildControlsList();
      renderPanel();
      toast('App order reset to Glasshouse default');
    } else if (item.action === 'haBar') {
      closePanel();
      Glasshouse.ha.openBar(function (err) {
        if (err) toast(err.message || 'Could not open HA Bar.');
      });
    } else if (item.action === 'lgHome') {
      Glasshouse.lgHome(function (err) {
        if (err) toast(err.message || 'Could not open LG Home.');
      });
    } else if (item.action === 'openRecent') {
      closePanel();
      launchItem(item.item);
    } else if (item.action === 'clearRecents') {
      recentIds = [];
      Glasshouse.storage.set(RECENTS_KEY, []);
      buildRecentsList();
      renderPanel();
      toast('Recent apps cleared');
    } else if (item.action === 'toControls') {
      openPanel('controls');
    }
  }

  // ------------------------------------------------------------------
  // Search Overlay & On-screen TV Keyboard
  // ------------------------------------------------------------------
  var searchBarTimer = null;
  function setSearchBar(on) {
    var t = $('tabs');
    if (!t) return;
    clearTimeout(searchBarTimer);
    t.classList.remove('search-closing');
    if (on) {
      t.style.width = '860px';
      t.classList.add('search-mode');
      document.body.classList.add('search-open');
    } else {
      t.classList.remove('search-mode');
      t.style.width = '';
      document.body.classList.remove('search-open');
      if (prefs.animSpeed !== 'instant') {
        void t.offsetWidth;
        t.classList.add('search-closing');
        searchBarTimer = setTimeout(function () { t.classList.remove('search-closing'); }, 260);
      }
    }
    weatherAnimUntil = Date.now() + 400;
    syncFrostPositions();
    syncFrostSoon();
    statusPillFlip();
  }

  function openSearch() {
    stopPreview();
    searchOpen = true;
    searchText = '';
    var nat = !!prefs.nativeKeyboard;
    searchZone = nat ? 'input' : 'keys';
    searchRow = 1;
    searchCol = 0;
    searchIndex = 0;
    searchLayer = 'lower';
    $('searchKeys').innerHTML = '';
    $('searchOverlay').className = 'glass-overlay open' + (nat ? ' native-kb' : '');
    blurActive();
    setSearchBar(true);
    var inp = $('searchInput');
    inp.value = '';
    inp.className = nat ? 'on' : '';
    $('searchBarText').style.display = nat ? 'none' : '';
    setTimeout(function () {
      if (!searchOpen) return;
      if (!channelsLoaded) loadChannels();
      updateSearch();
    }, 40);
    if (nat) setTimeout(function () { if (searchOpen && searchZone === 'input') { try { inp.focus(); } catch (e) {} } }, 120);
  }

  function closeSearch() {
    searchOpen = false;
    clearTimeout(jfSearchTimer);
    if (jfSearchXhr) { try { jfSearchXhr.abort(); } catch (e) {} jfSearchXhr = null; }
    $('searchOverlay').className = 'glass-overlay';
    var sr = $('searchResults');
    if (sr) sr.innerHTML = '';
    var sk = $('searchKeys');
    if (sk) sk.innerHTML = '';
    blurActive();
    setSearchBar(false);
    resetKeys();
    updateFocus(false);
  }

  function onSearchInput() {
    if (!searchOpen) return;
    searchText = ($('searchInput').value || '').slice(0, 48);
    updateSearch();
  }

  function scoreSearchMatch(title, q, extra) {
    if (!q) return 0;
    var t = String(title || '').toLowerCase().trim();
    if (!t) return 0;
    var rawWords = t.split(/[\s\-_./]+/);
    var words = [];
    for (var w = 0; w < rawWords.length; w++) {
      if (rawWords[w]) words.push(rawWords[w]);
    }

    if (t === q) return 1000;
    if (t.indexOf(q) === 0) return 800 - Math.min(t.length, 60);

    for (var w = 0; w < words.length; w++) {
      if (words[w].indexOf(q) === 0) {
        return 650 - Math.min(w * 15, 90) - Math.min(t.length, 60);
      }
    }

    var ex = extra ? String(extra).toLowerCase().trim() : '';
    if (q.length === 1) {
      if (ex && ex.indexOf(q) === 0) return 580;
      return 0;
    }

    var initials = '';
    for (var w = 0; w < words.length; w++) {
      initials += words[w].charAt(0);
    }
    if (initials.length >= 2 && initials.indexOf(q) === 0) {
      return 500 - Math.min(t.length, 60);
    }

    var idx = t.indexOf(q);
    if (idx !== -1) {
      return 350 - Math.min(idx * 3, 90) - Math.min(t.length, 60);
    }

    if (q.indexOf(' ') !== -1) {
      var tokens = q.split(/\s+/);
      var allFound = true;
      var hasToken = false;
      for (var k = 0; k < tokens.length; k++) {
        if (!tokens[k]) continue;
        hasToken = true;
        if (t.indexOf(tokens[k]) === -1) {
          allFound = false;
          break;
        }
      }
      if (hasToken && allFound) {
        return 300 - Math.min(t.length, 60);
      }
    }

    if (ex) {
      if (ex.indexOf(q) === 0) return 580;
      if (ex.indexOf(q) !== -1) return 280;
    }

    return 0;
  }

  function updateSearch() {
    var qEl = $('searchBarText');
    var qText = $('searchQueryText');
    text(qText, searchText || 'Search apps, inputs & channels');
    qEl.className = searchText ? '' : 'empty';

    var q = searchText.trim().toLowerCase();
    var results = [];

    if (!q) {
      for (var i = 0; i < allApps.length; i++) {
        var a = allApps[i];
        results.push({ kind: 'app', title: a.title, sub: 'Suggested', item: a });
      }
    } else {
      for (var i = 0; i < allApps.length; i++) {
        var a = allApps[i];
        var s = scoreSearchMatch(a.title, q);
        if (s > 0) {
          results.push({ kind: 'app', kindRank: 0, order: i, score: s, title: a.title, sub: 'App', item: a });
        }
      }
      for (var i = 0; i < allInputs.length; i++) {
        var d = allInputs[i];
        var subLabel = d.tuner ? 'Live TV' : ('HDMI ' + d.port);
        var s = scoreSearchMatch(d.title, q, subLabel);
        if (s > 0) {
          results.push({ kind: 'input', kindRank: 1, order: i, score: s, title: d.title, sub: subLabel, item: d });
        }
      }
      for (var i = 0; i < allChannels.length; i++) {
        var ch = allChannels[i];
        var s = scoreSearchMatch(ch.title, q);
        if (s > 0) {
          results.push({ kind: 'channel', kindRank: 2, order: i, score: s, title: ch.title, sub: 'Channel', item: ch });
        }
      }
      if (isJellyfinConfigured() && q.length >= 2) {
        if (jfSearchQuery === q && jfSearchResults.length) {
          for (var j = 0; j < jfSearchResults.length; j++) {
            var jf = jfSearchResults[j];
            results.push({
              kind: 'show',
              kindRank: 3,
              order: j,
              score: Math.max(220, scoreSearchMatch(jf.title, q)),
              title: jf.title,
              sub: jf.sub + ' \u00B7 Litefin',
              item: { kind: 'jellyfin', itemId: jf.itemId, title: jf.title, image: jf.poster }
            });
          }
        } else if (jfSearchQuery !== q) {
          clearTimeout(jfSearchTimer);
          (function (queryAtSchedule) {
            jfSearchTimer = setTimeout(function () {
              if (!searchOpen) return;
              if (searchText.trim().toLowerCase() !== queryAtSchedule) return;
              if (jfSearchXhr) { try { jfSearchXhr.abort(); } catch (e) {} jfSearchXhr = null; }
              jfSearchQuery = queryAtSchedule;
              jfSearchResults = [];
              var pathQ = '/Items?searchTerm=' + encodeURIComponent(queryAtSchedule) +
                '&IncludeItemTypes=Movie,Series&Recursive=true&Limit=5&Fields=Genres,ProductionYear,Overview,BackdropImageTags&EnableTotalRecordCount=false';
              jfSearchXhr = jfQueryItems(pathQ, function (items) {
                jfSearchXhr = null;
                if (!searchOpen) return;
                if (searchText.trim().toLowerCase() !== queryAtSchedule) return;
                jfSearchResults = items || [];
                updateSearch();
              });
            }, 220);
          })(q);
        }
      }
      results.sort(function (x, y) {
        if (y.score !== x.score) return y.score - x.score;
        if (x.kindRank !== y.kindRank) return x.kindRank - y.kindRank;
        return x.order - y.order;
      });
    }

    searchResults = results.slice(0, 5);
    searchIndex = Math.max(0, Math.min(searchIndex, Math.max(0, searchResults.length - 1)));

    var resBox = $('searchResults');
    resBox.innerHTML = '';
    if (!searchResults.length) {
      var empty = document.createElement('p');
      empty.className = 'search-empty';
      text(empty, 'No matching apps, inputs or channels.');
      resBox.appendChild(empty);
    } else {
      for (var i = 0; i < searchResults.length; i++) {
        var r = searchResults[i];
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'resultCard';
        card.setAttribute('data-result', String(i));

        if (r.kind === 'show') {
          var img = document.createElement('img');
          img.className = 'show-thumb';
          img.src = r.item.image;
          img.alt = '';
          img.onerror = function () { this.style.display = 'none'; };
          card.appendChild(img);
        } else {
          var art = document.createElement('div');
          var forceNative = prefs.iconStyle === 'native';
          var useBrandSurface = !forceNative || r.kind !== 'app' || !r.item.icon;
          art.className = 'art ' + (useBrandSurface ? r.item.cls : 'brand-native');
          art.style.width = '100%';
          art.style.height = '100%';
          art.style.borderRadius = '0';
          art.style.border = '0';
          art.appendChild(GlassLogos.renderArtwork(r.item, { large: false, forceNative: forceNative && r.kind === 'app', artEl: art }));
          card.appendChild(art);
        }

        var cap = document.createElement('span');
        cap.appendChild(document.createTextNode(r.title));
        var sm = document.createElement('small');
        text(sm, r.sub);
        cap.appendChild(sm);
        card.appendChild(cap);
        resBox.appendChild(card);
      }
    }

    renderSearchFocus();
  }

  function renderSearchFocus() {
    var keysEl = $('searchKeys');
    if (keysEl.getAttribute('data-layer') !== searchLayer) { keysEl.innerHTML = ''; }
    if (!keysEl.children.length) {
      keysEl.setAttribute('data-layer', searchLayer);
      var html = '';
      for (var r = 0; r < keyRows().length; r++) {
        html += '<div class="keyRow">';
        for (var c = 0; c < keyRows()[r].length; c++) {
          html += '<button type="button" class="key' + searchKeyClass(keyRows()[r][c]) + '" data-key="' + r + ',' + c + '">' + searchKeyLabel(keyRows()[r][c]) + '</button>';
        }
        html += '</div>';
      }
      keysEl.innerHTML = html;
    }

    var keys = keysEl.querySelectorAll('[data-key]');
    for (var i = 0; i < keys.length; i++) {
      var pos = keys[i].getAttribute('data-key').split(',');
      var r = +pos[0];
      var c = +pos[1];
      var cls = 'key' + searchKeyClass(keyRows()[r][c]) + (searchZone === 'keys' && r === searchRow && c === searchCol ? ' focus' : '');
      if (keys[i].className !== cls) keys[i].className = cls;
    }

    var bar = $('tabs');
    if (bar) bar.classList.toggle('search-focus', searchZone === 'input' || searchZone === 'keys');
    var cards = $('searchResults').querySelectorAll('[data-result]');
    for (var i = 0; i < cards.length; i++) {
      cards[i].className = 'resultCard' + (searchZone === 'results' && i === searchIndex ? ' focus' : '');
    }
  }

  function searchEnterResults() {
    if (!searchResults.length) return false;
    var inp = $('searchInput');
    if (inp) { try { inp.blur(); } catch (e) {} }
    searchZone = 'results';
    return true;
  }

  function searchMove(k) {
    if (searchZone === 'input') {
      if (k === 40) searchEnterResults();
      renderSearchFocus();
      return;
    }
    if (searchZone === 'results') {
      if (k === 40) {
        if (prefs.nativeKeyboard) return;
        searchZone = 'keys';
      } else if (k === 38) {
        if (prefs.nativeKeyboard) {
          searchZone = 'input';
          var inp = $('searchInput');
          setTimeout(function () { try { inp.focus(); } catch (e) {} }, 30);
        }
      }
      else if (k === 37) searchIndex = Math.max(0, searchIndex - 1);
      else if (k === 39) searchIndex = Math.min(searchResults.length - 1, searchIndex + 1);
      renderSearchFocus();
      return;
    }
    var prevRow = searchRow;
    if (k === 38) {
      if (searchRow === 0 && searchResults.length) searchZone = 'results';
      else searchRow = Math.max(0, searchRow - 1);
    } else if (k === 40) {
      searchRow = Math.min(keyRows().length - 1, searchRow + 1);
    } else if (k === 37) {
      searchCol = Math.max(0, searchCol - 1);
    } else if (k === 39) {
      searchCol = Math.min(keyRows()[searchRow].length - 1, searchCol + 1);
    }
    if (searchRow !== prevRow) {
      var fl = keyRows()[prevRow].length, tl = keyRows()[searchRow].length;
      searchCol = fl > 1 ? Math.round(searchCol / (fl - 1) * (tl - 1)) : 0;
    }
    searchCol = Math.min(searchCol, keyRows()[searchRow].length - 1);
    renderSearchFocus();
  }

  function searchActivate() {
    if (searchZone === 'results') {
      var r = searchResults[searchIndex];
      if (!r) return;
      closeSearch();
      if (r.item && r.item.kind === 'jellyfin') {
        launchLitefinItem(r.item.itemId, r.item.title);
      } else {
        launchItem(r.item);
      }
      return;
    }
    if (searchZone === 'input') {
      searchEnterResults();
      renderSearchFocus();
      return;
    }
    var key = keyRows()[searchRow][searchCol];
    if (key === 'Done') {
      if (searchResults.length) {
        searchZone = 'results';
        searchIndex = 0;
        renderSearchFocus();
      }
      return;
    }
    if (key === 'Shift') { searchLayer = searchLayer === 'upper' ? 'lower' : 'upper'; renderSearchFocus(); return; }
    if (key === 'Sym') { searchLayer = 'sym'; searchCol = Math.min(searchCol, keyRows()[searchRow].length - 1); renderSearchFocus(); return; }
    if (key === 'Abc') { searchLayer = 'lower'; searchCol = Math.min(searchCol, keyRows()[searchRow].length - 1); renderSearchFocus(); return; }
    if (key === 'Space') searchText += ' ';
    else if (key === 'Delete') searchText = searchText.slice(0, -1);
    else if (key === 'Clear') searchText = '';
    else {
      searchText += key;
      if (searchLayer === 'upper') { searchLayer = 'lower'; searchText = searchText.slice(0, 48); updateSearch(); renderSearchFocus(); return; }
    }
    searchText = searchText.slice(0, 48);
    updateSearch();
  }

  // ------------------------------------------------------------------
  // Navigation & Remote Key Handling
  // ------------------------------------------------------------------
  // ---- Fast Direct Lights Nav Bar (#haDrawer) ----
  function haEntityIconSvg(domain) {
    if (domain === 'climate') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0z"/></svg>';
    }
    if (domain === 'switch' || domain === 'input_boolean') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3v8"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>';
    }
    if (domain === 'scene' || domain === 'script') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
    }
    if (domain === 'fullbar') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7.5h16M4 16.5h16"/><circle cx="9.5" cy="7.5" r="2.2" fill="currentColor" stroke="none"/><circle cx="14.5" cy="16.5" r="2.2" fill="currentColor" stroke="none"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.8 10.65c.68.56 1.15 1.32 1.3 2.18L9.65 16h4.7l.15-.17c.15-.86.62-1.62 1.3-2.18A6 6 0 0 0 12 3z"/></svg>';
  }

  function clearHaOpening() {
    haOpening = false;
    var btn = $('haBtn');
    var rbtn = $('haRightBtn');
    if (btn) {
      btn.classList.remove('opening');
      var sp = btn.querySelector('span');
      if (sp) sp.textContent = 'Lights';
    }
    if (rbtn) rbtn.classList.remove('opening');
  }

  function kelvinToRgb(kelvin) {
    var temp = Math.max(1000, Math.min(40000, Number(kelvin) || 2700)) / 100;
    var r, g, b;
    if (temp <= 66) {
      r = 255;
      g = 99.4708025861 * Math.log(temp) - 161.1195681661;
      b = temp <= 19 ? 0 : (138.5177312231 * Math.log(temp - 10) - 305.0447927307);
    } else {
      r = 329.698727446 * Math.pow(temp - 60, -0.1332047592);
      g = 288.1221695283 * Math.pow(temp - 60, -0.0755148492);
      b = 255;
    }
    return [
      Math.max(0, Math.min(255, Math.round(r))),
      Math.max(0, Math.min(255, Math.round(g))),
      Math.max(0, Math.min(255, Math.round(b)))
    ];
  }

  function xyToRgb(x, y) {
    var z = 1 - x - y;
    var Y = 1;
    var X = (Y / (y || 0.0001)) * x;
    var Z = (Y / (y || 0.0001)) * z;
    var r = X * 1.656492 - Y * 0.354851 - Z * 0.255038;
    var g = -X * 0.707196 + Y * 1.655397 + Z * 0.036152;
    var b = X * 0.051713 - Y * 0.121364 + Z * 1.011530;
    var maxVal = Math.max(r, g, b, 1);
    r = Math.max(0, r / maxVal);
    g = Math.max(0, g / maxVal);
    b = Math.max(0, b / maxVal);
    return [Math.round(Math.pow(r, 0.45) * 255), Math.round(Math.pow(g, 0.45) * 255), Math.round(Math.pow(b, 0.45) * 255)];
  }

  function hsToRgb(h, s) {
    var H = ((Number(h) % 360) + 360) % 360;
    var S = Math.max(0, Math.min(1, Number(s) > 1 ? Number(s) / 100 : Number(s)));
    var C = S;
    var X = C * (1 - Math.abs(((H / 60) % 2) - 1));
    var m = 1 - C;
    var r = 0, g = 0, b = 0;
    if (H < 60) { r = C; g = X; }
    else if (H < 120) { r = X; g = C; }
    else if (H < 180) { g = C; b = X; }
    else if (H < 240) { g = X; b = C; }
    else if (H < 300) { r = X; b = C; }
    else { r = C; b = X; }
    return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
  }

  function applyHaTintToEl(el, ent, isTile) {
    if (!el || !ent) return;
    var iconEl = !isTile ? el.querySelector('.ha-chip-icon') : null;
    if (ent.active) {
      var rgb = (Array.isArray(ent.rgb) && ent.rgb.length === 3) ? ent.rgb : [255, 214, 128];
      var r = rgb[0] | 0, g = rgb[1] | 0, b = rgb[2] | 0;
      var br = Math.min(255, Math.round(r * 1.15 + 20)), bg = Math.min(255, Math.round(g * 1.15 + 20)), bb = Math.min(255, Math.round(b * 1.15 + 20));
      var dr = Math.round(r * 0.34), dg = Math.round(g * 0.34), db = Math.round(b * 0.34);
      var mr = Math.round(br * 0.72), mg = Math.round(bg * 0.72), mb = Math.round(bb * 0.72);
      var pct = (typeof ent.pct === 'number' && !isNaN(ent.pct)) ? Math.max(20, Math.min(100, ent.pct)) : 100;
      if (isTile) {
        el.style.background = 'radial-gradient(circle at 50% 34%, rgba(' + br + ',' + bg + ',' + bb + ',0.56), transparent 68%), linear-gradient(150deg, rgb(' + mr + ',' + mg + ',' + mb + '), rgb(' + dr + ',' + dg + ',' + db + '))';
      } else {
        var fadeEnd = Math.min(100, pct + 14);
        el.style.background = 'linear-gradient(90deg, rgba(' + br + ',' + bg + ',' + bb + ',0.74) 0%, rgba(' + mr + ',' + mg + ',' + mb + ',0.56) ' + pct + '%, rgba(' + mr + ',' + mg + ',' + mb + ',0) ' + fadeEnd + '%, rgba(' + mr + ',' + mg + ',' + mb + ',0) 100%)';
        if (iconEl) {
          iconEl.style.background = 'rgb(' + br + ',' + bg + ',' + bb + ')';
          var luma = 0.299 * br + 0.587 * bg + 0.114 * bb;
          iconEl.style.color = luma > 155 ? '#141820' : '#ffffff';
        }
      }
      el.style.borderColor = 'rgba(' + Math.min(255, br + 45) + ',' + Math.min(255, bg + 45) + ',' + Math.min(255, bb + 45) + ',0.72)';
    } else {
      el.style.background = '';
      el.style.borderColor = '';
      if (iconEl) {
        iconEl.style.background = '';
        iconEl.style.color = '';
      }
    }
  }

  function normalizeHaEntity(raw) {
    var e = extend({}, raw);
    var attrs = (e.attributes && typeof e.attributes === 'object') ? e.attributes : null;
    e.domain = String(e.domain || e.kind || (e.id ? String(e.id).split('.')[0] : '')).toLowerCase();
    if (attrs) {
      if (!e.media_title && (attrs.media_title || attrs.mediaTitle)) e.media_title = attrs.media_title || attrs.mediaTitle;
      if (!e.media_artist && (attrs.media_artist || attrs.mediaArtist)) e.media_artist = attrs.media_artist || attrs.mediaArtist;
      if (!e.entity_picture && (attrs.entity_picture || attrs.entityPicture)) e.entity_picture = attrs.entity_picture || attrs.entityPicture;
      if (e.media_position === undefined && (attrs.media_position !== undefined || attrs.mediaPosition !== undefined)) e.media_position = attrs.media_position !== undefined ? attrs.media_position : attrs.mediaPosition;
      if (e.media_duration === undefined && (attrs.media_duration !== undefined || attrs.mediaDuration !== undefined)) e.media_duration = attrs.media_duration !== undefined ? attrs.media_duration : attrs.mediaDuration;
      if (!e.media_position_updated_at && (attrs.media_position_updated_at || attrs.mediaPositionUpdatedAt)) e.media_position_updated_at = attrs.media_position_updated_at || attrs.mediaPositionUpdatedAt;
      if (!e.app_name && (attrs.app_name || attrs.appName)) e.app_name = attrs.app_name || attrs.appName;
    }
    if (e.media && typeof e.media === 'object') {
      var m = e.media;
      if (m.playing === true && !stStr) e.state = 'playing';
      if (m.title && !e.media_title) e.media_title = m.title;
      if (m.artist && !e.media_artist) e.media_artist = m.artist;
      if (m.album && !e.media_album_name) e.media_album_name = m.album;
      if ((m.picture || m.art || m.entity_picture || m.entityPicture) && !e.entity_picture) {
        e.entity_picture = m.picture || m.art || m.entity_picture || m.entityPicture;
      }
      if (m.position !== undefined && e.media_position === undefined) e.media_position = m.position;
      if (m.duration !== undefined && e.media_duration === undefined) e.media_duration = m.duration;
      if ((m.updatedAt || m.positionUpdatedAt || m.media_position_updated_at) && !e.media_position_updated_at) {
        e.media_position_updated_at = m.updatedAt || m.positionUpdatedAt || m.media_position_updated_at;
      }
    }
    if (!e.media_title && e.mediaTitle) e.media_title = e.mediaTitle;
    if (!e.media_artist && e.mediaArtist) e.media_artist = e.mediaArtist;
    if (!e.entity_picture && e.entityPicture) e.entity_picture = e.entityPicture;
    if (e.media_position === undefined && e.mediaPosition !== undefined) e.media_position = e.mediaPosition;
    if (e.media_duration === undefined && e.mediaDuration !== undefined) e.media_duration = e.mediaDuration;
    if (!e.media_position_updated_at && e.mediaPositionUpdatedAt) e.media_position_updated_at = e.mediaPositionUpdatedAt;
    if (!e.app_name && e.appName) e.app_name = e.appName;
    var rawState = (e.state !== undefined && e.state !== null) ? String(e.state) : ((e.value !== undefined && e.value !== null) ? String(e.value) : '');
    var stStr = rawState.trim().toLowerCase();
    var valStr = String(e.valueText || e.value || '').trim().toLowerCase();

    // Extract brightness / percentage from any field Glasshouse or HA may return
    var pct = null;
    if (typeof e.pct === 'number' && !isNaN(e.pct)) pct = Math.round(e.pct);
    else if (typeof e.percentage === 'number' && !isNaN(e.percentage)) pct = Math.round(e.percentage);
    else if (typeof e.brightness === 'number' && !isNaN(e.brightness)) pct = e.brightness > 100 ? Math.round((e.brightness / 255) * 100) : Math.round(e.brightness);
    else if (attrs && typeof attrs.brightness === 'number' && !isNaN(attrs.brightness)) pct = Math.round((attrs.brightness / 255) * 100);
    if (pct !== null) e.pct = pct;

    // Extract actual RGB color from Glasshouse/HA or saved user color
    var rgb = null;
    var colorMode = String(e.colorMode || e.color_mode || (attrs && attrs.color_mode) || '').toLowerCase();
    var candRgb = e.rgb || e.rgb_color || e.color || (attrs && attrs.rgb_color);
    var candHs = e.hs || e.hs_color || (attrs && attrs.hs_color);
    var candXy = e.xy || e.xy_color || (attrs && attrs.xy_color);
    var candKelvin = e.color_temp_kelvin || e.kelvin || (attrs && attrs.color_temp_kelvin);
    var candMired = e.color_temp || (attrs && attrs.color_temp);
    var hasLiveColorMeta = !!(e._liveBar || Array.isArray(candRgb) || Array.isArray(candHs) || Array.isArray(candXy) || colorMode);
    var hasSavedColor = !!(prefs.haColors && Array.isArray(prefs.haColors[e.id]) && prefs.haColors[e.id].length === 3);
    var kelvinChanged = (typeof candKelvin === 'number' && candKelvin > 0 && haLastKelvin[e.id] && candKelvin !== haLastKelvin[e.id]);
    if (colorMode === 'color_temp') {
      if (typeof candKelvin === 'number' && candKelvin > 0) rgb = kelvinToRgb(candKelvin);
      else if (typeof candMired === 'number' && candMired > 0) rgb = kelvinToRgb(Math.round(1000000 / candMired));
    }
    if (!rgb) {
      if (Array.isArray(candRgb) && candRgb.length >= 3) {
        rgb = [Number(candRgb[0]) | 0, Number(candRgb[1]) | 0, Number(candRgb[2]) | 0];
      } else if (Array.isArray(candHs) && candHs.length >= 2) {
        rgb = hsToRgb(candHs[0], candHs[1]);
      } else if (Array.isArray(candXy) && candXy.length >= 2) {
        rgb = xyToRgb(Number(candXy[0]), Number(candXy[1]));
      } else if (!hasLiveColorMeta && hasSavedColor && !kelvinChanged) {
        rgb = prefs.haColors[e.id].slice();
      } else if (typeof candKelvin === 'number' && candKelvin > 0) {
        rgb = kelvinToRgb(candKelvin);
      } else if (typeof candMired === 'number' && candMired > 0) {
        rgb = kelvinToRgb(Math.round(1000000 / candMired));
      } else if (hasSavedColor) {
        rgb = prefs.haColors[e.id].slice();
      }
    }
    if (typeof candKelvin === 'number' && candKelvin > 0) haLastKelvin[e.id] = candKelvin;
    if (rgb) {
      e.rgb = rgb;
      if (hasSavedColor && ((hasLiveColorMeta && (Array.isArray(candRgb) || Array.isArray(candHs) || colorMode === 'color_temp')) || kelvinChanged)) {
        delete prefs.haColors[e.id];
        savePrefs();
      }
    }

    var explicitlyOff = (stStr === 'off' || stStr === 'unavailable' || stStr === 'unknown' || stStr === 'standby' || stStr === 'closed' || stStr === 'false' || stStr === '0');
    var explicitlyOn = (stStr === 'on' || stStr === 'heat' || stStr === 'cool' || stStr === 'auto' || stStr === 'heat_cool' || stStr === 'open' || stStr === 'playing' || stStr === 'true');
    var valLooksOn = (valStr === 'on' || (/^[1-9]\d*%$/.test(valStr)));
    var boolFlag = (e.active === true || e.on === true || e.is_on === true || e.isOn === true || e.powered === true);

    var isOn;
    if (explicitlyOff) isOn = false;
    else if (explicitlyOn) isOn = true;
    else isOn = !!(boolFlag || valLooksOn || (pct !== null && pct > 0));

    e.active = isOn;
    if (!e.state) e.state = isOn ? 'on' : 'off';
    if (e.domain === 'light' || e.domain === 'switch' || e.domain === 'fan' || !e.valueText || valStr === 'on' || valStr === 'off') {
      e.valueText = isOn ? (pct !== null && pct > 0 ? pct + '%' : 'On') : 'Off';
    }
    return e;
  }

  function scheduleHaSync() {
    clearTimeout(haSyncTimer);
    haSyncTimer = setTimeout(function () {
      haSyncTimer = null;
      if (!covered && !document.hidden) fetchHaEntities();
    }, 700);
  }

  function syncHomeHaTilesInPlace() {
    if (prefs.haMode !== 'tiles' || tab !== 0 || !loaded || arrangeMode) return false;
    var byId = Object.create(null);
    for (var i = 0; i < haEntities.length; i++) byId[haEntities[i].id] = haEntities[i];
    var existingCount = 0;
    for (var i = 0; i < view.length; i++) {
      if (view[i].kind === 'ha') {
        existingCount++;
        var updated = byId[view[i].id];
        if (!updated) return false;
        view[i].entity = updated;
        var tileEl = gridTiles[i];
        if (tileEl) {
          var artEl = tileEl.querySelector('.ha-home-art');
          if (artEl) {
            artEl.classList.toggle('on', !!updated.active);
            applyHaTintToEl(artEl, updated, true);
            var stEl = artEl.querySelector('.ha-home-state');
            if (stEl) text(stEl, updated.valueText || (updated.active ? 'On' : 'Off'));
          }
        }
      }
    }
    return existingCount === haEntities.length && existingCount > 0;
  }

  function renderHaSubDock() {
    var bar = $('haSubDock');
    if (!bar) return;
    haSubFocusEl = null;
    bar.innerHTML = '';
    var items = getOrderedHaEntities().slice(0, 8);
    if (!items.length) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < items.length; i++) {
      var ent = items[i];
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'ha-sub-chip' + (ent.active ? ' on' : '') + (haSubArrangeMode && ent.id === haSubArrangeId ? ' arranging' : '');
      chip.setAttribute('data-hasub', String(i));
      var st = ent.valueText || (ent.active ? 'On' : 'Off');
      chip.innerHTML = '<span class="ha-charge-fill" aria-hidden="true"></span>' +
        '<svg class="ha-charge-svg" viewBox="0 0 200 50" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M 100 48 H 18 A 16 16 0 0 1 2 32 V 18 A 16 16 0 0 1 18 2 H 182 A 16 16 0 0 1 198 18 V 32 A 16 16 0 0 1 182 48 Z"/></svg>' +
        '<span class="ha-sub-icon">' + haEntityIconSvg(ent.domain) + '</span>' +
        '<span class="ha-sub-copy"><span class="ha-sub-name">' + esc(ent.name || ent.id) + '</span>' +
        '<span class="ha-sub-state">' + esc(st) + '</span></span>';
      applyHaTintToEl(chip, ent, false);
      frag.appendChild(chip);
    }
    bar.appendChild(frag);
    haSubIndex = Math.max(0, Math.min(haSubIndex, items.length - 1));
    updateHaSubFocus();
  }

  function updateHaSubFocus() {
    var bar = $('haSubDock');
    if (!bar) return;
    var target = (zone === 'hadock') ? (bar.children[haSubIndex] || null) : null;
    if (haSubFocusEl !== target) {
      if (haSubFocusEl) haSubFocusEl.classList.remove('focus');
      if (target) target.classList.add('focus');
      haSubFocusEl = target;
    }
  }

  function haSubDockActivate() {
    var items = getOrderedHaEntities().slice(0, 8);
    var ent = items[haSubIndex];
    if (!ent || ent.readOnly) return;
    var bar = $('haSubDock');
    var chip = bar ? bar.children[haSubIndex] : null;
    if (ent.domain === 'scene' || ent.domain === 'script') {
      if (chip) {
        chip.classList.remove('scene-flash');
        void chip.offsetWidth;
        chip.classList.add('scene-flash');
        setTimeout(function () {
          if (chip) chip.classList.remove('scene-flash');
        }, 2000);
      }
      Glasshouse.ha.act(ent.id, 'toggle', function (err) {
        if (err) {
          toast(err.message || 'Could not activate ' + (ent.name || ent.id));
        } else {
          setTimeout(function () { fetchHaEntities(); }, 700);
          setTimeout(function () { fetchHaEntities(); }, 1600);
          setTimeout(function () { fetchHaEntities(); }, 3000);
        }
      });
      return;
    }
    ent.active = !ent.active;
    ent.state = ent.active ? 'on' : 'off';
    ent.valueText = ent.active ? (typeof ent.pct === 'number' && ent.pct > 0 ? ent.pct + '%' : 'On') : 'Off';
    if (chip) {
      chip.classList.toggle('on', !!ent.active);
      applyHaTintToEl(chip, ent, false);
      var stEl = chip.querySelector('.ha-sub-state');
      if (stEl) text(stEl, ent.valueText);
    }
    Glasshouse.ha.act(ent.id, 'toggle', function (err) {
      if (err) {
        toast(err.message || 'Could not toggle ' + (ent.name || ent.id));
        fetchHaEntities();
      } else {
        scheduleHaSync();
      }
    });
  }

  function startHaSubArrange(entId) {
    if (!haEntities.length) return;
    prefs.haOrder = getOrderedHaEntities().map(function (e) { return e.id; });
    haSubOriginOrder = prefs.haOrder.slice();
    haSubArrangeId = entId;
    haSubArrangeMode = true;
    renderHaSubDock();
    setArrangeBar(true, 'Moving light  \u00B7  \u2190 \u2192  \u00B7  OK Save  \u00B7  \u21B5 Cancel');
    sound('select');
  }

  function moveHaSubArrange(delta) {
    if (!haSubArrangeMode || !haSubArrangeId) return;
    var items = getOrderedHaEntities().slice(0, 8);
    var curIdx = prefs.haOrder.indexOf(haSubArrangeId);
    var nextSub = Math.max(0, Math.min(items.length - 1, haSubIndex + delta));
    if (curIdx < 0 || nextSub === haSubIndex || !items[nextSub]) return;
    var targetIdx = prefs.haOrder.indexOf(items[nextSub].id);
    if (targetIdx < 0) return;
    prefs.haOrder.splice(curIdx, 1);
    prefs.haOrder.splice(targetIdx, 0, haSubArrangeId);
    haSubIndex = nextSub;
    renderHaSubDock();
    sound('move');
  }

  function commitHaSubArrange() {
    if (!haSubArrangeMode) return;
    haSubArrangeMode = false;
    haSubArrangeId = '';
    haSubOriginOrder = [];
    savePrefs();
    setArrangeBar(false);
    renderHaSubDock();
    toast('Saved light order');
  }

  function cancelHaSubArrange() {
    if (!haSubArrangeMode) return;
    haSubArrangeMode = false;
    prefs.haOrder = haSubOriginOrder.slice();
    haSubArrangeId = '';
    haSubOriginOrder = [];
    setArrangeBar(false);
    renderHaSubDock();
    toast('Move cancelled');
  }

  var METRICS_MODES = [
    { id: 'off',     label: 'Off',     desc: 'Hide widget' },
    { id: 'bars',    label: 'Default', desc: 'Bars & values' },
    { id: 'compact', label: 'Compact', desc: 'Values only' }
  ];
  var METRICS_SIDES = [
    { id: 'left',  label: 'Left Side',  desc: 'Bottom-left of Home' },
    { id: 'right', label: 'Right Side', desc: 'Bottom-right of Home' }
  ];

  function getCoverSensorEntities() {
    var out = [];
    for (var i = 0; i < allHaEntities.length; i++) {
      var ent = allHaEntities[i];
      if (!ent || !ent.id) continue;
      if (ent.domain === 'sensor' || ent.domain === 'input_text' || String(ent.id).indexOf('sensor.') === 0 || String(ent.id).indexOf('input_text.') === 0) {
        out.push(ent);
      }
    }
    return out;
  }

  function getMediaPlayerEntities() {
    var out = [];
    for (var i = 0; i < allHaEntities.length; i++) {
      var ent = allHaEntities[i];
      if (ent && (ent.domain === 'media_player' || String(ent.id || '').indexOf('media_player.') === 0)) {
        out.push(ent);
      }
    }
    return out;
  }

  function getActiveMediaPlayer() {
    var players = getMediaPlayerEntities();
    if (!players.length) return null;
    if (prefs.mediaWidgetEntity) {
      for (var i = 0; i < players.length; i++) {
        if (players[i].id === prefs.mediaWidgetEntity) return players[i];
      }
    }
    for (var j = 0; j < players.length; j++) {
      var st = String(players[j].state || '').toLowerCase();
      if (st === 'playing' || (players[j].media && players[j].media.playing)) return players[j];
    }
    for (var k = 0; k < players.length; k++) {
      var st2 = String(players[k].state || '').toLowerCase();
      if (st2 === 'paused') return players[k];
    }
    return players[0];
  }

  function fmtMediaSec(sec) {
    var s = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function updateMediaProgress() {
    var ent = getActiveMediaPlayer();
    var fill = $('smBarFill');
    var elEl = $('smElapsed');
    var remEl = $('smRemaining');
    if (!ent || !fill || !elEl || !remEl) return;
    var dur = Number(ent.media_duration) || 0;
    var pos = Number(ent.media_position) || 0;
    var isPlaying = String(ent.state || '').toLowerCase() === 'playing' || !!(ent.media && ent.media.playing);
    if (isPlaying) {
      if (ent.media && typeof ent.media.positionAt === 'number' && ent.media.positionAt > 0) {
        pos += Math.max(0, (Date.now() - ent.media.positionAt) / 1000);
      } else if (ent.media_position_updated_at) {
        var updatedMs = Date.parse(String(ent.media_position_updated_at).replace(/(\.\d{3})\d+/, '$1'));
        if (!isNaN(updatedMs)) {
          pos += Math.max(0, (Date.now() - updatedMs) / 1000);
        }
      }
    }
    if (dur > 0) {
      pos = Math.min(dur, Math.max(0, pos));
      fill.style.width = ((pos / dur) * 100).toFixed(1) + '%';
      text(elEl, fmtMediaSec(pos));
      text(remEl, '-' + fmtMediaSec(dur - pos));
    } else {
      fill.style.width = '0%';
      text(elEl, fmtMediaSec(pos));
      text(remEl, '-0:00');
    }
  }

  function updateMediaWidgetFocus() {
    var btns = ['smPrevBtn', 'smPlayBtn', 'smNextBtn'];
    for (var i = 0; i < btns.length; i++) {
      var b = $(btns[i]);
      if (b) b.classList.toggle('focus', zone === 'media' && mediaFocusIdx === i);
    }
  }

  function syncMediaWidget() {
    clearInterval(mediaTickTimer);
    mediaTickTimer = null;
    var w = $('statusMedia');
    if (!w) return;
    var show = !!(prefs.mediaWidgetEnabled && tab === 0 && !covered && !document.hidden && !scenicModeActive);
    var ent = show ? getActiveMediaPlayer() : null;
    var entState = ent ? String(ent.state || '').toLowerCase() : '';
    var hasActiveMedia = !!(ent && (entState === 'playing' || entState === 'paused' || (ent.media && ent.media.playing)));
    w.classList.toggle('visible', !!(show && hasActiveMedia));
    w.setAttribute('aria-hidden', (show && hasActiveMedia) ? 'false' : 'true');
    if (!show || !hasActiveMedia) {
      if (zone === 'media') { zone = 'grid'; updateFocus(false); }
      return;
    }
    var title = ent.media_title || ent.mediaTitle || ent.app_name || ent.appName || ent.title || 'Nothing Playing';
    var artist = (ent.media_artist || ent.mediaArtist) ? (' \u2022 ' + (ent.media_artist || ent.mediaArtist)) : '';
    var fullTitle = title + artist;
    var tEl = $('smTitleArtist');
    text(tEl, fullTitle);
    if (tEl) tEl.classList.toggle('scrolling', fullTitle.length > 24);
    var cov = $('smCover');
    if (cov) {
      var pic = '';
      if (prefs.mediaWidgetCoverEntity) {
        for (var ci = 0; ci < allHaEntities.length; ci++) {
          if (allHaEntities[ci] && allHaEntities[ci].id === prefs.mediaWidgetCoverEntity) {
            var stVal = String(allHaEntities[ci].state || '').trim();
            if (stVal && stVal !== 'unknown' && stVal !== 'unavailable') pic = stVal;
            break;
          }
        }
      }
      if (!pic) pic = ent.entity_picture || '';
      w.classList.toggle('no-cover', !pic);
      if (pic && cov.getAttribute('data-src') !== pic) {
        cov.setAttribute('data-src', pic);
        cov.onload = function () { cov.classList.add('loaded'); };
        cov.onerror = function () { cov.classList.remove('loaded'); };
        cov.src = pic;
      } else if (!pic) {
        cov.removeAttribute('data-src');
        cov.classList.remove('loaded');
      }
    }
    var isPlaying = String(ent.state || '').toLowerCase() === 'playing' || !!(ent.media && ent.media.playing);
    var pIcon = $('smPlayIcon');
    if (pIcon) {
      pIcon.innerHTML = isPlaying
        ? '<path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z"/>'
        : '<path d="M8 5v14l11-7-11-7z"/>';
    }
    updateMediaProgress();
    updateMediaWidgetFocus();
    if (isPlaying) {
      mediaTickTimer = setInterval(updateMediaProgress, 1000);
    }
  }

  function mediaWidgetAct(cmd) {
    var ent = getActiveMediaPlayer();
    if (!ent) return;
    Glasshouse.ha.act(ent.id, cmd, function () {
      setTimeout(function () { fetchHaEntities(); }, 250);
    });
  }
  if ($('smPrevBtn')) $('smPrevBtn').onclick = function () { mediaWidgetAct('previous'); };
  if ($('smPlayBtn')) $('smPlayBtn').onclick = function () { mediaWidgetAct('play_pause'); };
  if ($('smNextBtn')) $('smNextBtn').onclick = function () { mediaWidgetAct('next'); };

  function renderWidgetsModal() {
    var grid = $('widgetsModalGrid');
    if (!grid) return;
    grid.innerHTML = '';
    var row = document.createElement('div');
    row.className = 'widgets-hub-row';
    var items = [
      { id: 'metrics', name: 'TV Metrics Widget', desc: (prefs.metricsMode && prefs.metricsMode !== 'off') ? ('Active (' + prefs.metricsMode + ')') : 'Off \u2014 CPU, RAM, Temp & Net' },
      { id: 'media', name: 'Media Player Widget', desc: prefs.mediaWidgetEnabled ? ('On \u2014 ' + (prefs.mediaWidgetPos === 'left' ? 'Left' : 'Right')) : 'Off \u2014 iOS-style Now Playing' }
    ];
    for (var i = 0; i < items.length; i++) {
      var c = document.createElement('button');
      c.type = 'button';
      c.className = 'hamode-card' + (widgetsModalIdx === i ? ' focus' : '');
      c.innerHTML = '<div class="hamode-name">' + esc(items[i].name) + '</div><div class="hamode-desc">' + esc(items[i].desc) + '</div>';
      row.appendChild(c);
    }
    grid.appendChild(row);
  }

  function openWidgetsModal() {
    if (tab !== 0) changeTab(0, true);
    widgetsModalIdx = 0;
    widgetsModalOpen = true;
    renderWidgetsModal();
    var m = $('widgetsModal');
    if (m) m.classList.add('open');
  }

  function closeWidgetsModal() {
    if (!widgetsModalOpen) return;
    widgetsModalOpen = false;
    var m = $('widgetsModal');
    if (m) m.classList.remove('open');
    var g = $('widgetsModalGrid');
    if (g) g.innerHTML = '';
    blurActive();
  }

  function widgetsModalKey(k) {
    if (k === 38) widgetsModalIdx = 0;
    else if (k === 40) widgetsModalIdx = 1;
    renderWidgetsModal();
  }

  function widgetsModalActivate() {
    var pick = widgetsModalIdx;
    closeWidgetsModal();
    if (pick === 0) openMetricsModal();
    else openMediaModal();
  }

  function getMediaModalItems() {
    var players = getMediaPlayerEntities();
    var curEnt = prefs.mediaWidgetEntity || '';
    var pLabel = 'Auto';
    for (var p = 0; p < players.length; p++) {
      if (players[p].id === curEnt) { pLabel = players[p].name || players[p].id; break; }
    }
    var sensors = getCoverSensorEntities();
    var curCov = prefs.mediaWidgetCoverEntity || '';
    var cLabel = 'Auto';
    for (var s = 0; s < sensors.length; s++) {
      if (sensors[s].id === curCov) { cLabel = sensors[s].name || sensors[s].id; break; }
    }
    return [
      { id: 'enabled', title: 'Status Media Bar', desc: 'Show Now Playing in top bar', toggle: !!prefs.mediaWidgetEnabled },
      { id: 'player', title: 'Media Player', desc: players.length ? (players.length + ' available') : 'No players found', pill: pLabel },
      { id: 'cover', title: 'Cover Sensor', desc: sensors.length ? (sensors.length + ' available') : 'No sensors found', pill: cLabel }
    ];
  }

  function renderMediaModal() {
    var list = $('mediaModalGrid');
    if (!list) return;
    var prevScroll = list.scrollTop;
    var items = getMediaModalItems();
    var frag = document.createDocumentFragment();
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'scenic-row' + (mediaModalRow === i ? ' focus' : '');
      var rightHtml = '';
      if (typeof it.toggle === 'boolean') {
        rightHtml = '<span class="scenic-switch' + (it.toggle ? ' on' : '') + '"><span class="scenic-knob"></span></span>';
      } else {
        rightHtml = '<span class="scenic-pill">' + esc(it.pill || '') + '</span>';
      }
      row.innerHTML =
        '<div class="scenic-row-text"><div class="scenic-row-title">' + esc(it.title) + '</div><div class="scenic-row-desc">' + esc(it.desc) + '</div></div>' +
        rightHtml;
      frag.appendChild(row);
    }
    list.innerHTML = '';
    list.appendChild(frag);
    list.scrollTop = prevScroll;
    text($('mediaModalBadge'), prefs.mediaWidgetEnabled ? (prefs.mediaWidgetPos === 'left' ? 'Left' : 'Right') : 'Off');
  }

  function openMediaModal() {
    if (tab !== 0) changeTab(0, true);
    mediaModalRow = 0;
    mediaModalOpen = true;
    renderMediaModal();
    var m = $('mediaModal');
    if (m) m.classList.add('open');
  }

  function closeMediaModal() {
    if (!mediaModalOpen) return;
    mediaModalOpen = false;
    var m = $('mediaModal');
    if (m) m.classList.remove('open');
    var g = $('mediaModalGrid');
    if (g) g.innerHTML = '';
    if (panelMode) { buildControlsList(); renderPanel(); }
    blurActive();
  }

  function mediaModalKey(k) {
    var items = getMediaModalItems();
    if (k === 38) mediaModalRow = Math.max(0, mediaModalRow - 1);
    else if (k === 40) mediaModalRow = Math.min(items.length - 1, mediaModalRow + 1);
    else if (k === 37) { mediaModalActivate(-1); return; }
    else if (k === 39) { mediaModalActivate(1); return; }
    renderMediaModal();
  }

  function mediaModalActivate(dir) {
    var step = (dir === -1) ? -1 : 1;
    var items = getMediaModalItems();
    var it = items[mediaModalRow];
    if (!it) return;
    if (it.id === 'enabled') {
      prefs.mediaWidgetEnabled = !prefs.mediaWidgetEnabled;
    } else if (it.id === 'pos') {
      prefs.mediaWidgetPos = (prefs.mediaWidgetPos === 'left') ? 'right' : 'left';
    } else if (it.id === 'player') {
      var players = getMediaPlayerEntities();
      if (players.length) {
        var ids = [''];
        for (var i = 0; i < players.length; i++) ids.push(players[i].id);
        var cur = ids.indexOf(prefs.mediaWidgetEntity || '');
        prefs.mediaWidgetEntity = ids[(cur + step + ids.length) % ids.length];
      }
    } else if (it.id === 'cover') {
      var sensors = getCoverSensorEntities();
      if (sensors.length) {
        var sIds = [''];
        for (var j = 0; j < sensors.length; j++) sIds.push(sensors[j].id);
        var sCur = sIds.indexOf(prefs.mediaWidgetCoverEntity || '');
        prefs.mediaWidgetCoverEntity = sIds[(sCur + step + sIds.length) % sIds.length];
      }
    }
    savePrefs();
    syncMediaWidget();
    renderMediaModal();
  }

  function renderMetricsModal() {
    var grid = $('metricsModalGrid');
    if (!grid) return;
    grid.innerHTML = '';
    var curMode = prefs.metricsMode || (prefs.showMetrics ? 'bars' : 'off');
    var curSide = prefs.metricsPos === 'right' ? 'right' : 'left';

    var row0 = document.createElement('div');
    row0.className = 'modal-pill-row';
    for (var i = 0; i < METRICS_MODES.length; i++) {
      var m = METRICS_MODES[i];
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'hamode-card' + (curMode === m.id ? ' active' : '') + (metricsModalRow === 0 && metricsModalIdx === i ? ' focus' : '');
      card.setAttribute('data-mmodal', '0:' + i);
      var prevHtml = '';
      if (m.id === 'off') {
        prevHtml = '<div class="hamode-preview" style="height:86px"><div class="hm-bar"></div></div>';
      } else if (m.id === 'bars') {
        prevHtml = '<div class="hamode-preview" style="height:86px"><div class="mw-prev-box">' +
          '<div class="mw-prev-line"><span class="mw-prev-dot"></span><span class="mw-prev-bar"></span><span class="mw-prev-dot"></span></div>' +
          '<div class="mw-prev-line"><span class="mw-prev-dot"></span><span class="mw-prev-bar" style="background:#fbbf24"></span><span class="mw-prev-dot"></span></div>' +
          '<div class="mw-prev-line"><span class="mw-prev-dot"></span><span class="mw-prev-bar"></span><span class="mw-prev-dot"></span></div>' +
          '</div></div>';
      } else {
        prevHtml = '<div class="hamode-preview" style="height:86px"><div class="mw-prev-box compact">' +
          '<span class="mw-prev-dot"></span><span class="mw-prev-dot"></span><span class="mw-prev-dot"></span>' +
          '</div></div>';
      }
      card.innerHTML = prevHtml + '<div class="hamode-name">' + esc(m.label) + '</div><div class="hamode-desc">' + esc(m.desc) + '</div>';
      row0.appendChild(card);
    }
    grid.appendChild(row0);

    var row1 = document.createElement('div');
    row1.className = 'modal-pill-row';
    for (var j = 0; j < METRICS_SIDES.length; j++) {
      var s = METRICS_SIDES[j];
      var sc = document.createElement('button');
      sc.type = 'button';
      sc.className = 'hamode-card' + (curSide === s.id ? ' active' : '') + (metricsModalRow === 1 && metricsModalIdx === j ? ' focus' : '');
      sc.setAttribute('data-mmodal', '1:' + j);
      sc.innerHTML = '<div class="hamode-name">' + esc(s.label) + '</div><div class="hamode-desc">' + esc(s.desc) + '</div>';
      row1.appendChild(sc);
    }
    grid.appendChild(row1);

    var row2 = document.createElement('div');
    row2.className = 'modal-pill-row';
    var mc = document.createElement('button');
    mc.type = 'button';
    mc.className = 'hamode-card' + (prefs.mediaWidgetEnabled ? ' active' : '') + (metricsModalRow === 2 ? ' focus' : '');
    mc.setAttribute('data-mmodal', '2:0');
    mc.innerHTML = '<div class="hamode-name">Status Media Bar</div><div class="hamode-desc">' + (prefs.mediaWidgetEnabled ? 'On' : 'Off') + ' \u00B7 OK to configure</div>';
    row2.appendChild(mc);
    grid.appendChild(row2);

    var badgeTxt = curMode === 'off' ? 'Off' : ((curSide === 'right' ? 'Right' : 'Left') + ' \u00B7 ' + (curMode === 'compact' ? 'Compact' : 'Default'));
    text($('metricsModalBadge'), badgeTxt + ' · Auto-Right on Top Shelf');
  }

  function openMetricsModal() {
    if (tab !== 0) changeTab(0, true);
    metricsModalRow = 0;
    var curMode = prefs.metricsMode || (prefs.showMetrics ? 'bars' : 'off');
    metricsModalIdx = Math.max(0, arrFindIndex(METRICS_MODES, function (m) { return m.id === curMode; }));
    metricsModalOpen = true;
    renderMetricsModal();
    var m = $('metricsModal');
    if (m) m.className = 'open';
  }

  function closeMetricsModal() {
    if (!metricsModalOpen) return;
    metricsModalOpen = false;
    var m = $('metricsModal');
    if (m) m.className = '';
    var g = $('metricsModalGrid');
    if (g) g.innerHTML = '';
    if (panelMode) {
      buildControlsList();
      renderPanel();
    }
    blurActive();
  }

  function updateMetricsModalFocus() {
    var grid = $('metricsModalGrid');
    if (!grid) return;
    var rows = grid.children;
    for (var r = 0; r < rows.length; r++) {
      var cards = rows[r].children;
      for (var c = 0; c < cards.length; c++) {
        cards[c].classList.toggle('focus', metricsModalRow === r && metricsModalIdx === c);
      }
    }
  }

  function metricsModalKey(k) {
    if (k === 38) { metricsModalRow = Math.max(0, metricsModalRow - 1); metricsModalIdx = 0; }
    else if (k === 40) { metricsModalRow = Math.min(2, metricsModalRow + 1); metricsModalIdx = 0; }
    else if (k === 37) { metricsModalIdx = Math.max(0, metricsModalIdx - 1); }
    else if (k === 39) {
      var max = (metricsModalRow === 0 ? METRICS_MODES.length : (metricsModalRow === 1 ? METRICS_SIDES.length : 1)) - 1;
      metricsModalIdx = Math.min(max, metricsModalIdx + 1);
    }
    updateMetricsModalFocus();
  }

  function metricsModalActivate() {
    if (metricsModalRow === 2) {
      closeMetricsModal();
      openMediaModal();
      return;
    }
    if (metricsModalRow === 0) {
      var m = METRICS_MODES[metricsModalIdx];
      if (m) {
        prefs.metricsMode = m.id;
        prefs.showMetrics = m.id !== 'off';
      }
    } else {
      var s = METRICS_SIDES[metricsModalIdx];
      if (s) prefs.metricsPos = s.id;
    }
    savePrefs();
    syncMetricsWidget();
    renderMetricsModal();
    toast('Metrics: ' + (prefs.metricsMode === 'off' ? 'Off' : ((prefs.metricsPos === 'right' ? 'Right' : 'Left') + ' \u00B7 ' + (prefs.metricsMode === 'compact' ? 'Compact' : 'Default'))));
  }

  function setHaMode(modeId) {
    prefs.haMode = modeId;
    savePrefs();
    applyHaMode();
    safeApplyThemeClass(effectiveTheme());
    if ((prefs.haMode === 'tiles' || prefs.haMode === 'dock') && !haEntitiesLoaded) {
      fetchHaEntities(function () {
        if (tab === 0) {
          makeView(false);
          if (prefs.haMode === 'dock') renderHaSubDock();
          updateStageClasses();
        }
      });
    } else if (tab === 0) {
      makeView(false);
      if (prefs.haMode === 'dock') renderHaSubDock();
      updateStageClasses();
    }
    buildControlsList();
    renderPanel();
  }

  function haModePreviewHtml(id) {
    if (id === 'left') {
      return '<div class="hamode-preview"><div class="hm-left-pill hm-glow"></div><div class="hm-bar"></div><div class="hm-stat"></div><div class="hm-left-drawer"></div><div class="hm-dock"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    }
    if (id === 'right') {
      return '<div class="hamode-preview"><div class="hm-bar"></div><div class="hm-stat"></div><div class="hm-right-dot hm-glow"></div><div class="hm-right-drawer"></div><div class="hm-dock"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    }
    if (id === 'tiles') {
      return '<div class="hamode-preview"><div class="hm-bar"></div><div class="hm-stat"></div><div class="hm-dock"><i class="hm-glow"></i><i class="hm-glow"></i><i></i><i></i><i></i><i></i></div></div>';
    }
    if (id === 'dock') {
      return '<div class="hamode-preview"><div class="hm-bar"></div><div class="hm-stat"></div><div class="hm-dock"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="hm-subdock"><i class="hm-glow"></i><i class="hm-glow"></i><i class="hm-glow"></i><i class="hm-glow"></i></div></div>';
    }
    return '<div class="hamode-preview"><div class="hm-bar"></div><div class="hm-stat"></div><div class="hm-dock"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
  }

  function renderHaModeModal() {
    var grid = $('haModeGrid');
    if (!grid) return;
    grid.innerHTML = '';
    for (var i = 0; i < HA_MODES.length; i++) {
      var m = HA_MODES[i];
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'hamode-card' + (i === haModeModalIdx ? ' focus' : '') + (prefs.haMode === m.id ? ' active' : '');
      card.setAttribute('data-hamode', String(i));
      card.innerHTML = haModePreviewHtml(m.id) +
        '<div class="hamode-title"><span>' + esc(m.name) + '</span><span class="hamode-check">\u2713 Active</span></div>' +
        '<div class="hamode-desc">' + esc(m.desc) + '</div>';
      grid.appendChild(card);
    }
    var cur = HA_MODES[haModeModalIdx] || HA_MODES[0];
    var mgBtn = $('haManageBtn');
    if (mgBtn) mgBtn.className = 'input-fav-btn' + (haModeModalRow === 1 ? ' focus' : '');
    text($('haModeBadge'), haModeModalRow === 1 ? 'HA Entities' : cur.name);
  }

  function openHaModeModal() {
    haModeModalIdx = Math.max(0, arrFindIndex(HA_MODES, function (m) { return m.id === prefs.haMode; }));
    haModeModalRow = 0;
    haModeModalOpen = true;
    renderHaModeModal();
    var m = $('haModeModal');
    if (m) m.className = 'open';
  }

  function closeHaModeModal() {
    if (!haModeModalOpen) return;
    haModeModalOpen = false;
    var m = $('haModeModal');
    if (m) m.className = '';
    var g = $('haModeGrid');
    if (g) g.innerHTML = '';
    blurActive();
  }

  function updateHaModeModalFocus() {
    var grid = $('haModeGrid');
    if (grid) {
      var cards = grid.children;
      for (var i = 0; i < cards.length; i++) {
        cards[i].classList.toggle('focus', haModeModalRow === 0 && i === haModeModalIdx);
      }
    }
    var cur = HA_MODES[haModeModalIdx] || HA_MODES[0];
    var mgBtn = $('haManageBtn');
    if (mgBtn) mgBtn.className = 'input-fav-btn' + (haModeModalRow === 1 ? ' focus' : '');
    text($('haModeBadge'), haModeModalRow === 1 ? 'HA Entities' : cur.name);
  }

  function haModeModalKey(k) {
    if (k === 38) haModeModalRow = 0;
    else if (k === 40) haModeModalRow = 1;
    else if (haModeModalRow === 0 && k === 37) haModeModalIdx = Math.max(0, haModeModalIdx - 1);
    else if (haModeModalRow === 0 && k === 39) haModeModalIdx = Math.min(HA_MODES.length - 1, haModeModalIdx + 1);
    updateHaModeModalFocus();
  }

  function haModeModalActivate() {
    if (haModeModalRow === 1) {
      closeHaModeModal();
      openHideHaModal();
      return;
    }
    var m = HA_MODES[haModeModalIdx];
    if (!m) return;
    setHaMode(m.id);
    closeHaModeModal();
    toast('Lights: ' + m.name);
  }

  // ---- Glass Style Visual Picker Modal (#themeModal) ----
  function applyThemeSelection(themeId) {
    if (themeSwitching || !themeId) return;
    themeSwitching = true;
    prefs.theme = themeId;
    savePrefs();
    var sweep = $('themeSweep');
    if (sweep) {
      sweep.className = '';
      void sweep.offsetWidth;
      sweep.className = 'active';
    }
    setTimeout(function () {
      if (sweep) sweep.className = '';
      requestAnimationFrame(function () {
        applyThemeAndWall(true, true);
      });
    }, 450);
    setTimeout(function () {
      themeSwitching = false;
    }, 900);
    buildControlsList();
    renderPanel();
  }

  function renderThemeModal() {
    var grid = $('themeGrid');
    if (grid) {
      grid.innerHTML = '';
      for (var i = 0; i < THEMES.length; i++) {
        var t = THEMES[i];
        var card = document.createElement('button');
        card.type = 'button';
        card.className = 'theme-card' +
          (themeModalSection === 0 && i === themeModalIdx ? ' focus' : '') +
          (prefs.theme === t.id ? ' active' : '');
        card.setAttribute('data-theme', String(i));
        card.innerHTML =
          '<div class="theme-preview" style="background:' + esc(t.bg) + '">' +
          '<div class="theme-preview-bar" style="background:' + esc(t.bar) + '"></div>' +
          '<div class="theme-preview-dock" style="background:' + esc(t.dock) + '"><i></i><i></i><i></i><i></i></div>' +
          '</div>' +
          '<div class="theme-card-head">' +
          '<span class="theme-card-title"><span class="theme-orb" style="background:' + esc(t.swatch) + '"></span>' + esc(t.name) + '</span>' +
          '<span class="hamode-check">\u2713 Active</span>' +
          '</div>';
        grid.appendChild(card);
      }
    }
    var tGrid = $('tileStyleGrid');
    if (tGrid) {
      tGrid.innerHTML = '';
      for (var i = 0; i < TILE_STYLES.length; i++) {
        var ts = TILE_STYLES[i];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tile-style-card' +
          (themeModalSection === 1 && i === themeModalTileIdx ? ' focus' : '') +
          (prefs.iconStyle === ts.id ? ' active' : '');
        btn.setAttribute('data-tilestyle', String(i));
        btn.innerHTML =
          '<div class="theme-card-head">' +
          '<span class="theme-card-title">' + esc(ts.name) + '</span>' +
          '<span class="hamode-check">\u2713 Active</span>' +
          '</div>';
        tGrid.appendChild(btn);
      }
    }
    var curTheme = arrFind(THEMES, function (t) { return t.id === prefs.theme; }) || THEMES[0];
    var curTile = arrFind(TILE_STYLES, function (ts) { return ts.id === prefs.iconStyle; }) || TILE_STYLES[0];
    text($('themeModalBadge'), curTheme.name + ' \u00B7 ' + curTile.name);
    var tvBtn = $('themeTileVisualsBtn');
    if (tvBtn) tvBtn.classList.toggle('focus', themeModalSection === 2);
  }

  function openThemeModal() {
    themeModalSection = 0;
    themeModalIdx = Math.max(0, arrFindIndex(THEMES, function (t) { return t.id === prefs.theme; }));
    themeModalTileIdx = Math.max(0, arrFindIndex(TILE_STYLES, function (ts) { return ts.id === prefs.iconStyle; }));
    themeModalOpen = true;
    renderThemeModal();
    var m = $('themeModal');
    if (m) m.className = 'open';
  }

  function closeThemeModal() {
    if (!themeModalOpen) return;
    themeModalOpen = false;
    var m = $('themeModal');
    if (m) m.className = '';
    var g1 = $('themeGrid');
    if (g1) g1.innerHTML = '';
    var g2 = $('tileStyleGrid');
    if (g2) g2.innerHTML = '';
    blurActive();
  }

  function updateThemeModalFocus() {
    var grid = $('themeGrid');
    if (grid) {
      var kids = grid.children;
      for (var i = 0; i < kids.length; i++) {
        kids[i].classList.toggle('focus', themeModalSection === 0 && i === themeModalIdx);
      }
    }
    var tGrid = $('tileStyleGrid');
    if (tGrid) {
      var tKids = tGrid.children;
      for (var j = 0; j < tKids.length; j++) {
        tKids[j].classList.toggle('focus', themeModalSection === 1 && j === themeModalTileIdx);
      }
    }
    var tvBtn = $('themeTileVisualsBtn');
    if (tvBtn) tvBtn.classList.toggle('focus', themeModalSection === 2);
  }

  function themeModalKey(k) {
    var maxTheme = THEMES.length - 1;
    var maxTile = TILE_STYLES.length - 1;
    if (themeModalSection === 0) {
      if (k === 37) themeModalIdx = Math.max(0, themeModalIdx - 1);
      else if (k === 39) themeModalIdx = Math.min(maxTheme, themeModalIdx + 1);
      else if (k === 38) themeModalIdx = Math.max(0, themeModalIdx - 2);
      else if (k === 40) {
        if (themeModalIdx + 2 <= maxTheme) {
          themeModalIdx += 2;
        } else {
          themeModalSection = 1;
          themeModalTileIdx = Math.min(maxTile, themeModalIdx % 2);
        }
      }
    } else if (themeModalSection === 1) {
      if (k === 37) themeModalTileIdx = Math.max(0, themeModalTileIdx - 1);
      else if (k === 39) themeModalTileIdx = Math.min(maxTile, themeModalTileIdx + 1);
      else if (k === 38) {
        if (themeModalTileIdx >= 2) {
          themeModalTileIdx -= 2;
        } else {
          themeModalSection = 0;
          themeModalIdx = Math.min(maxTheme, 6 + (themeModalTileIdx % 2));
        }
      } else if (k === 40) {
        if (themeModalTileIdx + 2 <= maxTile) {
          themeModalTileIdx += 2;
        } else {
          themeModalSection = 2;
        }
      }
    } else if (themeModalSection === 2) {
      if (k === 38) {
        themeModalSection = 1;
      }
    }
    updateThemeModalFocus();
  }

  function themeModalActivate() {
    if (themeModalSection === 0) {
      var t = THEMES[themeModalIdx];
      if (!t) return;
      if (tab !== 0) changeTab(0, true);
      applyThemeSelection(t.id);
      renderThemeModal();
      toast('Glass Style: ' + t.name);
    } else if (themeModalSection === 1) {
      var ts = TILE_STYLES[themeModalTileIdx];
      if (!ts) return;
      if (tab !== 0) changeTab(0, true);
      prefs.iconStyle = ts.id;
      savePrefs();
      applyThemeAndWall(true, true);
      tabDomCache = [null, null, null];
      renderGrid();
      buildControlsList();
      renderPanel();
      renderThemeModal();
      toast('Tile Type: ' + ts.name);
    } else if (themeModalSection === 2) {
      openTileVisualsModal();
    }
  }

  // ---- Manage / Unmerge Individual App Groups Modal (#unmergeModal) ----
  function makeMiniAppIconEl(appItem) {
    var ico = document.createElement('span');
    ico.className = 'merge-ico ' + (appItem && appItem.cls ? appItem.cls : '');
    if (appItem) {
      ico.appendChild(GlassLogos.renderArtwork(appItem, { large: false, forceNative: prefs.iconStyle === 'native' && appItem.kind === 'app' }));
    }
    return ico;
  }

  function renderUnmergeModal() {
    var box = $('unmergeList');
    if (!box) return;
    var prevScroll = box.scrollTop;
    box.innerHTML = '';
    var groups = Array.isArray(prefs.customGroups) ? prefs.customGroups : [];
    text($('unmergeBadge'), groups.length + (groups.length === 1 ? ' Group' : ' Groups'));
    if (!groups.length) {
      var empty = document.createElement('div');
      empty.className = 'adv-row';
      empty.innerHTML = '<span>No custom merged app groups<small>Pick two or more apps above to create a group</small></span>';
      box.appendChild(empty);
      return;
    }
    unmergeIdx = Math.max(0, Math.min(unmergeIdx, groups.length - 1));
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      var ids = g.ids || [];
      var names = ids.map(function (id) { return appTitleById(id) || id; }).join(' + ');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'adv-row danger-row' + (mergeFocusSec === 1 && i === unmergeIdx ? ' focus' : '');
      btn.setAttribute('data-unmerge', String(i));

      var left = document.createElement('span');
      left.className = 'unmerge-left';
      var iconsWrap = document.createElement('span');
      iconsWrap.className = 'unmerge-icons';
      for (var j = 0; j < ids.length; j++) {
        var aObj = arrFind(allApps, function (a) { return a.id === ids[j]; });
        if (aObj) iconsWrap.appendChild(makeMiniAppIconEl(aObj));
      }
      left.appendChild(iconsWrap);

      var txtWrap = document.createElement('span');
      txtWrap.innerHTML = esc(names) + '<small>Press OK to unmerge this group back into separate tiles</small>';
      left.appendChild(txtWrap);

      var pill = document.createElement('span');
      pill.className = 'setting-pill';
      pill.textContent = 'Unmerge';

      btn.appendChild(left);
      btn.appendChild(pill);
      box.appendChild(btn);
    }
    box.scrollTop = prevScroll;
    if (mergeFocusSec === 1 && box.children[unmergeIdx]) {
      var uf = box.children[unmergeIdx];
      var uTop = uf.offsetTop;
      var uBot = uTop + uf.offsetHeight;
      if (uTop < box.scrollTop + 6) box.scrollTop = Math.max(0, uTop - 6);
      else if (uBot > box.scrollTop + box.clientHeight - 6) box.scrollTop = Math.max(0, uBot - box.clientHeight + 6);
    }
  }

  function openUnmergeModal() {
    unmergeIdx = 0;
    unmergeModalOpen = true;
    renderUnmergeModal();
    var m = $('unmergeModal');
    if (m) m.className = 'open';
  }

  function closeUnmergeModal() {
    if (!unmergeModalOpen) return;
    unmergeModalOpen = false;
    var m = $('unmergeModal');
    if (m) m.className = '';
    var ul = $('unmergeList');
    if (ul) ul.innerHTML = '';
    if (advModalOpen) renderAdvModal();
    blurActive();
  }

  function updateUnmergeModalFocus() {
    var box = $('unmergeList');
    if (!box) return;
    var kids = box.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].classList.toggle('focus', mergeFocusSec === 1 && i === unmergeIdx);
    }
    if (mergeFocusSec === 1 && kids[unmergeIdx]) {
      scrollElIntoView(box, kids[unmergeIdx], 16);
    }
  }

  function unmergeModalKey(k) {
    var max = Math.max(0, ((prefs.customGroups || []).length) - 1);
    if (k === 38) unmergeIdx = Math.max(0, unmergeIdx - 1);
    else if (k === 40) unmergeIdx = Math.min(max, unmergeIdx + 1);
    updateUnmergeModalFocus();
  }

  function unmergeModalActivate() {
    if (!Array.isArray(prefs.customGroups) || !prefs.customGroups[unmergeIdx]) {
      closeUnmergeModal();
      return;
    }
    var removed = prefs.customGroups.splice(unmergeIdx, 1)[0];
    if (removed && removed.key) {
      if (prefs.groupChoice) delete prefs.groupChoice[removed.key];
      if (prefs.groupAppearance) delete prefs.groupAppearance[removed.key];
    }
    savePrefs();
    makeView(false);
    renderUnmergeModal();
    toast('Unmerged group');
  }

  // ---- Status Bar & HUD Right-Side Sheet (#statusBarModal) ----
  function getTopShelfRows() {
    var ct = prefs.jfContentType || 'both';
    var ctLabel = ct === 'movies' ? 'Movies Only' : (ct === 'shows' ? 'TV Shows Only' : 'Movies & Shows');
    var cnt = Math.max(1, Math.min(12, Number(prefs.jfTitleCount) || 5));
    var autoSec = (typeof prefs.jfAutoSec === 'number') ? prefs.jfAutoSec : 30;
    var userLbl = prefs.jellyfinUser ? prefs.jellyfinUser : 'None';
    var userAvatar = '';
    if (prefs.jellyfinUser) {
      for (var u = 0; u < topShelfUsers.length; u++) {
        if (String(topShelfUsers[u].Id).toLowerCase() === String(prefs.jellyfinUser).toLowerCase() ||
            String(topShelfUsers[u].Name || '').toLowerCase() === String(prefs.jellyfinUser).toLowerCase()) {
          userLbl = String(topShelfUsers[u].Name || prefs.jellyfinUser);
          if (topShelfUsers[u].PrimaryImageTag) {
            userAvatar = prefs.jellyfinUrl + '/Users/' + encodeURIComponent(topShelfUsers[u].Id) + '/Images/Primary?maxWidth=64&tag=' + encodeURIComponent(topShelfUsers[u].PrimaryImageTag);
          }
          break;
        }
      }
    }
    var ebMode = prefs.jfEyebrowMode || 'off';
    var ebLbl = ebMode === 'all' ? 'All' : (ebMode === 'type_year' ? 'Type & Year' : (ebMode === 'provider_type' ? 'Provider & Type' : (ebMode === 'type' ? 'Type Only' : 'Off')));
    var pillOp = (typeof prefs.jfPillOpacity === 'number') ? prefs.jfPillOpacity : 0;
    return [
      { id: 'enabled', title: 'Enable Top Shelf', desc: 'Show Jellyfin suggestions (reloads launcher when disabled)', toggle: prefs.jfEnabled !== false },
      { id: 'keepShelf', title: 'Keep Top Shelf Up', desc: 'Keep suggestion & backdrop visible on Home', toggle: !!prefs.jellyfinKeepShelf },
      { id: 'users', title: 'Next Up User', desc: 'Select Jellyfin user for Next Up & Continue Watching', pill: userLbl + ' \u203A', avatar: userAvatar },
      { id: 'contentType', title: 'Content Type', desc: 'Show Movies, TV Shows, or Both', pill: '\u2039 ' + ctLabel + ' \u203A' },
      { id: 'showEyebrow', title: 'Media Badge', desc: 'Provider, content type & year pill above title', pill: '\u2039 ' + ebLbl + ' \u203A' },
      { id: 'showDesc', title: 'Show Description', desc: 'Display plot overview under the title', toggle: prefs.jfShowDesc !== false },
      { id: 'pillOpacity', title: 'Readability Pill Opacity', desc: 'Dark glass pill behind description (0% = off)', pill: '\u2039 ' + pillOp + '% \u203A' },
      { id: 'pillTitle', title: 'Include Title in Pill', desc: 'Wrap title and description in one pill', toggle: !!prefs.jfPillIncludeTitle },
      { id: 'titleCount', title: 'Number of Titles', desc: 'Titles in the Top Shelf roll (1\u201312)', steps: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], activeStep: cnt },
      { id: 'autoSec', title: 'Auto-Advance Timer', desc: 'Seconds before switching to next title', steps: [0, 15, 30, 45, 60], stepLabels: ['Off', '15s', '30s', '45s', '60s'], activeStep: autoSec },
      { id: 'refresh', title: 'Refresh Suggestions', desc: 'Fetch a fresh roll from Jellyfin now', pill: 'Refresh' }
    ];
  }

  function updateTopShelfFocusOnly() {
    var list = $('topShelfList');
    if (!list) return;
    var btns = list.querySelectorAll('[data-tsrow]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('focus', i === topShelfIdx);
    }
    var actEl = btns[topShelfIdx];
    if (actEl) {
      var top = actEl.offsetTop, h = actEl.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (top + h > list.scrollTop + list.clientHeight) list.scrollTop = top + h - list.clientHeight;
    }
    var upEl = $('topShelfScrollUp');
    var dnEl = $('topShelfScrollDown');
    if (upEl) upEl.classList.toggle('visible', list.scrollTop > 4);
    if (dnEl) dnEl.classList.toggle('visible', list.scrollTop + list.clientHeight < list.scrollHeight - 4);
  }

  function renderTopShelfModal() {
    var badge = $('topShelfServerBadge');
    var infoEl = $('topShelfServerInfo');
    if (!isJellyfinConfigured()) {
      if (badge) text(badge, 'Not Configured');
      if (infoEl) text(infoEl, 'Set Jellyfin Server URL & API Key in Glasshouse Dashboard -> Launcher settings.');
    } else {
      if (badge) text(badge, topShelfServerName || 'Connected');
      if (infoEl) text(infoEl, (topShelfServerName ? topShelfServerName + ' \u00B7 ' : '') + prefs.jellyfinUrl);
    }
    var list = $('topShelfList');
    if (!list) return;
    var rows = getTopShelfRows();
    topShelfIdx = Math.max(0, Math.min(topShelfIdx, rows.length - 1));
    var html = '';
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var cls = 'scenic-row' + (i === topShelfIdx ? ' focus' : '');
      var right = '';
      if (r.steps) {
        right = '<span class="ts-step-pills">';
        for (var s = 0; s < r.steps.length; s++) {
          var lbl = r.stepLabels ? r.stepLabels[s] : String(r.steps[s]);
          right += '<span class="ts-step-pill' + (r.steps[s] === r.activeStep ? ' active' : '') + '">' + esc(lbl) + '</span>';
        }
        right += '</span>';
      } else if (r.hasOwnProperty('toggle')) {
        right = '<span class="switch' + (r.toggle ? ' on' : '') + '"></span>';
      } else if (r.avatar) {
        right = '<span class="ts-user-row"><img class="ts-user-avatar" style="width:24px;height:24px;margin-right:8px;" src="' + r.avatar + '" alt=""><span class="setting-pill">' + esc(r.pill) + '</span></span>';
      } else {
        right = '<span class="setting-pill">' + esc(r.pill) + '</span>';
      }
      html += '<button type="button" class="' + cls + '" data-tsrow="' + i + '">' +
        '<span>' + esc(r.title) + '<small>' + esc(r.desc) + '</small></span>' + right + '</button>';
    }
    list.innerHTML = html;
    updateTopShelfFocusOnly();
  }

  function openTopShelfModal() {
    if (tab !== 0) changeTab(0);
    if (prefs.jfEnabled !== false && isJellyfinConfigured() && view[index]) {
      heroKey = '';
      drawHero(view[index], true);
    }
    topShelfModalOpen = true;
    topShelfIdx = 0;
    if (isJellyfinConfigured() && !topShelfServerName) {
      jfRawGet('/System/Info', function (info) {
        if (info && info.ServerName) {
          topShelfServerName = String(info.ServerName);
          if (topShelfModalOpen) renderTopShelfModal();
        }
      });
    }
    if (isJellyfinConfigured() && prefs.jellyfinUser && !topShelfUsers.length && !topShelfLoading) {
      topShelfLoading = true;
      jfRawGet('/Users', function (users) {
        topShelfLoading = false;
        if (Array.isArray(users)) topShelfUsers = users;
        if (topShelfModalOpen) renderTopShelfModal();
      });
    }
    renderTopShelfModal();
    var m = $('topShelfModal');
    if (m) m.className = 'open';
  }

  function closeTopShelfModal() {
    if (!topShelfModalOpen) return;
    topShelfModalOpen = false;
    var m = $('topShelfModal');
    if (m) m.className = '';
  }

  function topShelfModalKey(k) {
    var rows = getTopShelfRows();
    if (k === 38) {
      topShelfIdx = Math.max(0, topShelfIdx - 1);
      updateTopShelfFocusOnly();
    } else if (k === 40) {
      topShelfIdx = Math.min(rows.length - 1, topShelfIdx + 1);
      updateTopShelfFocusOnly();
    } else if (k === 37) {
      topShelfModalActivate(-1);
    } else if (k === 39) {
      topShelfModalActivate(1);
    }
  }

  function topShelfModalActivate(dir) {
    var rows = getTopShelfRows();
    var r = rows[topShelfIdx];
    if (!r) return;
    var step = (dir === -1) ? -1 : 1;
    if (r.id === 'enabled') {
      prefs.jfEnabled = (prefs.jfEnabled === false);
      savePrefs();
      toast('Reloading launcher\u2026');
      setTimeout(function () { location.reload(); }, 150);
      return;
    } else if (r.id === 'keepShelf') {
      prefs.jellyfinKeepShelf = !prefs.jellyfinKeepShelf;
      savePrefs();
      if (prefs.jellyfinKeepShelf && tab === 0 && isJellyfinConfigured() && view[index]) {
        heroKey = '';
        drawHero(view[index], true);
      }
    } else if (r.id === 'users') {
      openTopShelfUsersModal();
      return;
    } else if (r.id === 'contentType') {
      var ctOrder = ['both', 'movies', 'shows'];
      var ci = Math.max(0, ctOrder.indexOf(prefs.jfContentType || 'both'));
      prefs.jfContentType = ctOrder[(ci + step + ctOrder.length) % ctOrder.length];
      savePrefs();
      resetJellyfinState();
    } else if (r.id === 'showEyebrow') {
      var ebOrder = ['off', 'all', 'type_year', 'provider_type', 'type'];
      var ei = Math.max(0, ebOrder.indexOf(prefs.jfEyebrowMode || 'off'));
      prefs.jfEyebrowMode = ebOrder[(ei + step + ebOrder.length) % ebOrder.length];
      savePrefs();
      if (jfShelfActive && jfShelfItem) text($('eyebrow'), formatJfEyebrow(jfShelfItem));
      updateStageClasses();
    } else if (r.id === 'showDesc') {
      prefs.jfShowDesc = (prefs.jfShowDesc === false);
      savePrefs();
      updateStageClasses();
    } else if (r.id === 'pillOpacity') {
      var curOp = (typeof prefs.jfPillOpacity === 'number') ? prefs.jfPillOpacity : 0;
      prefs.jfPillOpacity = Math.max(0, Math.min(100, curOp + step * 10));
      savePrefs();
      updateStageClasses();
    } else if (r.id === 'pillTitle') {
      prefs.jfPillIncludeTitle = !prefs.jfPillIncludeTitle;
      savePrefs();
      updateStageClasses();
    } else if (r.id === 'titleCount') {
      var curCnt = Math.max(1, Math.min(12, Number(prefs.jfTitleCount) || 5));
      prefs.jfTitleCount = Math.max(1, Math.min(12, curCnt + step));
      savePrefs();
      resetJellyfinState();
    } else if (r.id === 'autoSec') {
      var secOrder = [0, 15, 30, 45, 60];
      var si = secOrder.indexOf((typeof prefs.jfAutoSec === 'number') ? prefs.jfAutoSec : 30);
      if (si === -1) si = 2;
      prefs.jfAutoSec = secOrder[(si + step + secOrder.length) % secOrder.length];
      savePrefs();
      if (jfShelfActive) startJfAutoTimer();
    } else if (r.id === 'refresh') {
      resetJellyfinState();
      toast('Refreshing Top Shelf suggestions\u2026');
    }
    renderTopShelfModal();
  }

  function getTopShelfUserRows() {
    var rows = [{ userId: '', name: 'None (Random Only)', tag: '' }];
    for (var i = 0; i < topShelfUsers.length; i++) {
      var u = topShelfUsers[i];
      rows.push({ userId: String(u.Id), name: String(u.Name || 'User'), tag: u.PrimaryImageTag || '' });
    }
    return rows;
  }

  function updateTopShelfUsersFocusOnly() {
    var list = $('topShelfUsersList');
    if (!list) return;
    if (topShelfLoading && !topShelfUsers.length) {
      list.innerHTML = '<div style="padding:24px;text-align:center;color:rgba(210,224,246,0.75);font-size:17px;">Loading Jellyfin users\u2026</div>';
      return;
    }
    var btns = list.querySelectorAll('[data-tsurow]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('focus', i === topShelfUsersIdx);
    }
    var actEl = btns[topShelfUsersIdx];
    if (actEl) {
      var top = actEl.offsetTop, h = actEl.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (top + h > list.scrollTop + list.clientHeight) list.scrollTop = top + h - list.clientHeight;
    }
    var upEl = $('topShelfScrollUp');
    var dnEl = $('topShelfScrollDown');
    if (upEl) upEl.classList.toggle('visible', list.scrollTop > 4);
    if (dnEl) dnEl.classList.toggle('visible', list.scrollTop + list.clientHeight < list.scrollHeight - 4);
  }

  function renderTopShelfUsersModal() {
    var badge = $('topShelfUsersBadge');
    if (badge) text(badge, prefs.jellyfinUser ? 'Selected' : 'None');
    var list = $('topShelfUsersList');
    if (!list) return;
    if (topShelfLoading && !topShelfUsers.length) {
      list.innerHTML = '<div style="padding:24px;text-align:center;color:rgba(210,224,246,0.75);font-size:17px;">Loading Jellyfin users\u2026</div>';
      return;
    }
    var rows = getTopShelfUserRows();
    topShelfUsersIdx = Math.max(0, Math.min(topShelfUsersIdx, rows.length - 1));
    var html = '';
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      var active = (String(prefs.jellyfinUser || '').toLowerCase() === r.userId.toLowerCase()) ||
        (r.userId && String(prefs.jellyfinUser || '').toLowerCase() === r.name.toLowerCase());
      var cls = 'scenic-row' + (active ? ' ts-user-selected' : '') + (i === topShelfUsersIdx ? ' focus' : '');
      var avatarHtml = '';
      if (r.userId && r.tag) {
        var avUrl = prefs.jellyfinUrl + '/Users/' + encodeURIComponent(r.userId) + '/Images/Primary?maxWidth=64&tag=' + encodeURIComponent(r.tag);
        avatarHtml = '<img class="ts-user-avatar" src="' + avUrl + '" alt="">';
      } else {
        var initCh = r.name ? r.name.charAt(0).toUpperCase() : '?';
        avatarHtml = '<span class="ts-user-avatar-fallback">' + initCh + '</span>';
      }
      html += '<button type="button" class="' + cls + '" data-tsurow="' + i + '">' +
        '<span class="ts-user-row">' + avatarHtml +
        '<span class="ts-user-meta"><span class="ts-user-name">' + esc(r.name) + '</span>' +
        (r.userId ? '<span class="ts-user-id">' + esc(r.userId) + '</span>' : '') +
        '</span></span>' +
        '<span class="setting-pill">' + (active ? 'Selected' : 'Select') + '</span></button>';
    }
    list.innerHTML = html;
    updateTopShelfUsersFocusOnly();
  }

  function openTopShelfUsersModal() {
    topShelfUsersModalOpen = true;
    topShelfUsersIdx = 0;
    if (isJellyfinConfigured() && !topShelfLoading) {
      topShelfLoading = true;
      jfRawGet('/Users', function (users) {
        topShelfLoading = false;
        if (Array.isArray(users)) topShelfUsers = users;
        if (topShelfUsersModalOpen) renderTopShelfUsersModal();
      });
    }
    renderTopShelfUsersModal();
    var m = $('topShelfUsersModal');
    if (m) m.className = 'open';
  }

  function closeTopShelfUsersModal() {
    if (!topShelfUsersModalOpen) return;
    topShelfUsersModalOpen = false;
    var m = $('topShelfUsersModal');
    if (m) m.className = '';
    if (topShelfModalOpen) renderTopShelfModal();
  }

  function topShelfUsersModalKey(k) {
    var rows = getTopShelfUserRows();
    if (k === 38) {
      topShelfUsersIdx = Math.max(0, topShelfUsersIdx - 1);
      updateTopShelfUsersFocusOnly();
    } else if (k === 40) {
      topShelfUsersIdx = Math.min(rows.length - 1, topShelfUsersIdx + 1);
      updateTopShelfUsersFocusOnly();
    }
  }

  function topShelfUsersModalActivate() {
    var rows = getTopShelfUserRows();
    var r = rows[topShelfUsersIdx];
    if (!r) return;
    prefs.jellyfinUser = r.userId;
    savePrefs();
    resetJellyfinState();
    toast(r.userId ? ('Next Up user: ' + r.name) : 'Next Up disabled (Random Only)');
    closeTopShelfUsersModal();
  }

  function getStatusBarItems() {
    var clockLbl = prefs.clockMode === 'off' ? 'Off' : (prefs.clockMode === '12h' ? '12-Hour' : '24-Hour');
    return [
      { id: 'clock',   title: 'Clock Format', desc: '24-Hour, 12-Hour, or hidden from right bar', pill: '\u25C2 ' + clockLbl + ' \u25B8' },
      { id: 'date',    title: 'Show Date', desc: 'Display weekday, day & month beside the clock', toggle: !!prefs.showDate },
      { id: 'weather', title: 'Show Weather', desc: 'Animated weather icon, temperature & city', toggle: !!prefs.showWeather },
      { id: 'tips',    title: 'Show Button Tips', desc: 'Helper hints below titles and at screen bottom', toggle: !!prefs.showTips }
    ];
  }

  function renderStatusBarModal() {
    var box = $('statusBarList');
    if (!box) return;
    box.innerHTML = '';
    var items = getStatusBarItems();
    statusBarIdx = Math.max(0, Math.min(statusBarIdx, items.length - 1));
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'adv-row' + (i === statusBarIdx ? ' focus' : '');
      btn.setAttribute('data-sbar', String(i));
      var rightHtml = (typeof it.toggle === 'boolean')
        ? '<span class="switch' + (it.toggle ? ' on' : '') + '"></span>'
        : '<span class="setting-pill">' + esc(it.pill) + '</span>';
      btn.innerHTML = '<span>' + esc(it.title) + '<small>' + esc(it.desc) + '</small></span>' + rightHtml;
      box.appendChild(btn);
    }
    var clockLbl = prefs.clockMode === 'off' ? 'No Clock' : (prefs.clockMode === '12h' ? '12h' : '24h');
    text($('statusBarBadge'), clockLbl + (prefs.showWeather ? ' \u00B7 Weather' : ''));
  }

  function openStatusBarModal() {
    statusBarIdx = 0;
    statusBarModalOpen = true;
    renderStatusBarModal();
    var m = $('statusBarModal');
    if (m) m.className = 'open';
  }

  function closeStatusBarModal() {
    if (!statusBarModalOpen) return;
    statusBarModalOpen = false;
    var m = $('statusBarModal');
    if (m) m.className = '';
    var sb = $('statusBarList');
    if (sb) sb.innerHTML = '';
    if (panelMode) {
      buildControlsList();
      renderPanel();
    }
    blurActive();
  }

  function updateStatusBarModalFocus() {
    var box = $('statusBarList');
    if (!box) return;
    var kids = box.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].classList.toggle('focus', i === statusBarIdx);
    }
  }

  function statusBarModalKey(k) {
    var max = getStatusBarItems().length - 1;
    if (k === 38) statusBarIdx = Math.max(0, statusBarIdx - 1);
    else if (k === 40) statusBarIdx = Math.min(max, statusBarIdx + 1);
    else if (k === 37 || k === 39) {
      statusBarModalActivate(k === 37 ? -1 : 1);
      return;
    }
    updateStatusBarModalFocus();
  }

  function statusBarModalActivate(dir) {
    var items = getStatusBarItems();
    var it = items[statusBarIdx];
    if (!it) return;
    if (it.id === 'clock') {
      var order = ['24h', '12h', 'off'];
      var cur = Math.max(0, order.indexOf(prefs.clockMode || '24h'));
      var step = dir === -1 ? -1 : 1;
      var nextClock = order[(cur + step + order.length) % order.length];
      prefs.clockMode = nextClock;
      prefs.clock24 = (nextClock === '24h');
      savePrefs();
      updateClock();
      syncFrostPositions();
      renderStatusBarModal();
      toast('Clock: ' + (nextClock === 'off' ? 'Hidden' : (nextClock === '12h' ? '12-Hour' : '24-Hour')));
    } else if (it.id === 'date') {
      prefs.showDate = !prefs.showDate;
      savePrefs();
      updateClock();
      syncFrostPositions();
      renderStatusBarModal();
      toast('Status Bar Date: ' + (prefs.showDate ? 'Shown' : 'Hidden'));
    } else if (it.id === 'weather') {
      prefs.showWeather = !prefs.showWeather;
      savePrefs();
      updateWeather();
      renderStatusBarModal();
      toast('Status Bar Weather: ' + (prefs.showWeather ? 'Shown' : 'Hidden'));
    } else if (it.id === 'tips') {
      prefs.showTips = !prefs.showTips;
      savePrefs();
      applyThemeAndWall(true);
      renderStatusBarModal();
      toast('Button Tips: ' + (prefs.showTips ? 'Shown' : 'Hidden'));
    }
  }

  // ---- Advanced Settings 2-Column Bento Modal (#advModal) ----
  var factoryResetArmed = false;
  var factoryResetTimer = null;

  var svgModalOpen = false;
  var svgModalIdx = 0;
  var svgFocusSide = 0; // 0 = grid, 1 = action buttons
  var svgActIdx = 0;    // 0 = Next Symbol, 1 = Next Style & Color, 2 = Apply Icon, 3 = Reset Default
  var svgSymIdx = 0;
  var svgDraftSeed = 0;
  var svgDraftObj = null;

  var SVG_SYMBOLS = [
    { id: 'play', name: 'Play', path: '<path d="M24 18 L48 32 L24 46 Z" fill="currentColor"/>' },
    { id: 'tv', name: 'TV', path: '<rect x="13" y="17" width="38" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="3.6"/><path d="M23 49 H41 M32 43 V49" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>' },
    { id: 'film', name: 'Cinema', path: '<rect x="13" y="16" width="38" height="32" rx="5" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M13 24 H51 M13 40 H51 M22 16 V24 M32 16 V24 M42 16 V24 M22 40 V48 M32 40 V48 M42 40 V48" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' },
    { id: 'music', name: 'Music', path: '<path d="M26 43 V20 L46 16 V39" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21" cy="44" r="5" fill="currentColor"/><circle cx="41" cy="40" r="5" fill="currentColor"/>' },
    { id: 'gamepad', name: 'Gaming', path: '<path d="M19 25 H45 C50 25 53 31 51 39 C50 44 45 46 42 42 L38 38 H26 L22 42 C19 46 14 44 13 39 C11 31 14 25 19 25 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><path d="M22 30 V36 M19 33 H25" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="41" cy="31" r="2" fill="currentColor"/><circle cx="45" cy="35" r="2" fill="currentColor"/>' },
    { id: 'globe', name: 'Web', path: '<circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="3.4"/><ellipse cx="32" cy="32" rx="8" ry="18" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M15 26 H49 M15 38 H49" stroke="currentColor" stroke-width="2.8"/>' },
    { id: 'cloud', name: 'Cloud', path: '<path d="M21 44 H44 C49 44 52 40 52 35 C52 30 48 27 44 27 C42 20 35 17 29 19 C24 21 21 25 21 30 C16 30 13 34 13 38 C13 42 16 44 21 44 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/>' },
    { id: 'server', name: 'Media Server', path: '<rect x="15" y="15" width="34" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="3.4"/><rect x="15" y="35" width="34" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="3.4"/><circle cx="22" cy="22" r="2.2" fill="currentColor"/><circle cx="22" cy="42" r="2.2" fill="currentColor"/><path d="M32 22 H42 M32 42 H42" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' },
    { id: 'cast', name: 'Cast', path: '<path d="M14 24 V19 C14 17 16 15 18 15 H46 C48 15 50 17 50 19 V45 C50 47 48 49 46 49 H37" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M14 41 A8 8 0 0 1 22 49 M14 33 A16 16 0 0 1 30 49" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><circle cx="15" cy="48" r="2.6" fill="currentColor"/>' },
    { id: 'home', name: 'Smart Home', path: '<path d="M14 31 L32 16 L50 31 V48 H37 V37 H27 V48 H14 Z" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>' },
    { id: 'sliders', name: 'Controls', path: '<path d="M16 22 H48 M16 32 H48 M16 42 H48" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><circle cx="24" cy="22" r="4" fill="currentColor"/><circle cx="40" cy="32" r="4" fill="currentColor"/><circle cx="28" cy="42" r="4" fill="currentColor"/>' },
    { id: 'bolt', name: 'Utility', path: '<path d="M35 12 L19 35 H31 L28 52 L45 29 H33 Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>' },
    { id: 'star', name: 'Featured', path: '<polygon points="32,13 37.8,25 51,26.8 41.3,36 43.7,49 32,42.8 20.3,49 22.7,36 13,26.8 26.2,25" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/>' },
    { id: 'sparkles', name: 'Sparkles', path: '<path d="M32 12 L35.5 24.5 L48 28 L35.5 31.5 L32 44 L28.5 31.5 L16 28 L28.5 24.5 Z" fill="currentColor"/><path d="M47 38 L48.8 43.2 L54 45 L48.8 46.8 L47 52 L45.2 46.8 L40 45 L45.2 43.2 Z" fill="currentColor"/>' },
    { id: 'camera', name: 'Photos', path: '<path d="M14 23 H21 L25 17 H39 L43 23 H50 V47 H14 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><circle cx="32" cy="35" r="7" fill="none" stroke="currentColor" stroke-width="3.4"/>' },
    { id: 'radio', name: 'Broadcast', path: '<circle cx="32" cy="32" r="4.5" fill="currentColor"/><path d="M23 23 A13 13 0 0 0 23 41 M41 23 A13 13 0 0 1 41 41 M17 17 A21 21 0 0 0 17 47 M47 17 A21 21 0 0 1 47 47" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>' },
    { id: 'trophy', name: 'Sports', path: '<path d="M21 16 H43 V27 C43 34 38 39 32 39 C26 39 21 34 21 27 Z" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M21 20 H15 C15 27 18 30 21 30 M43 20 H49 C49 27 46 30 43 30 M32 39 V48 M23 48 H41" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>' },
    { id: 'compass', name: 'Explore', path: '<circle cx="32" cy="32" r="18" fill="none" stroke="currentColor" stroke-width="3.4"/><polygon points="38,24 34,35 24,39 28,28" fill="currentColor"/>' },
    { id: 'shield', name: 'Security', path: '<path d="M32 13 L48 19 V31 C48 41 41 48 32 51 C23 48 16 41 16 31 V19 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><path d="M25 32 L30 37 L40 26" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'terminal', name: 'Developer', path: '<rect x="13" y="16" width="38" height="32" rx="6" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M21 27 L28 32 L21 37 M32 37 H42" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' },
    { id: 'book', name: 'Reader', path: '<path d="M14 18 C22 18 28 20 32 23 C36 20 42 18 50 18 V46 C42 46 36 48 32 50 C28 48 22 46 14 46 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><path d="M32 23 V50" stroke="currentColor" stroke-width="3"/>' },
    { id: 'heart', name: 'Favorites', path: '<path d="M32 49 C20 40 14 33 14 25 C14 19 19 15 24 15 C28 15 31 17 32 20 C33 17 36 15 40 15 C45 15 50 19 50 25 C50 33 44 40 32 49 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/>' },
    { id: 'folder', name: 'Files', path: '<path d="M13 21 C13 18 15 16 18 16 H27 L31 21 H46 C49 21 51 23 51 26 V44 C51 47 49 49 46 49 H18 C15 49 13 47 13 44 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/>' },
    { id: 'rocket', name: 'Speed', path: '<path d="M38 14 C45 14 49 18 49 25 C49 33 41 41 33 43 L21 31 C23 23 31 14 38 14 Z" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round"/><circle cx="38" cy="26" r="3" fill="currentColor"/><path d="M19 37 L14 50 L27 45" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>' }
  ];

  var SVG_PALETTES = [
    ['#3b82f6', '#1e3a8a', '#93c5fd'],
    ['#8b5cf6', '#3b0764', '#c4b5fd'],
    ['#ec4899', '#831843', '#f9a8d4'],
    ['#10b981', '#064e3b', '#6ee7b7'],
    ['#f59e0b', '#78350f', '#fcd34d'],
    ['#06b6d4', '#164e63', '#67e8f9'],
    ['#ef4444', '#7f1d1d', '#fca5a5'],
    ['#6366f1', '#312e81', '#a5b4fc'],
    ['#14b8a6', '#134e4a', '#5eead4'],
    ['#f97316', '#7c2d12', '#fdba74'],
    ['#0ea5e9', '#0c4a6e', '#7dd3fc'],
    ['#a855f7', '#4c1d95', '#d8b4fe']
  ];

  var SVG_STYLE_NAMES = ['Glass Emblem', 'Duotone Depth', 'Neon Ring', 'Aurora Waves'];

  function matchDefaultSymbolIdx(item) {
    var txt = ((item.title || '') + ' ' + (item.id || '')).toLowerCase();
    var rules = [
      { re: /(brew|dev|ssh|term|code|root|shell)/, id: 'terminal' },
      { re: /(dlna|nas|server|kodi|plex|emby|jelly|moonfin|litefin)/, id: 'server' },
      { re: /(cast|airplay|share|mirror|screen)/, id: 'cast' },
      { re: /(game|xbox|playstation|nintendo|steam|twitch|geforce|arcade)/, id: 'gamepad' },
      { re: /(music|spotify|tidal|deezer|sound|audio|apple music)/, id: 'music' },
      { re: /(radio|fm|podcast|tunein)/, id: 'radio' },
      { re: /(photo|gallery|camera|art|frame)/, id: 'camera' },
      { re: /(home|dash|ha|iot|light|smart)/, id: 'home' },
      { re: /(hdmi|input|port|av|component)/, id: 'sliders' },
      { re: /(tv|channel|live|svt|bbc|iptv|viaplay|tv4|tele2)/, id: 'tv' },
      { re: /(film|movie|cine|vod|netflix|disney|hbo|max|prime|youtube|play|stream)/, id: 'film' },
      { re: /(web|browser|net|chrome|safari)/, id: 'globe' },
      { re: /(sport|fifa|uefa|f1|cup)/, id: 'trophy' },
      { re: /(news|book|read|mag)/, id: 'book' },
      { re: /(file|usb|disk|drive|folder)/, id: 'folder' },
      { re: /(vpn|sec|shield|guard)/, id: 'shield' },
      { re: /(cloud|weather|sky)/, id: 'cloud' }
    ];
    for (var r = 0; r < rules.length; r++) {
      if (rules[r].re.test(txt)) {
        for (var s = 0; s < SVG_SYMBOLS.length; s++) {
          if (SVG_SYMBOLS[s].id === rules[r].id) return s;
        }
      }
    }
    var hash = 0;
    var key = String(item.id || item.title || 'app');
    for (var h = 0; h < key.length; h++) hash = ((hash << 5) - hash) + key.charCodeAt(h);
    return Math.abs(hash) % SVG_SYMBOLS.length;
  }

  function buildProceduralSvg(item, symIdx, styleSeed) {
    var sIdx = ((symIdx >= 0 ? symIdx : matchDefaultSymbolIdx(item)) % SVG_SYMBOLS.length + SVG_SYMBOLS.length) % SVG_SYMBOLS.length;
    var sym = SVG_SYMBOLS[sIdx];
    var hash = styleSeed * 37;
    var idStr = String(item.id || item.title || 'app');
    for (var h = 0; h < idStr.length; h++) hash = ((hash << 5) - hash) + idStr.charCodeAt(h);
    var absH = Math.abs(hash);
    var pal = SVG_PALETTES[(absH + styleSeed) % SVG_PALETTES.length];
    var stIdx = styleSeed % SVG_STYLE_NAMES.length;
    var bgLayer = '';
    var fgLayer = '';
    if (stIdx === 0) {
      // Glass Emblem
      bgLayer = '<rect x="10" y="10" width="44" height="44" rx="14" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.34)" stroke-width="1.6"/>' +
        '<path d="M12 24 C22 14, 42 14, 52 24 L52 18 C52 13 48 10 43 10 L21 10 C16 10 12 13 12 18 Z" fill="rgba(255,255,255,0.14)"/>';
      fgLayer = '<g color="#ffffff">' + sym.path + '</g>';
    } else if (stIdx === 1) {
      // Duotone Depth
      bgLayer = '<circle cx="32" cy="32" r="24" fill="rgba(255,255,255,0.07)"/>';
      fgLayer = '<g transform="translate(3,3)" opacity="0.45" color="' + pal[2] + '">' + sym.path + '</g>' +
        '<g color="#ffffff">' + sym.path + '</g>';
    } else if (stIdx === 2) {
      // Neon Ring
      bgLayer = '<circle cx="32" cy="32" r="23" fill="rgba(8,12,24,0.42)" stroke="' + pal[2] + '" stroke-width="2.6"/>' +
        '<circle cx="32" cy="32" r="19" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>';
      fgLayer = '<g transform="translate(6.4,6.4) scale(0.8)" color="#ffffff">' + sym.path + '</g>';
    } else {
      // Aurora Waves
      bgLayer = '<path d="M0 44 Q20 28 38 38 T64 26 L64 64 L0 64 Z" fill="rgba(255,255,255,0.10)"/>' +
        '<path d="M0 24 Q24 12 44 22 T64 14 L64 0 L0 0 Z" fill="' + pal[2] + '" opacity="0.16"/>';
      fgLayer = '<g color="#ffffff">' + sym.path + '</g>';
    }
    var svg = '<svg viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg">' +
      bgLayer + fgLayer +
    '</svg>';
    return {
      svg: svg,
      bg: 'linear-gradient(145deg,' + pal[0] + ',' + pal[1] + ')',
      symName: sym.name,
      styleName: SVG_STYLE_NAMES[stIdx]
    };
  }

  function getSvgModalItems() {
    return allApps.concat(allInputs);
  }

  function renderSvgModal() {
    var grid = $('svgGrid');
    if (!grid) return;
    var items = getSvgModalItems();
    svgModalIdx = Math.max(0, Math.min(svgModalIdx, Math.max(0, items.length - 1)));
    var prevScroll = grid.scrollTop;
    grid.innerHTML = '';
    var savedMap = (prefs.generatedAppSvgs && typeof prefs.generatedAppSvgs === 'object') ? prefs.generatedAppSvgs : {};
    text($('svgBadge'), Object.keys(savedMap).length + ' Custom');
    var frag = document.createDocumentFragment();
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var hasCust = !!savedMap[it.id];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'merge-item' + (hasCust ? ' has-custom' : '') + (svgFocusSide === 0 && i === svgModalIdx ? ' focus' : '');
      btn.setAttribute('data-svgidx', String(i));
      btn.appendChild(makeMiniAppIconEl(it));
      var lbl = document.createElement('span');
      lbl.className = 'merge-lbl';
      lbl.textContent = it.title || it.id;
      btn.appendChild(lbl);
      frag.appendChild(btn);
    }
    grid.appendChild(frag);
    grid.scrollTop = prevScroll;
    var curEl = grid.children[svgModalIdx];
    if (curEl) {
      var top = curEl.offsetTop;
      var bottom = top + curEl.offsetHeight;
      if (top < grid.scrollTop + 6) grid.scrollTop = Math.max(0, top - 6);
      else if (bottom > grid.scrollTop + grid.clientHeight - 6) grid.scrollTop = Math.max(0, bottom - grid.clientHeight + 6);
    }
    var sel = items[svgModalIdx];
    var pBox = $('svgPreviewBox');
    if (pBox && sel) {
      pBox.innerHTML = '';
      pBox.style.background = '';
      if (svgDraftObj) {
        pBox.style.background = svgDraftObj.bg;
        var dWrap = document.createElement('div');
        dWrap.className = 'brand-svg-wrap logo-sm';
        dWrap.innerHTML = svgDraftObj.svg;
        pBox.appendChild(dWrap);
      } else {
        pBox.appendChild(GlassLogos.renderArtwork(sel, { large: false, forceNative: false, artEl: pBox }));
      }
    }
    text($('svgEditorTitle'), sel ? (sel.title || sel.id) : 'Select an item');
    if (svgDraftObj) {
      text($('svgEditorMeta'), svgDraftObj.symName + ' \u00B7 ' + svgDraftObj.styleName);
    } else if (sel && savedMap[sel.id]) {
      text($('svgEditorMeta'), 'Custom SVG applied');
    } else {
      var autoSym = sel ? SVG_SYMBOLS[matchDefaultSymbolIdx(sel)] : null;
      text($('svgEditorMeta'), autoSym ? ('Auto-match: ' + autoSym.name) : 'Default icon');
    }
    var actIds = ['svgSymBtn', 'svgGenBtn', 'svgApplyBtn', 'svgResetBtn'];
    for (var a = 0; a < actIds.length; a++) {
      var ab = $(actIds[a]);
      if (ab) ab.classList.toggle('focus', svgFocusSide === 1 && svgActIdx === a);
    }
  }

  function openSvgModal() {
    svgModalIdx = 0;
    svgFocusSide = 0;
    svgActIdx = 0;
    var items = getSvgModalItems();
    svgSymIdx = items[0] ? matchDefaultSymbolIdx(items[0]) : 0;
    svgDraftSeed = 0;
    svgDraftObj = null;
    svgModalOpen = true;
    renderSvgModal();
    var m = $('svgModal');
    if (m) m.className = 'open';
  }

  function closeSvgModal() {
    if (!svgModalOpen) return;
    svgModalOpen = false;
    svgDraftObj = null;
    var m = $('svgModal');
    if (m) m.className = '';
    var sg = $('svgGrid');
    if (sg) sg.innerHTML = '';
    var pb = $('svgPreviewBox');
    if (pb) pb.innerHTML = '';
    if (advModalOpen) renderAdvModal();
    blurActive();
  }

  function updateSvgModalFocus(updatePreview) {
    var grid = $('svgGrid');
    var items = getSvgModalItems();
    var savedMap = (prefs.generatedAppSvgs && typeof prefs.generatedAppSvgs === 'object') ? prefs.generatedAppSvgs : {};
    if (grid) {
      var kids = grid.children;
      for (var i = 0; i < kids.length; i++) {
        kids[i].classList.toggle('focus', svgFocusSide === 0 && i === svgModalIdx);
      }
      var curEl = kids[svgModalIdx];
      if (curEl) {
        scrollElIntoView(grid, curEl, 24);
      }
    }
    if (updatePreview) {
      var sel = items[svgModalIdx];
      var pBox = $('svgPreviewBox');
      if (pBox && sel) {
        pBox.innerHTML = '';
        pBox.style.background = '';
        if (svgDraftObj) {
          pBox.style.background = svgDraftObj.bg;
          var dWrap = document.createElement('div');
          dWrap.className = 'brand-svg-wrap logo-sm';
          dWrap.innerHTML = svgDraftObj.svg;
          pBox.appendChild(dWrap);
        } else {
          pBox.appendChild(GlassLogos.renderArtwork(sel, { large: false, forceNative: false, artEl: pBox }));
        }
      }
      text($('svgEditorTitle'), sel ? (sel.title || sel.id) : 'Select an item');
      if (svgDraftObj) {
        text($('svgEditorMeta'), svgDraftObj.symName + ' \u00B7 ' + svgDraftObj.styleName);
      } else if (sel && savedMap[sel.id]) {
        text($('svgEditorMeta'), 'Custom SVG applied');
      } else {
        var autoSym = sel ? SVG_SYMBOLS[matchDefaultSymbolIdx(sel)] : null;
        text($('svgEditorMeta'), autoSym ? ('Auto-match: ' + autoSym.name) : 'Default icon');
      }
    }
    var actIds = ['svgSymBtn', 'svgGenBtn', 'svgApplyBtn', 'svgResetBtn'];
    for (var a = 0; a < actIds.length; a++) {
      var ab = $(actIds[a]);
      if (ab) ab.classList.toggle('focus', svgFocusSide === 1 && svgActIdx === a);
    }
  }

  function svgModalKey(k) {
    var items = getSvgModalItems();
    var max = Math.max(0, items.length - 1);
    var itemChanged = false;
    if (svgFocusSide === 0) {
      var prev = svgModalIdx;
      if (k === 37) svgModalIdx = Math.max(0, svgModalIdx - 1);
      else if (k === 39) {
        if ((svgModalIdx % 3) === 2 || svgModalIdx === max) {
          svgFocusSide = 1;
          svgActIdx = 0;
        } else {
          svgModalIdx = Math.min(max, svgModalIdx + 1);
        }
      } else if (k === 38) svgModalIdx = Math.max(0, svgModalIdx - 3);
      else if (k === 40) svgModalIdx = Math.min(max, svgModalIdx + 3);
      if (svgModalIdx !== prev) {
        itemChanged = true;
        svgDraftObj = null;
        svgDraftSeed = 0;
        svgSymIdx = items[svgModalIdx] ? matchDefaultSymbolIdx(items[svgModalIdx]) : 0;
      }
    } else {
      if (k === 37) svgFocusSide = 0;
      else if (k === 38) svgActIdx = Math.max(0, svgActIdx - 1);
      else if (k === 40) svgActIdx = Math.min(3, svgActIdx + 1);
    }
    updateSvgModalFocus(itemChanged);
  }

  function svgModalActivate() {
    var items = getSvgModalItems();
    var sel = items[svgModalIdx];
    if (!sel) return;
    if (svgFocusSide === 0) {
      svgFocusSide = 1;
      svgActIdx = 0;
      renderSvgModal();
      return;
    }
    if (svgActIdx === 0) {
      svgSymIdx = (svgSymIdx + 1) % SVG_SYMBOLS.length;
      svgDraftObj = buildProceduralSvg(sel, svgSymIdx, svgDraftSeed);
      renderSvgModal();
    } else if (svgActIdx === 1) {
      svgDraftSeed++;
      svgDraftObj = buildProceduralSvg(sel, svgSymIdx, svgDraftSeed);
      renderSvgModal();
    } else if (svgActIdx === 2) {
      var toSave = svgDraftObj || buildProceduralSvg(sel, svgSymIdx, svgDraftSeed);
      if (!prefs.generatedAppSvgs || typeof prefs.generatedAppSvgs !== 'object') prefs.generatedAppSvgs = {};
      prefs.generatedAppSvgs[sel.id] = { svg: toSave.svg, bg: toSave.bg };
      sel.customSvg = toSave.svg;
      sel.customBg = toSave.bg;
      svgDraftObj = null;
      savePrefs();
      makeView(false);
      renderSvgModal();
      toast('Applied SVG icon to ' + (sel.title || sel.id));
    } else if (svgActIdx === 3) {
      if (prefs.generatedAppSvgs && prefs.generatedAppSvgs[sel.id]) {
        delete prefs.generatedAppSvgs[sel.id];
      }
      sel.customSvg = '';
      sel.customBg = '';
      svgDraftObj = null;
      savePrefs();
      makeView(false);
      renderSvgModal();
      toast('Reset icon for ' + (sel.title || sel.id));
    }
  }

  // Rows scroll in exact whole-row steps (pitch P). A dynamic bottom padding makes the
  // maximum scroll a multiple of P too, so the last step is never a half-row jump.
  var advScrollAnim = null;
  function advPitch(box) {
    var c = box.querySelectorAll('.setting');
    return c.length > 1 ? (c[1].offsetTop - c[0].offsetTop) : 0;
  }

  function advFixPad(box) {
    var P = advPitch(box);
    if (!P || !box.lastElementChild) return;
    box.style.setProperty('padding-bottom', '4px', 'important');
    var last = box.lastElementChild;
    var content = last.offsetTop + last.offsetHeight + 4;
    var ch = box.clientHeight;
    var k = Math.max(0, Math.ceil((content - ch) / P));
    box.style.setProperty('padding-bottom', (4 + k * P + ch - content) + 'px', 'important');
    var upH = $('advScrollUpHint'), dnH = $('advScrollDownHint');
    if (upH) upH.style.top = (box.offsetTop + 2) + 'px';
    if (dnH) dnH.style.top = (box.offsetTop + ch - 22) + 'px';
  }

  function smoothScrollTo(box, target) {
    if (!box) return;
    var maxS = Math.max(0, box.scrollHeight - box.clientHeight);
    target = Math.max(0, Math.min(maxS, target));
    if (box._scrollRaf) { cancelAnimationFrame(box._scrollRaf); box._scrollRaf = null; }
    var from = box.scrollTop;
    if (Math.abs(target - from) < 1 || prefs.animSpeed === 'instant') {
      box.scrollTop = target;
      return;
    }
    var t0 = Date.now();
    var dur = prefs.animSpeed === 'fast' ? 90 : 130;
    function step() {
      var t = Math.min(1, (Date.now() - t0) / dur);
      var e = 1 - Math.pow(1 - t, 3);
      box.scrollTop = from + (target - from) * e;
      if (t >= 1) {
        box._scrollRaf = null;
        box.scrollTop = target;
      } else {
        box._scrollRaf = requestAnimationFrame(step);
      }
    }
    box._scrollRaf = requestAnimationFrame(step);
  }

  function scrollElIntoView(box, el, pad) {
    if (!box || !el) return;
    var p = typeof pad === 'number' ? pad : 24;
    var top = el.offsetTop;
    var bottom = top + el.offsetHeight;
    var cur = box.scrollTop;
    if (top < cur + p) {
      smoothScrollTo(box, Math.max(0, top - p));
    } else if (bottom > cur + box.clientHeight - p) {
      smoothScrollTo(box, Math.max(0, bottom - box.clientHeight + p));
    }
  }

  function advAnimateTo(box, target) {
    if (advScrollAnim) { cancelAnimationFrame(advScrollAnim); advScrollAnim = null; }
    if (box.scrollTop !== target) box.scrollTop = target;
  }

  function advEnsureVisible(box, el) {
    var P = advPitch(box);
    var top = el.offsetTop;
    var bottom = top + el.offsetHeight;
    var ch = box.clientHeight;
    var cur = box.scrollTop;
    var target = cur;
    if (advModalIdx === 0) target = 0;
    else if (top < cur + 4) target = P ? Math.floor((top - 4) / P) * P : top - 8;
    else if (bottom > cur + ch - 6) {
      target = P ? Math.ceil((bottom - ch + 6) / P) * P : bottom - ch + 8;
    }
    var maxS = box.scrollHeight - ch;
    target = Math.max(0, Math.min(target, maxS));
    box._advTarget = target;
    advAnimateTo(box, target);
    return target;
  }

  function updateAdvScrollHints(box, pos) {
    if (!box) return;
    var viewTop = (typeof pos === 'number') ? pos : box.scrollTop;
    var viewBottom = viewTop + box.clientHeight;
    var hasMore = (box.scrollHeight - viewBottom) > 6;
    var up = $('advScrollUpHint');
    var dn = $('advScrollDownHint');
    if (up) up.classList.toggle('visible', viewTop > 6);
    if (dn) dn.classList.toggle('visible', hasMore);
  }

  function dockGlassLabel(lvl) {
    if (lvl === 'off') return 'Off';
    if (lvl === 'lite') return 'Lite';
    if (lvl === 'high') return 'High';
    return 'Ultra';
  }

  function getAdvItems() {
    var animLbl = prefs.animSpeed === 'instant' ? 'Instant' : (prefs.animSpeed === 'fast' ? 'Fast' : 'Normal');
    var tabLbl = prefs.startupTab === 1 ? 'Apps' : (prefs.startupTab === 2 ? 'Inputs' : 'Home');
    var genCount = (prefs.generatedAppSvgs && typeof prefs.generatedAppSvgs === 'object') ? Object.keys(prefs.generatedAppSvgs).length : 0;
    var dockLvl = prefs.dockGlassLevel || (prefs.dockGlassFx === false ? 'off' : 'high');
    return [
      { cat: 'Performance', id: 'dockGlassLevel', icon: 'tiles', title: 'Dock Chromatic Glass', desc: 'Ultra: RGB + lens · High: RGB · Lite: frost · Off: flat', pill: dockGlassLabel(dockLvl) },
      { cat: 'Performance', id: 'animSpeed',   icon: 'shift', title: 'Animation Speed', desc: 'UI transition speed', pill: animLbl },
      { cat: 'Interface & UI', id: 'sounds',      icon: 'sounds', title: 'UI Sounds', desc: 'Navigation click sounds', toggle: !!prefs.sounds },
      { cat: 'Interface & UI', id: 'nativeKb',    icon: 'tiles', title: 'Native LG Keyboard', desc: 'Use TV system keyboard', toggle: !!prefs.nativeKeyboard },
      { cat: 'Interface & UI', id: 'hideAppNames', icon: 'tiles', title: 'Hide App Names', desc: 'Hide app labels (keeps inputs)', toggle: !!prefs.hideAppNames },
      { cat: 'Interface & UI', id: 'startupTab',  icon: 'home', title: 'Startup Tab', desc: 'Default tab on wake', pill: tabLbl },
      { cat: 'Interface & UI', id: 'livePreview', icon: 'hdmi', title: 'Live Input Preview', desc: 'Preview HDMI & Live TV when focused', toggle: prefs.livePreview !== false },
      { cat: 'Interface & UI', id: 'hideInputs',  icon: 'hdmi', title: 'Hide Unplugged Inputs', desc: 'Hide inactive HDMI ports', toggle: prefs.hideUnusedInputs !== false },
      { cat: 'Interface & UI', id: 'manageSvgs',  icon: 'tiles', title: 'Manage SVG Icons', desc: 'Custom vector tile icons', pill: genCount ? (genCount + ' Custom') : 'Manage \u203A' },
      { cat: 'System & Maintenance', id: 'refreshCat',  icon: 'wall', title: 'Refresh TV Catalogue', desc: 'Rescan apps, inputs & lights', pill: 'Refresh' },
      { cat: 'System & Maintenance', id: 'debugMode',   icon: 'adv', title: 'Debug Mode', desc: 'Minimal (FPS/Focus) or Expanded (RAM/Timers/State)', pill: '\u2039 ' + (prefs.debugMode === 'expanded' ? 'Expanded' : (prefs.debugMode ? 'Minimal' : 'Off')) + ' \u203A', warn: true },
      { cat: 'System & Maintenance', id: 'resetPos',    icon: 'adv', title: 'Reset Tile Positions', desc: 'Default tile order', pill: 'Reset', danger: true },
      { cat: 'System & Maintenance', id: 'resetCcPos',  icon: 'adv', title: 'Reset CC Positions', desc: 'Default Control Center order', pill: 'Reset', danger: true },
      { cat: 'System & Maintenance', id: 'resetColors', icon: 'adv', title: 'Reset Tile Colors', desc: 'Clear custom tile colors', pill: 'Reset', danger: true },
      { cat: 'System & Maintenance', id: 'factoryReset', icon: 'adv', title: factoryResetArmed ? 'Confirm Factory Reset?' : 'Factory Reset', desc: factoryResetArmed ? 'OK again to confirm' : 'Wipe all launcher settings', pill: factoryResetArmed ? 'Confirm' : 'Wipe', danger: true }
    ];
  }

  function renderAdvModal() {
    var box = $('advList');
    if (!box) return;
    var prevScroll = box.scrollTop;
    box.innerHTML = '';
    var items = getAdvItems();
    advModalIdx = Math.max(0, Math.min(advModalIdx, items.length - 1));
    var advFrag = document.createDocumentFragment();
    var lastCat = '';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.cat && it.cat !== lastCat) {
        lastCat = it.cat;
        var hdr = document.createElement('div');
        hdr.className = 'adv-cat-hdr';
        hdr.textContent = it.cat;
        advFrag.appendChild(hdr);
      }
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'setting' + (it.danger ? ' danger-row' : (it.warn ? ' warn-row' : '')) + (it.id === 'factoryReset' && factoryResetArmed ? ' armed' : '') + (i === advModalIdx ? ' focus' : '');
      btn.setAttribute('data-adv', String(i));
      var rightHtml = (typeof it.toggle === 'boolean')
        ? '<span class="switch' + (it.toggle ? ' on' : '') + '"></span>'
        : '<span class="setting-pill">' + esc(it.pill) + '</span>';
      btn.innerHTML =
        '<span>' + esc(it.title) + '<small>' + esc(it.desc) + '</small></span>' + rightHtml;
      if (it.id === 'factoryReset' && factoryResetArmed) {
        var rSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        rSvg.setAttribute('class', 'adv-reset-svg');
        rSvg.setAttribute('viewBox', '0 0 100 100');
        rSvg.setAttribute('preserveAspectRatio', 'none');
        var rRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rRect.setAttribute('class', 'adv-reset-rect');
        rRect.setAttribute('x', '1.5');
        rRect.setAttribute('y', '1.5');
        rRect.setAttribute('width', '97');
        rRect.setAttribute('height', '97');
        rRect.setAttribute('rx', '18');
        rRect.setAttribute('ry', '18');
        rRect.setAttribute('pathLength', '100');
        rSvg.appendChild(rRect);
        btn.appendChild(rSvg);
      }
      advFrag.appendChild(btn);
    }
    box.appendChild(advFrag);
    advFixPad(box);
    box.scrollTop = prevScroll;
    box._advTarget = prevScroll;
    var curEl = box.querySelector('[data-adv="' + advModalIdx + '"]');
    if (curEl) {
      if (advScrollAnim) { cancelAnimationFrame(advScrollAnim); advScrollAnim = null; }
      var t2 = advEnsureVisible(box, curEl);
      box.scrollTop = t2;
    }
    updateAdvScrollHints(box);
  }

  function openAdvModal() {
    advModalIdx = 0;
    advModalOpen = true;
    var s = $('shade');
    if (s) s.style.display = 'none';
    var m = $('advModal');
    if (m) m.className = 'open';
    renderAdvModal();
  }

  function closeAdvModal() {
    if (!advModalOpen) return;
    advModalOpen = false;
    if (advScrollAnim) { cancelAnimationFrame(advScrollAnim); advScrollAnim = null; }
    var s = $('shade');
    if (s) s.style.display = '';
    var m = $('advModal');
    if (m) m.className = '';
    var al = $('advList');
    if (al) al.innerHTML = '';
    if (panelMode) {
      buildControlsList();
      renderPanel();
    }
    blurActive();
  }

  function advModalKey(k) {
    var items = getAdvItems();
    var curIt = items[advModalIdx];
    if ((k === 37 || k === 39) && curIt) {
      var dir = k === 37 ? -1 : 1;
      if (curIt.id === 'dockGlassLevel' || curIt.id === 'animSpeed' || curIt.id === 'startupTab' || typeof curIt.toggle === 'boolean') {
        advModalActivate(dir);
        return;
      }
    }
    var max = items.length - 1;
    var prev = advModalIdx;
    if (k === 37 || k === 38) advModalIdx = Math.max(0, advModalIdx - 1);
    else if (k === 39 || k === 40) advModalIdx = Math.min(max, advModalIdx + 1);
    if (advModalIdx === prev) return;
    var box = $('advList');
    if (!box) return;
    var oldEl = box.querySelector('[data-adv="' + prev + '"]');
    var newEl = box.querySelector('[data-adv="' + advModalIdx + '"]');
    var tgt = newEl ? advEnsureVisible(box, newEl) : box.scrollTop;
    if (oldEl) oldEl.classList.remove('focus');
    if (newEl) {
      newEl.classList.add('focus');
      updateAdvScrollHints(box, tgt);
      return;
    }
    updateAdvScrollHints(box);
  }

  function advModalActivate(stepDir) {
    var items = getAdvItems();
    var it = items[advModalIdx];
    if (!it) return;
    var dir = stepDir === -1 ? -1 : 1;
    if (it.id === 'hideAppNames') {
      prefs.hideAppNames = !prefs.hideAppNames;
      savePrefs();
      safeApplyThemeClass(effectiveTheme());
      renderAdvModal();
      toast('Hide App Names: ' + (prefs.hideAppNames ? 'On' : 'Off'));
    } else if (it.id === 'dockGlassLevel') {
      var lvls = ['ultra', 'high', 'lite', 'off'];
      var curLvl = prefs.dockGlassLevel || (prefs.dockGlassFx === false ? 'off' : 'high');
      var li = Math.max(0, lvls.indexOf(curLvl));
      prefs.dockGlassLevel = lvls[(li + dir + lvls.length) % lvls.length];
      prefs.dockGlassFx = (prefs.dockGlassLevel !== 'off');
      savePrefs();
      if (tab !== 0) changeTab(0, true);
      safeApplyThemeClass(effectiveTheme());
      setDockGlassCss(lastDockGlassUrl);
      renderAdvModal();
      toast('Dock Chromatic Glass: ' + dockGlassLabel(prefs.dockGlassLevel));
    } else if (it.id === 'manageSvgs') {
      openSvgModal();
    } else if (it.id === 'animSpeed') {
      var order = ['normal', 'fast', 'instant'];
      var cur = Math.max(0, order.indexOf(prefs.animSpeed || 'normal'));
      prefs.animSpeed = order[(cur + dir + order.length) % order.length];
      savePrefs();
      applyThemeAndWall(true, true);
      renderAdvModal();
      toast('Animation Speed: ' + (prefs.animSpeed === 'instant' ? 'Instant' : (prefs.animSpeed === 'fast' ? 'Fast' : 'Normal')));
    } else if (it.id === 'nativeKb') {
      prefs.nativeKeyboard = !prefs.nativeKeyboard;
      savePrefs();
      renderAdvModal();
      toast('Native LG Keyboard: ' + (prefs.nativeKeyboard ? 'On' : 'Off'));
    } else if (it.id === 'sounds') {
      prefs.sounds = !prefs.sounds;
      savePrefs();
      renderAdvModal();
      toast('UI Sounds: ' + (prefs.sounds ? 'On' : 'Off'));
    } else if (it.id === 'showTips') {
      prefs.showTips = !prefs.showTips;
      savePrefs();
      applyThemeAndWall(true);
      renderAdvModal();
      toast('Button Tips: ' + (prefs.showTips ? 'Shown' : 'Hidden'));
    } else if (it.id === 'manageGroups') {
      openMergeModal();
    } else if (it.id === 'hideApps') {
      openHideAppsModal();
    } else if (it.id === 'hideHa') {
      openHideHaModal();
    } else if (it.id === 'startupTab') {
      prefs.startupTab = ((prefs.startupTab || 0) + 1) % 3;
      savePrefs();
      renderAdvModal();
      var tName = prefs.startupTab === 1 ? 'Apps' : (prefs.startupTab === 2 ? 'Inputs' : 'Home');
      toast('Startup Tab: ' + tName);
    } else if (it.id === 'hideInputs') {
      prefs.hideUnusedInputs = !(prefs.hideUnusedInputs !== false);
      savePrefs();
      makeView(false);
      renderAdvModal();
      toast('Hide Unplugged Inputs: ' + (prefs.hideUnusedInputs ? 'On' : 'Off'));
    } else if (it.id === 'livePreview') {
      prefs.livePreview = prefs.livePreview === false;
      savePrefs();
      if (!prefs.livePreview) stopPreview();
      else followPreview();
      renderAdvModal();
      toast('Live Input Preview: ' + (prefs.livePreview ? 'On' : 'Off'));
    } else if (it.id === 'refreshCat') {
      channelsLoaded = false;
      loadCatalogue(null, true);
      fetchHaEntities();
      toast('Refreshing apps, inputs & lights\u2026');
    } else if (it.id === 'debugMode') {
      var dbgOrder = [false, 'minimal', 'expanded'];
      var curDbg = prefs.debugMode === true ? 'minimal' : prefs.debugMode;
      var di = Math.max(0, dbgOrder.indexOf(curDbg));
      prefs.debugMode = dbgOrder[(di + dir + dbgOrder.length) % dbgOrder.length];
      savePrefs();
      syncDebugHud();
      renderAdvModal();
      toast('Debug Mode: ' + (prefs.debugMode === 'expanded' ? 'Expanded' : (prefs.debugMode ? 'Minimal' : 'Off')));
    } else if (it.id === 'resetPos') {
      prefs.appOrder = [];
      prefs.inputOrder = [];
      prefs.haOrder = [];
      savePrefs();
      makeView(false);
      toast('All tile positions reset to default');
    } else if (it.id === 'resetCcPos') {
      prefs.ccOrder = [];
      savePrefs();
      buildControlsList();
      renderPanel();
      toast('Control Center positions reset');
    } else if (it.id === 'resetColors') {
      prefs.inputColors = {};
      prefs.haColors = {};
      savePrefs();
      makeView(false);
      fetchHaEntities();
      toast('All tile colors reset to default');
    } else if (it.id === 'factoryReset') {
      if (!factoryResetArmed) {
        factoryResetArmed = true;
        clearTimeout(factoryResetTimer);
        factoryResetTimer = setTimeout(function () {
          factoryResetArmed = false;
          if (advModalOpen) renderAdvModal();
        }, 3000);
        renderAdvModal();
        toast('Press OK again to confirm Factory Reset');
        return;
      }
      clearTimeout(factoryResetTimer);
      factoryResetArmed = false;
      prefs = {
        theme: 'liquid', wallpaper: 2, wallRotateMin: 0,
        showMetrics: false, metricsMode: 'off', metricsPos: 'left', debugMode: false, nativeKeyboard: false,
        iconStyle: 'branded', clock24: true, clockMode: '24h', showWeather: true,
        showDate: true, sounds: false, showTips: false, hideAppNames: false, dockGlassFx: true, dockGlassLevel: 'high', animSpeed: 'normal',
        startupTab: 0, hideUnusedInputs: false, livePreview: true, pixelShift: true, idleDimMin: 0, scenicModeSec: 300,
        scenicHeaderOpacity: 20, scenicHideHeader: 'none', scenicHideDate: false, scenicHideClock: false, scenicHideWeather: false,
        scenicDockOpacity: 20, scenicAnimSpeed: 'slow', scenicWallRotateMin: 0,
        haMode: 'left', tileOpacity: 100, tileGloss: 55, dockOpacity: 22, tileRadius: 24,
        nightMode: { enabled: false, start: 22, end: 7 },
        appOrder: [], hiddenAppIds: [], homeHiddenAppIds: [], hiddenHaIds: [], inputOrder: [], haOrder: [],
        ccOrder: [], haColors: {}, groupChoice: {}, groupAppearance: {},
        customGroups: [], inputColors: {}, favoriteChannels: []
      };
      recentIds = [];
      Glasshouse.storage.set(RECENTS_KEY, []);
      savePrefs();
      applyThemeAndWall(true, true);
      applyTileVisuals();
      applyHaMode();
      syncMetricsWidget();
      haEntities = getOrderedHaEntities();
      makeView(false);
      closeAdvModal();
      toast('Factory reset complete');
    }
  }

  // ---- Hide / Unhide Apps Modal (#hideAppsModal) ----
  function renderHideAppsModal() {
    var grid = $('hideAppsGrid');
    if (!grid) return;
    var prevScroll = grid.scrollTop;
    grid.innerHTML = '';
    var hiddenMap = Object.create(null);
    if (Array.isArray(prefs.hiddenAppIds)) {
      for (var i = 0; i < prefs.hiddenAppIds.length; i++) hiddenMap[prefs.hiddenAppIds[i]] = true;
    }
    var homeHiddenMap = Object.create(null);
    if (Array.isArray(prefs.homeHiddenAppIds)) {
      for (var j = 0; j < prefs.homeHiddenAppIds.length; j++) homeHiddenMap[prefs.homeHiddenAppIds[j]] = true;
    }
    var fullC = prefs.hiddenAppIds ? prefs.hiddenAppIds.length : 0;
    var homeC = prefs.homeHiddenAppIds ? prefs.homeHiddenAppIds.length : 0;
    var badgeStr = (fullC || homeC) ? ((homeC ? homeC + ' Home' : '') + (homeC && fullC ? ' \u00B7 ' : '') + (fullC ? fullC + ' Full' : '')) : 'All Shown';
    text($('hideAppsBadge'), badgeStr);
    for (var i = 0; i < allApps.length; i++) {
      var a = allApps[i];
      var isHid = !!hiddenMap[a.id];
      var isHomeHid = !isHid && !!homeHiddenMap[a.id];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'merge-item' + (isHid ? ' is-hidden' : (isHomeHid ? ' is-home-hidden' : '')) + (i === hideAppsIdx ? ' focus' : '');
      btn.setAttribute('data-hideapp', String(i));
      btn.appendChild(makeMiniAppIconEl(a));
      var lbl = document.createElement('span');
      lbl.className = 'merge-lbl';
      lbl.textContent = a.title;
      btn.appendChild(lbl);
      grid.appendChild(btn);
    }
    grid.scrollTop = prevScroll;
    var focused = grid.children[hideAppsIdx];
    if (focused) {
      var top = focused.offsetTop;
      var bottom = top + focused.offsetHeight;
      if (top < grid.scrollTop + 8) grid.scrollTop = Math.max(0, top - 8);
      else if (bottom > grid.scrollTop + grid.clientHeight - 8) grid.scrollTop = Math.max(0, bottom - grid.clientHeight + 8);
    }
  }

  function openHideAppsModal() {
    hideAppsIdx = 0;
    hideAppsModalOpen = true;
    renderHideAppsModal();
    var m = $('hideAppsModal');
    if (m) m.className = 'open';
  }

  function closeHideAppsModal() {
    if (!hideAppsModalOpen) return;
    hideAppsModalOpen = false;
    var m = $('hideAppsModal');
    if (m) m.className = '';
    var g = $('hideAppsGrid');
    if (g) g.innerHTML = '';
    if (advModalOpen) renderAdvModal();
    blurActive();
  }

  function hideAppsModalKey(k) {
    var max = Math.max(0, allApps.length - 1);
    var prev = hideAppsIdx;
    if (k === 37) hideAppsIdx = Math.max(0, hideAppsIdx - 1);
    else if (k === 39) hideAppsIdx = Math.min(max, hideAppsIdx + 1);
    else if (k === 38) hideAppsIdx = Math.max(0, hideAppsIdx - 4);
    else if (k === 40) hideAppsIdx = Math.min(max, hideAppsIdx + 4);
    if (hideAppsIdx === prev) return;
    var grid = $('hideAppsGrid');
    if (!grid) return;
    var oldEl = grid.children[prev];
    var newEl = grid.children[hideAppsIdx];
    if (oldEl) oldEl.classList.remove('focus');
    if (newEl) {
      newEl.classList.add('focus');
      scrollElIntoView(grid, newEl, 28);
    }
  }

  function hideAppsModalActivate() {
    var a = allApps[hideAppsIdx];
    if (!a) return;
    if (!Array.isArray(prefs.hiddenAppIds)) prefs.hiddenAppIds = [];
    if (!Array.isArray(prefs.homeHiddenAppIds)) prefs.homeHiddenAppIds = [];
    var fullIdx = prefs.hiddenAppIds.indexOf(a.id);
    var homeIdx = prefs.homeHiddenAppIds.indexOf(a.id);
    var stateMsg = '';
    if (fullIdx === -1 && homeIdx === -1) {
      prefs.homeHiddenAppIds.push(a.id);
      stateMsg = 'Hidden on Home: ';
    } else if (homeIdx !== -1) {
      prefs.homeHiddenAppIds.splice(homeIdx, 1);
      if (fullIdx === -1) prefs.hiddenAppIds.push(a.id);
      stateMsg = 'Fully Hidden: ';
    } else {
      prefs.hiddenAppIds.splice(fullIdx, 1);
      stateMsg = 'Shown: ';
    }
    savePrefs();
    renderHideAppsModal();
    makeView(false);
    toast(stateMsg + a.title);
  }

  function renderHideHaModal() {
    var grid = $('hideHaGrid');
    if (!grid) return;
    grid.innerHTML = '';
    var hiddenMap = Object.create(null);
    if (Array.isArray(prefs.hiddenHaIds)) {
      for (var i = 0; i < prefs.hiddenHaIds.length; i++) hiddenMap[prefs.hiddenHaIds[i]] = true;
    }
    text($('hideHaBadge'), (prefs.hiddenHaIds ? prefs.hiddenHaIds.length : 0) + ' Hidden');
    var haFrag = document.createDocumentFragment();
    for (var i = 0; i < allHaEntities.length; i++) {
      var ent = allHaEntities[i];
      var isHid = !!hiddenMap[ent.id];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'merge-item' + (isHid ? ' is-hidden' : '') + (i === hideHaIdx ? ' focus' : '');
      btn.setAttribute('data-hideha', String(i));
      var ico = document.createElement('span');
      ico.className = 'merge-ico';
      ico.innerHTML = haEntityIconSvg(ent.domain || ent.kind);
      btn.appendChild(ico);
      var lbl = document.createElement('span');
      lbl.className = 'merge-lbl';
      lbl.textContent = ent.name || ent.id;
      btn.appendChild(lbl);
      haFrag.appendChild(btn);
    }
    grid.appendChild(haFrag);
    var focused = grid.children[hideHaIdx];
    if (focused) {
      var top = focused.offsetTop;
      var bottom = top + focused.offsetHeight;
      if (top < grid.scrollTop + 8) grid.scrollTop = Math.max(0, top - 8);
      else if (bottom > grid.scrollTop + grid.clientHeight - 8) grid.scrollTop = Math.max(0, bottom - grid.clientHeight + 8);
    }
  }

  function openHideHaModal() {
    hideHaIdx = 0;
    hideHaModalOpen = true;
    renderHideHaModal();
    var m = $('hideHaModal');
    if (m) m.className = 'open';
    if (!allHaEntities.length) fetchHaEntities(function () { if (hideHaModalOpen) renderHideHaModal(); });
  }

  function closeHideHaModal() {
    if (!hideHaModalOpen) return;
    hideHaModalOpen = false;
    var m = $('hideHaModal');
    if (m) m.className = '';
    var g = $('hideHaGrid');
    if (g) g.innerHTML = '';
    if (advModalOpen) renderAdvModal();
    blurActive();
  }

  function hideHaModalKey(k) {
    var max = Math.max(0, allHaEntities.length - 1);
    var prev = hideHaIdx;
    if (k === 37) hideHaIdx = Math.max(0, hideHaIdx - 1);
    else if (k === 39) hideHaIdx = Math.min(max, hideHaIdx + 1);
    else if (k === 38) hideHaIdx = Math.max(0, hideHaIdx - 4);
    else if (k === 40) hideHaIdx = Math.min(max, hideHaIdx + 4);
    if (hideHaIdx === prev) return;
    var grid = $('hideHaGrid');
    if (!grid) return;
    var oldEl = grid.children[prev];
    var newEl = grid.children[hideHaIdx];
    if (oldEl) oldEl.classList.remove('focus');
    if (newEl) {
      newEl.classList.add('focus');
      scrollElIntoView(grid, newEl, 28);
    }
  }

  function hideHaModalActivate() {
    var ent = allHaEntities[hideHaIdx];
    if (!ent) return;
    if (!Array.isArray(prefs.hiddenHaIds)) prefs.hiddenHaIds = [];
    var idx = prefs.hiddenHaIds.indexOf(ent.id);
    if (idx === -1) prefs.hiddenHaIds.push(ent.id);
    else prefs.hiddenHaIds.splice(idx, 1);
    haEntities = getOrderedHaEntities();
    savePrefs();
    renderHideHaModal();
    if (haDrawerOpen) renderHaDrawer();
    if (prefs.haMode === 'dock' && tab === 0 && loaded) renderHaSubDock();
    if (prefs.haMode === 'tiles' && tab === 0 && loaded) makeView(false);
    toast((idx === -1 ? 'Hidden: ' : 'Shown: ') + (ent.name || ent.id));
  }

  function scenicModeLabel(sec) {
    if (!sec) return 'Off';
    return sec < 60 ? (sec + 's') : ((sec / 60) + 'm');
  }

  function resetIdleDimTimer() {
    clearTimeout(idleDimTimer);
    idleDimTimer = null;
    clearTimeout(scenicTimer);
    scenicTimer = null;
    clearTimeout(scenicDelayTimer);
    scenicDelayTimer = null;
    if (prefs.idleDimMin > 0 && !covered && !document.hidden) {
      idleDimTimer = setTimeout(function () {
        if (!covered && !document.hidden && prefs.idleDimMin > 0) {
          sleepDimActive = true;
          if ($('sleepDim')) $('sleepDim').className = 'active';
          syncMetricsWidget();
        }
      }, prefs.idleDimMin * 60000);
    }
    if (prefs.scenicModeSec > 0 && !covered && !document.hidden && !scenicModeActive) {
      scenicTimer = setTimeout(function () {
        enterScenicMode();
      }, prefs.scenicModeSec * 1000);
    }
  }

  // ---- Tile Transparency & Gloss Sliders Modal (#tileVisualsModal) ----
  var TV_SLIDERS = [
    { key: 'tileOpacity', label: 'Tile Transparency / Opacity', desc: 'Lower values make tiles more translucent over the wallpaper', min: 40, max: 100, step: 5, unit: '%', def: 100 },
    { key: 'tileGloss',   label: 'Glass Gloss & Specular Sheen', desc: 'Intensity of the diagonal Liquid Glass highlight on each tile', min: 0, max: 100, step: 5, unit: '%', def: 55 },
    { key: 'dockOpacity', label: 'Dock Glass Opacity', desc: 'Darkness / translucency of the floating Top 6 Dock container', min: 10, max: 60, step: 5, unit: '%', def: 22 },
    { key: 'tileRadius',  label: 'Tile Corner Roundness', desc: 'Adjust squircle curvature from crisp to ultra-bubbly', min: 14, max: 34, step: 2, unit: 'px', def: 24 }
  ];

  function renderTileVisualsModal() {
    var box = $('tvSliders');
    if (!box) return;
    box.innerHTML = '';
    for (var i = 0; i < TV_SLIDERS.length; i++) {
      var s = TV_SLIDERS[i];
      var val = (typeof prefs[s.key] === 'number') ? prefs[s.key] : s.def;
      var pct = Math.max(0, Math.min(100, ((val - s.min) / (s.max - s.min)) * 100));
      var row = document.createElement('div');
      row.className = 'tv-slider-row' + (i === tileVisualsIdx ? ' focus' : '');
      row.setAttribute('data-tvs', String(i));
      row.innerHTML =
        '<div style="flex:0 0 320px"><div style="font-size:18px;font-weight:700">' + esc(s.label) + '</div>' +
        '<small style="font-size:13px;opacity:0.78">' + esc(s.desc) + '</small></div>' +
        '<div class="wall-slider-wrap"><div class="wall-slider-track">' +
        '<div class="wall-slider-fill" style="width:' + pct + '%"></div>' +
        '<div class="wall-slider-thumb" style="left:' + pct + '%"></div>' +
        '</div></div>' +
        '<span class="setting-pill" style="min-width:74px;text-align:center">' + val + s.unit + '</span>';
      box.appendChild(row);
    }
    var rst = document.createElement('button');
    rst.type = 'button';
    rst.className = 'adv-row danger-row' + (tileVisualsIdx === TV_SLIDERS.length ? ' focus' : '');
    rst.setAttribute('data-tvs', String(TV_SLIDERS.length));
    rst.innerHTML = '<span>RESET TO DEFAULT<small>Restore default tile opacity (100%), gloss (55%), dock (22%) &amp; radius (24px)</small></span><span class="setting-pill">Reset</span>';
    box.appendChild(rst);
  }

  function openTileVisualsModal() {
    tileVisualsIdx = 0;
    tileVisualsModalOpen = true;
    renderTileVisualsModal();
    var m = $('tileVisualsModal');
    if (m) m.className = 'open';
  }

  function closeTileVisualsModal() {
    if (!tileVisualsModalOpen) return;
    tileVisualsModalOpen = false;
    var m = $('tileVisualsModal');
    if (m) m.className = '';
    var s = $('tvSliders');
    if (s) s.innerHTML = '';
    blurActive();
  }

  function updateTileVisualsFocus() {
    var box = $('tvSliders');
    if (!box) return;
    var kids = box.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].classList.toggle('focus', i === tileVisualsIdx);
    }
  }

  function tileVisualsKey(k) {
    if (k === 38) {
      tileVisualsIdx = Math.max(0, tileVisualsIdx - 1);
      updateTileVisualsFocus();
    } else if (k === 40) {
      tileVisualsIdx = Math.min(TV_SLIDERS.length, tileVisualsIdx + 1);
      updateTileVisualsFocus();
    } else if ((k === 37 || k === 39) && tileVisualsIdx < TV_SLIDERS.length) {
      var s = TV_SLIDERS[tileVisualsIdx];
      var cur = (typeof prefs[s.key] === 'number') ? prefs[s.key] : s.def;
      var next = Math.max(s.min, Math.min(s.max, cur + (k === 39 ? s.step : -s.step)));
      if (next === cur) return;
      prefs[s.key] = next;
      savePrefs();
      applyTileVisuals();
      var box = $('tvSliders');
      var row = box ? box.children[tileVisualsIdx] : null;
      if (row) {
        var pct = Math.max(0, Math.min(100, ((next - s.min) / (s.max - s.min)) * 100));
        var fill = row.querySelector('.wall-slider-fill');
        var thumb = row.querySelector('.wall-slider-thumb');
        var pill = row.querySelector('.setting-pill');
        if (fill) fill.style.width = pct + '%';
        if (thumb) thumb.style.left = pct + '%';
        if (pill) text(pill, next + s.unit);
      } else {
        renderTileVisualsModal();
      }
    }
  }

  function tileVisualsActivate() {
    if (tileVisualsIdx === TV_SLIDERS.length) {
      prefs.tileOpacity = 100;
      prefs.tileGloss = 55;
      prefs.dockOpacity = 22;
      prefs.tileRadius = 24;
      savePrefs();
      applyTileVisuals();
      renderTileVisualsModal();
      toast('Tile visuals reset to default');
    } else {
      tileVisualsKey(39);
    }
  }

  // ---- Stacked Manage App Groups Modal (#mergeModal) ----
  function getMergeGroupOfApp(appId) {
    if (!Array.isArray(prefs.customGroups)) return null;
    for (var i = 0; i < prefs.customGroups.length; i++) {
      var g = prefs.customGroups[i];
      if (g && Array.isArray(g.ids) && g.ids.indexOf(appId) !== -1) return g;
    }
    return null;
  }

  function renderMergeModal() {
    var grid = $('mergeGrid');
    if (!grid) return;
    var prevScroll = grid.scrollTop;
    grid.innerHTML = '';
    var apps = getOrderedApps();
    if (mergeStep === 0) {
      text($('mergeTitle'), 'Merge Apps into Group');
      text($('mergeSub'), 'Pick apps or grouped apps to merge (supports 2+ apps) \u00B7 OK Select \u00B7 Down Manage');
      text($('mergeStepBadge'), 'Step 1 of 2');
    } else {
      var firstApp = arrFind(allApps, function (a) { return a.id === mergeFirstId; });
      text($('mergeTitle'), 'Merge with ' + (firstApp ? firstApp.title : 'App'));
      text($('mergeSub'), 'Pick another app to add to this group \u00B7 OK Merge');
      text($('mergeStepBadge'), 'Step 2 of 2');
    }
    var mergeFrag = document.createDocumentFragment();
    for (var i = 0; i < apps.length; i++) {
      var a = apps[i];
      var grp = getMergeGroupOfApp(a.id);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'merge-item' + (a.id === mergeFirstId ? ' picked' : '') + (mergeFocusSec === 0 && i === mergeIdx ? ' focus' : '');
      btn.setAttribute('data-merge', String(i));
      btn.appendChild(makeMiniAppIconEl(a));
      var lbl = document.createElement('span');
      lbl.className = 'merge-lbl';
      lbl.textContent = a.title + (grp ? ' (' + grp.ids.length + ')' : '');
      btn.appendChild(lbl);
      mergeFrag.appendChild(btn);
    }
    grid.appendChild(mergeFrag);
    grid.scrollTop = prevScroll;
    var focused = grid.children[mergeIdx];
    if (focused && mergeFocusSec === 0) {
      var top = focused.offsetTop;
      var bottom = top + focused.offsetHeight;
      if (top < grid.scrollTop + 8) grid.scrollTop = Math.max(0, top - 8);
      else if (bottom > grid.scrollTop + grid.clientHeight - 8) grid.scrollTop = Math.max(0, bottom - grid.clientHeight + 8);
    }
    var mUpHint = $('mergeScrollUpHint');
    if (mUpHint) {
      mUpHint.classList.toggle('visible', grid.scrollTop > 6);
    }
    var mHint = $('mergeScrollHint');
    if (mHint) {
      var hasMoreMerge = (grid.scrollHeight > grid.clientHeight + 6) && ((grid.scrollTop + grid.clientHeight) < (grid.scrollHeight - 10));
      mHint.classList.toggle('visible', hasMoreMerge);
    }
    renderUnmergeModal();
  }

  function openMergeModal() {
    mergeStep = 0;
    mergeFirstId = '';
    mergeIdx = 0;
    mergeFocusSec = 0;
    unmergeIdx = 0;
    mergeModalOpen = true;
    renderMergeModal();
    var m = $('mergeModal');
    if (m) m.className = 'open';
  }

  function closeMergeModal() {
    if (!mergeModalOpen) return;
    mergeModalOpen = false;
    mergeStep = 0;
    mergeFirstId = '';
    mergeFocusSec = 0;
    var m = $('mergeModal');
    if (m) m.className = '';
    var mg = $('mergeGrid');
    if (mg) mg.innerHTML = '';
    var ul = $('unmergeList');
    if (ul) ul.innerHTML = '';
    if (advModalOpen) renderAdvModal();
    blurActive();
  }

  function updateMergeModalFocus() {
    var grid = $('mergeGrid');
    if (grid) {
      var kids = grid.children;
      for (var i = 0; i < kids.length; i++) {
        kids[i].classList.toggle('focus', mergeFocusSec === 0 && i === mergeIdx);
      }
      var focused = kids[mergeIdx];
      if (focused && mergeFocusSec === 0) {
        scrollElIntoView(grid, focused, 28);
      }
      var mUpHint = $('mergeScrollUpHint');
      if (mUpHint) mUpHint.classList.toggle('visible', grid.scrollTop > 6);
      var mHint = $('mergeScrollHint');
      if (mHint) {
        var hasMoreMerge = (grid.scrollHeight > grid.clientHeight + 6) && ((grid.scrollTop + grid.clientHeight) < (grid.scrollHeight - 10));
        mHint.classList.toggle('visible', hasMoreMerge);
      }
    }
    updateUnmergeModalFocus();
  }

  function mergeModalKey(k) {
    var groups = Array.isArray(prefs.customGroups) ? prefs.customGroups : [];
    var max = Math.max(0, getOrderedApps().length - 1);
    if (mergeFocusSec === 0) {
      if (k === 37) mergeIdx = Math.max(0, mergeIdx - 1);
      else if (k === 39) mergeIdx = Math.min(max, mergeIdx + 1);
      else if (k === 38) mergeIdx = Math.max(0, mergeIdx - 4);
      else if (k === 40) {
        if (mergeIdx + 4 <= max) mergeIdx += 4;
        else if (Math.floor(mergeIdx / 4) < Math.floor(max / 4)) mergeIdx = max;
        else if (groups.length) { mergeFocusSec = 1; unmergeIdx = 0; }
      }
    } else {
      if (k === 38) {
        if (unmergeIdx > 0) unmergeIdx--;
        else mergeFocusSec = 0;
      } else if (k === 40) {
        unmergeIdx = Math.min(groups.length - 1, unmergeIdx + 1);
      }
    }
    updateMergeModalFocus();
  }

  function mergeModalActivate() {
    if (mergeFocusSec === 1) {
      var groups = Array.isArray(prefs.customGroups) ? prefs.customGroups : [];
      if (!groups[unmergeIdx]) { mergeFocusSec = 0; renderMergeModal(); return; }
      var removed = prefs.customGroups.splice(unmergeIdx, 1)[0];
      if (removed && removed.key) {
        if (prefs.groupChoice) delete prefs.groupChoice[removed.key];
        if (prefs.groupAppearance) delete prefs.groupAppearance[removed.key];
      }
      if (!prefs.customGroups.length) mergeFocusSec = 0;
      unmergeIdx = Math.max(0, Math.min(unmergeIdx, prefs.customGroups.length - 1));
      savePrefs();
      makeView(false);
      renderMergeModal();
      toast('Unmerged group');
      return;
    }
    var apps = getOrderedApps();
    var chosen = apps[mergeIdx];
    if (!chosen) return;
    if (mergeStep === 0) {
      mergeFirstId = chosen.id;
      mergeStep = 1;
      mergeIdx = (mergeIdx + 1) % Math.max(1, apps.length);
      renderMergeModal();
      return;
    }
    if (chosen.id === mergeFirstId) {
      toast('Pick a different second app to merge');
      return;
    }
    if (!Array.isArray(prefs.customGroups)) prefs.customGroups = [];
    var g1 = getMergeGroupOfApp(mergeFirstId);
    var g2 = getMergeGroupOfApp(chosen.id);
    if (g1 && g2 && g1 === g2) {
      toast('Already in the same group');
      mergeStep = 0;
      mergeFirstId = '';
      renderMergeModal();
      return;
    }
    if (g1 && !g2) {
      g1.ids.push(chosen.id);
    } else if (!g1 && g2) {
      g2.ids.push(mergeFirstId);
    } else if (g1 && g2) {
      for (var i = 0; i < g2.ids.length; i++) {
        if (g1.ids.indexOf(g2.ids[i]) === -1) g1.ids.push(g2.ids[i]);
      }
      prefs.customGroups = prefs.customGroups.filter(function (g) { return g !== g2; });
    } else {
      prefs.customGroups.push({ key: 'custom_' + Date.now(), ids: [mergeFirstId, chosen.id] });
    }
    savePrefs();
    var firstApp = arrFind(allApps, function (a) { return a.id === mergeFirstId; });
    mergeStep = 0;
    mergeFirstId = '';
    makeView(false);
    renderMergeModal();
    toast('Merged ' + (firstApp ? firstApp.title : '') + ' + ' + chosen.title + ' (Hold OK to switch)');
  }

  function syncHaDrawerInPlace() {
    var listEl = $('haList');
    if (!listEl || !haEntities.length) return false;
    var items = getOrderedHaEntities();
    var chips = listEl.children;
    if (chips.length !== items.length + 1) return false;
    haEntities = items;
    for (var i = 0; i < items.length; i++) {
      var ent = items[i];
      var chip = chips[i];
      if (!chip || chip.getAttribute('data-ha') !== String(i)) return false;
      chip.classList.toggle('on', !!ent.active);
      applyHaTintToEl(chip, ent, false);
      var stEl = chip.querySelector('.ha-chip-state');
      if (stEl) text(stEl, ent.valueText || (ent.active ? 'On' : 'Off'));
    }
    return true;
  }

  function fetchHaEntities(cb) {
    if (haEntitiesLoading) {
      haPendingFetch = true;
      return;
    }
    haEntitiesLoading = true;
    haPendingFetch = false;
    clearTimeout(haLoadGuardTimer);
    haLoadGuardTimer = setTimeout(function () {
      haLoadGuardTimer = null;
      haEntitiesLoading = false;
    }, 8000);
    Glasshouse.ha.entities(function (err, list) {
      clearTimeout(haLoadGuardTimer);
      haLoadGuardTimer = null;
      haEntitiesLoading = false;
      if (!err && Array.isArray(list)) {
        allHaEntities = list.map(normalizeHaEntity);
        haEntities = getOrderedHaEntities();
        haEntitiesLoaded = true;
        if (prefs.haMode === 'tiles' && tab === 0 && loaded && !arrangeMode) {
          if (!syncHomeHaTilesInPlace()) {
            makeView(false);
          }
        }
        if (prefs.haMode === 'dock' && tab === 0 && loaded) {
          renderHaSubDock();
          updateStageClasses();
        }
        syncMediaWidget();
      }
      if (haDrawerOpen && !haArrangeMode) {
        if (!syncHaDrawerInPlace()) renderHaDrawer();
      }
      if (cb) cb(err);
      if (haPendingFetch) {
        haPendingFetch = false;
        setTimeout(function () { fetchHaEntities(); }, 120);
      }
    });
  }

  function updateHaFocus() {
    var listEl = $('haList');
    if (!listEl) return;
    var target = listEl.children[haIndex] || null;
    if (haFocusEl !== target) {
      if (haFocusEl) haFocusEl.classList.remove('focus');
      if (target) target.classList.add('focus');
      haFocusEl = target;
    }
    if (target) {
      var top = target.offsetTop;
      var bottom = top + target.offsetHeight;
      var viewTop = listEl.scrollTop;
      var viewH = listEl.clientHeight;
      if (top < viewTop + 8) listEl.scrollTop = Math.max(0, top - 8);
      else if (bottom > viewTop + viewH - 8) listEl.scrollTop = Math.max(0, bottom - viewH + 8);
    }
    updateHaScrollHint();
  }

  function updateHaScrollHint() {
    var listEl = $('haList');
    var hintEl = $('haScrollHint');
    var upEl = $('haScrollUpHint');
    if (!listEl) return;
    if (hintEl) {
      var lastChip = listEl.lastElementChild;
      var hasMore = lastChip
        ? ((lastChip.offsetTop + lastChip.offsetHeight) > (listEl.scrollTop + listEl.clientHeight + 8))
        : false;
      hintEl.classList.toggle('visible', hasMore);
    }
    if (upEl) {
      upEl.classList.toggle('visible', listEl.scrollTop > 6);
    }
  }

  function getOrderedHaEntities() {
    var hiddenMap = Object.create(null);
    if (Array.isArray(prefs.hiddenHaIds)) {
      for (var h = 0; h < prefs.hiddenHaIds.length; h++) hiddenMap[prefs.hiddenHaIds[h]] = true;
    }
    var visible = allHaEntities.filter(function (e) {
      if (!e || hiddenMap[e.id]) return false;
      var dom = e.domain || (e.id ? String(e.id).split('.')[0] : '');
      if (dom === 'media_player' || dom === 'sensor' || dom === 'input_text') return false;
      return true;
    });
    var order = prefs.haOrder;
    if (!order || !order.length) return visible;
    var byId = Object.create(null);
    for (var i = 0; i < visible.length; i++) byId[visible[i].id] = visible[i];
    var out = [];
    var seen = Object.create(null);
    for (var i = 0; i < order.length; i++) {
      var e = byId[order[i]];
      if (e && !seen[e.id]) { seen[e.id] = true; out.push(e); }
    }
    for (var i = 0; i < visible.length; i++) {
      if (!seen[visible[i].id]) out.push(visible[i]);
    }
    return out;
  }

  function renderHaDrawer() {
    var listEl = $('haList');
    if (!listEl) return;
    haFocusEl = null;
    listEl.innerHTML = '';

    var items = getOrderedHaEntities();
    haEntities = items;
    var frag = document.createDocumentFragment();

    if (!items.length && !haEntitiesLoaded) {
      var loadingChip = document.createElement('div');
      loadingChip.className = 'ha-chip';
      loadingChip.innerHTML = '<span class="ha-chip-icon">' + haEntityIconSvg('light') + '</span><span class="ha-chip-copy"><span class="ha-chip-name">Loading lights\u2026</span><span class="ha-chip-state">Home Assistant</span></span>';
      frag.appendChild(loadingChip);
    } else if (!items.length) {
      var emptyChip = document.createElement('button');
      emptyChip.type = 'button';
      emptyChip.className = 'ha-chip';
      emptyChip.setAttribute('data-ha', '0');
      emptyChip.innerHTML = '<span class="ha-chip-icon">' + haEntityIconSvg('fullbar') + '</span><span class="ha-chip-copy"><span class="ha-chip-name">No HA entities configured</span><span class="ha-chip-state">Open Full HA Bar \u203A</span></span>';
      frag.appendChild(emptyChip);
    } else {
      for (var i = 0; i < items.length; i++) {
        var ent = items[i];
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ha-chip' + (ent.active ? ' on' : '') + (haArrangeMode && ent.id === haArrangeId ? ' arranging' : '');
        chip.setAttribute('data-ha', String(i));
        var st = ent.valueText || (ent.active ? 'On' : 'Off');
        chip.innerHTML = '<span class="ha-charge-fill" aria-hidden="true"></span>' +
          '<svg class="ha-charge-svg" viewBox="0 0 300 68" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M 150 66 H 22 A 20 20 0 0 1 2 46 V 22 A 20 20 0 0 1 22 2 H 278 A 20 20 0 0 1 298 22 V 46 A 20 20 0 0 1 278 66 Z"/></svg>' +
          '<span class="ha-chip-icon">' + haEntityIconSvg(ent.domain) + '</span>' +
          '<span class="ha-chip-copy"><span class="ha-chip-name">' + esc(ent.name || ent.id) + '</span>' +
          '<span class="ha-chip-state">' + esc(st) + '</span></span>';
        applyHaTintToEl(chip, ent, false);
        frag.appendChild(chip);
      }
      var fullChip = document.createElement('button');
      fullChip.type = 'button';
      fullChip.className = 'ha-chip';
      fullChip.setAttribute('data-ha', String(items.length));
      fullChip.innerHTML = '<span class="ha-chip-icon">' + haEntityIconSvg('fullbar') + '</span>' +
        '<span class="ha-chip-copy"><span class="ha-chip-name">Full HA Bar</span><span class="ha-chip-state">Open overlay \u203A</span></span>';
      frag.appendChild(fullChip);
    }

    listEl.appendChild(frag);
    var total = listEl.children.length;
    haIndex = Math.max(0, Math.min(haIndex, Math.max(0, total - 1)));
    updateHaFocus();
  }

  function openHaDrawer() {
    haDrawerOpen = true;
    haOpening = true;
    zone = 'nav';
    nav = 0;
    document.body.classList.add('ha-open');
    var btn = $('haBtn');
    var rbtn = $('haRightBtn');
    if (btn && prefs.haMode !== 'right') btn.classList.add('opening');
    if (rbtn && prefs.haMode === 'right') rbtn.classList.add('opening');
    var drawer = $('haDrawer');
    if (drawer) drawer.classList.add('open');
    renderHaDrawer();
    updateFocus(false);
    // Refresh live states immediately so scene changes (e.g. "bright") sync accurately
    fetchHaEntities();
  }

  function closeHaDrawer(toGrid) {
    if (!haDrawerOpen) return;
    haDrawerOpen = false;
    haFocusEl = null;
    document.body.classList.remove('ha-open');
    clearHaOpening();
    var drawer = $('haDrawer');
    if (drawer) drawer.classList.remove('open');
    var hl = $('haList');
    if (hl) hl.innerHTML = '';
    if (toGrid && view.length) {
      zone = 'grid';
      index = Math.min(lastGrid, view.length - 1);
    }
    updateFocus(false);
  }

  function startHaArrange(entId) {
    if (!haEntities.length) return;
    prefs.haOrder = getOrderedHaEntities().map(function (e) { return e.id; });
    haOriginOrder = prefs.haOrder.slice();
    haArrangeId = entId;
    haArrangeMode = true;
    renderHaDrawer();
    setArrangeBar(true, 'Moving light  \u00B7  \u2191\u2193\u2190\u2192  \u00B7  OK Save  \u00B7  \u21B5 Cancel');
    sound('select');
  }

  function commitHaArrange() {
    if (!haArrangeMode) return;
    haArrangeMode = false;
    haArrangeId = '';
    haOriginOrder = [];
    setArrangeBar(false);
    savePrefs();
    renderHaDrawer();
    toast('Light order saved');
  }

  function cancelHaArrange() {
    if (!haArrangeMode) return;
    haArrangeMode = false;
    prefs.haOrder = haOriginOrder.slice();
    haArrangeId = '';
    haOriginOrder = [];
    setArrangeBar(false);
    renderHaDrawer();
    toast('Light move cancelled');
  }

  function haDrawerKey(k) {
    var listEl = $('haList');
    var total = listEl ? listEl.children.length : 0;
    var cols = 2;
    if (haArrangeMode) {
      var maxEnt = haEntities.length - 1;
      var from = prefs.haOrder.indexOf(haArrangeId);
      if (from < 0) return;
      var to = from;
      if (k === 37 && from > 0) to = from - 1;
      else if (k === 39 && from < maxEnt) to = from + 1;
      else if (k === 38 && from >= cols) to = from - cols;
      else if (k === 40 && from + cols <= maxEnt) to = from + cols;
      if (to !== from) {
        prefs.haOrder.splice(from, 1);
        prefs.haOrder.splice(to, 0, haArrangeId);
        haIndex = to;
        renderHaDrawer();
      }
      return;
    }

    if (k === 37) {
      if (haIndex > 0) { haIndex--; updateHaFocus(); }
    } else if (k === 39) {
      // Pressing Right from the right column exits cleanly back to the middle nav bar (Home)!
      if (haIndex % cols === cols - 1 || haIndex >= total - 1) {
        closeHaDrawer(false);
        zone = 'nav';
        nav = 1;
        updateFocus(false);
        return;
      }
      haIndex++;
      updateHaFocus();
    } else if (k === 38) {
      if (haIndex >= cols) { haIndex -= cols; updateHaFocus(); }
      else closeHaDrawer(false);
    } else if (k === 40) {
      var curRow = Math.floor(haIndex / cols);
      var lastRow = total > 0 ? Math.floor((total - 1) / cols) : 0;
      if (total > 0 && curRow < lastRow) {
        haIndex = Math.min(total - 1, haIndex + cols);
        updateHaFocus();
      } else {
        closeHaDrawer(true);
      }
    }
  }

  function adjustHaEntityBrightness(ent, el, isTile, delta) {
    if (!ent || ent.readOnly) return;
    if (ent.hasTemp && typeof ent.targetTemp === 'number') {
      var step = ent.step || 0.5;
      var nextTemp = Math.max(ent.minTemp || 10, Math.min(ent.maxTemp || 30, ent.targetTemp + (delta > 0 ? step : -step)));
      ent.targetTemp = nextTemp;
      ent.valueText = nextTemp + (ent.tempUnit || '\u00B0');
      if (el) {
        var stEl = el.querySelector(isTile ? '.ha-home-state' : '.ha-chip-state, .ha-sub-state');
        if (stEl) text(stEl, ent.valueText);
      }
      Glasshouse.ha.act(ent.id, 'temperature', nextTemp, function (err) {
        if (err) fetchHaEntities();
      });
      return;
    }
    if (ent.domain === 'light' || ent.adjustable) {
      var curPct = typeof ent.pct === 'number' ? ent.pct : (ent.active ? 100 : 0);
      var nextPct = Math.max(0, Math.min(100, curPct + delta));
      ent.pct = nextPct;
      ent.active = nextPct > 0;
      ent.state = ent.active ? 'on' : 'off';
      ent.valueText = ent.active ? (nextPct + '%') : 'Off';
      if (el) {
        el.classList.toggle('on', !!ent.active);
        applyHaTintToEl(el, ent, isTile);
        var stEl = el.querySelector(isTile ? '.ha-home-state' : '.ha-chip-state, .ha-sub-state');
        if (stEl) text(stEl, ent.valueText);
      }
      Glasshouse.ha.act(ent.id, 'brightness', nextPct, function (err) {
        if (err) fetchHaEntities();
      });
    }
  }

  function haDrawerAdjust(delta) {
    if (!haDrawerOpen || !haEntities.length || haIndex >= haEntities.length) return;
    var listEl = $('haList');
    var chip = listEl ? listEl.children[haIndex] : null;
    adjustHaEntityBrightness(haEntities[haIndex], chip, false, delta);
  }

  function haSubDockAdjust(delta) {
    var items = getOrderedHaEntities().slice(0, 8);
    var ent = items[haSubIndex];
    var bar = $('haSubDock');
    var chip = bar ? bar.children[haSubIndex] : null;
    adjustHaEntityBrightness(ent, chip, false, delta);
  }

  function haTileAdjust(delta) {
    var item = view[index];
    if (!item || item.kind !== 'ha' || !item.entity) return;
    var tileEl = gridTiles[index];
    var artEl = tileEl ? tileEl.querySelector('.ha-home-art') : null;
    adjustHaEntityBrightness(item.entity, artEl, true, delta);
  }

  // ---- Straight-Line Light Color Picker Modal (#colorModal) ----
  function buildColorStrip() {
    var strip = $('colorStrip');
    if (!strip) return false;
    strip.innerHTML = '';
    for (var i = 0; i < COLOR_PRESETS.length; i++) {
      var c = COLOR_PRESETS[i];
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'color-dot';
      dot.setAttribute('data-color', String(i));
      dot.setAttribute('aria-label', c.name);
      dot.style.background = c.hex;
      strip.appendChild(dot);
    }
    colorWheelBuilt = true;
    return true;
  }

  function updateColorModalFocus() {
    var strip = $('colorStrip');
    if (!strip) return;
    var kids = strip.children;
    for (var i = 0; i < kids.length; i++) {
      kids[i].classList.toggle('focus', i === colorModalIdx);
    }
    var c = COLOR_PRESETS[colorModalIdx] || COLOR_PRESETS[0];
    text($('colorSwatchBadge'), c.name);
  }

  function openColorModal(ent) {
    if (!ent) return;
    var cs = $('colorStrip');
    if ((!colorWheelBuilt || !cs || !cs.children.length) && !buildColorStrip()) return;
    colorModalEnt = ent;
    colorModalIdx = 0;
    colorModalOpen = true;
    text($('colorTitle'), (ent.name || ent.id) + ' Color');
    var m = $('colorModal');
    if (m) m.className = 'open';
    updateColorModalFocus();
  }

  function closeColorModal() {
    if (!colorModalOpen) return;
    colorModalOpen = false;
    colorModalEnt = null;
    var m = $('colorModal');
    if (m) m.className = '';
    var cs = $('colorStrip');
    if (cs) cs.innerHTML = '';
    colorWheelBuilt = false;
    blurActive();
  }

  function colorModalKey(k) {
    var n = COLOR_PRESETS.length;
    if (k === 39) colorModalIdx = Math.min(n - 1, colorModalIdx + 1);
    else if (k === 37) colorModalIdx = Math.max(0, colorModalIdx - 1);
    updateColorModalFocus();
  }

  function colorModalActivate() {
    var ent = colorModalEnt;
    var c = COLOR_PRESETS[colorModalIdx];
    if (!ent || !c) return;
    ent.active = true;
    ent.state = 'on';
    ent.rgb = c.rgb.slice();
    if (!prefs.haColors) prefs.haColors = {};
    prefs.haColors[ent.id] = c.rgb.slice();
    if (typeof ent.kelvin === 'number' && ent.kelvin > 0) haLastKelvin[ent.id] = ent.kelvin;
    savePrefs();
    // Glasshouse HA server expects 'color' action with [r, g, b]
    Glasshouse.ha.act(ent.id, 'color', c.rgb, function (err) {
      if (err) toast(err.message || 'Could not set color');
      else scheduleHaSync();
    });
    toast((ent.name || 'Light') + ': ' + c.name);
    closeColorModal();
    if (haDrawerOpen) renderHaDrawer();
    if (prefs.haMode === 'tiles' && tab === 0) syncHomeHaTilesInPlace();
    if (prefs.haMode === 'dock' && tab === 0) renderHaSubDock();
  }

  // ---- Grouped App Client Switcher Modal (#variantModal) ----
  function renderVariantModal() {
    var grid = $('variantGrid');
    if (!grid || !variantItems.length) return;
    var curLaunchId = (prefs.groupChoice && prefs.groupChoice[variantGroupKey]) || variantItems[0].id;
    var curLookId = (prefs.groupAppearance && prefs.groupAppearance[variantGroupKey]) || curLaunchId;
    var forceNative = prefs.iconStyle === 'native';
    grid.innerHTML = '';

    for (var i = 0; i < variantItems.length; i++) {
      var s = variantItems[i];
      var col = document.createElement('div');
      col.className = 'variant-col';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'variant-item' + (s.id === curLaunchId ? ' active' : '') + (variantRow === 0 && i === variantIdx ? ' focus' : '');
      btn.setAttribute('data-variant', String(i));
      var art = document.createElement('div');
      art.className = 'art ' + (s.cls || 'brand-native');
      art.appendChild(GlassLogos.renderArtwork(s, { large: false, forceNative: forceNative, artEl: art }));
      var nm = document.createElement('div');
      nm.className = 'nm';
      text(nm, s.title);
      btn.appendChild(art);
      btn.appendChild(nm);
      col.appendChild(btn);

      var lookBtn = document.createElement('button');
      lookBtn.type = 'button';
      var isLook = s.id === curLookId;
      lookBtn.className = 'variant-look-btn' + (isLook ? ' look-active' : '') + (variantRow === 1 && i === variantIdx ? ' focus' : '');
      lookBtn.setAttribute('data-variant-look', String(i));
      lookBtn.textContent = isLook ? 'Tile Appearance \u2713' : 'Use this tile';
      col.appendChild(lookBtn);

      grid.appendChild(col);
    }
  }

  function openVariantModal(groupKey) {
    var sibs = getGroupSiblings(groupKey);
    if (sibs.length < 2) return;
    variantGroupKey = groupKey;
    variantItems = sibs;
    var curId = (prefs.groupChoice && prefs.groupChoice[groupKey]) || sibs[0].id;
    variantIdx = Math.max(0, arrFindIndex(sibs, function (s) { return s.id === curId; }));
    variantRow = 0;
    variantModalOpen = true;
    text($('variantTitle'), 'Choose ' + sibs[0].title + ' Client');
    renderVariantModal();
    var m = $('variantModal');
    if (m) m.className = 'open';
  }

  function closeVariantModal() {
    if (!variantModalOpen) return;
    variantModalOpen = false;
    variantGroupKey = '';
    variantItems = [];
    var m = $('variantModal');
    if (m) m.className = '';
    var vg = $('variantGrid');
    if (vg) vg.innerHTML = '';
    blurActive();
  }

  function updateVariantModalFocus() {
    var grid = $('variantGrid');
    if (!grid) return;
    var cols = grid.children;
    for (var i = 0; i < cols.length; i++) {
      var itemBtn = cols[i].querySelector('.variant-item');
      var lookBtn = cols[i].querySelector('.variant-look-btn');
      if (itemBtn) itemBtn.classList.toggle('focus', variantRow === 0 && i === variantIdx);
      if (lookBtn) lookBtn.classList.toggle('focus', variantRow === 1 && i === variantIdx);
    }
  }

  function variantModalKey(k) {
    if (!variantItems.length) return;
    if (k === 37) variantIdx = Math.max(0, variantIdx - 1);
    else if (k === 39) variantIdx = Math.min(variantItems.length - 1, variantIdx + 1);
    else if (k === 40) variantRow = 1;
    else if (k === 38) variantRow = 0;
    updateVariantModalFocus();
  }

  function variantModalActivate() {
    var chosen = variantItems[variantIdx];
    if (!chosen || !variantGroupKey) return;
    if (variantRow === 1) {
      if (!prefs.groupAppearance) prefs.groupAppearance = {};
      prefs.groupAppearance[variantGroupKey] = chosen.id;
      savePrefs();
      renderVariantModal();
      makeView(false);
      toast('Tile appearance: ' + chosen.title);
      return;
    }
    if (!prefs.groupChoice) prefs.groupChoice = {};
    prefs.groupChoice[variantGroupKey] = chosen.id;
    savePrefs();
    renderVariantModal();
    makeView(false);
    focusAppInView(chosen.id);
    toast('Launch client: ' + chosen.title);
  }

  // ---- Input Tile Color Picker Modal (#inputColorModal) ----
  function renderInputColorModal() {
    var strip = $('inputColorStrip');
    if (!strip) return;
    strip.innerHTML = '';
    for (var i = 0; i < INPUT_COLOR_PRESETS.length; i++) {
      var p = INPUT_COLOR_PRESETS[i];
      var chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'color-dot' + (inputColorRow === 0 && i === inputColorIdx ? ' focus' : '');
      chip.setAttribute('data-incolor', String(i));
      chip.setAttribute('aria-label', p.name);
      chip.style.background = p.bg || 'linear-gradient(145deg, #4b5a78, #242d42)';
      strip.appendChild(chip);
    }
    var cur = INPUT_COLOR_PRESETS[inputColorIdx] || INPUT_COLOR_PRESETS[0];
    var isFav = inputColorAllowFav && Array.isArray(prefs.favoriteChannels) && prefs.favoriteChannels.indexOf(inputColorTargetId) !== -1;
    var favRow = document.querySelector('#inputColorCard .input-fav-row');
    if (favRow) favRow.style.display = inputColorAllowFav ? 'flex' : 'none';
    var favBtn = $('inputFavBtn');
    if (favBtn) {
      favBtn.className = 'input-fav-btn' + (isFav ? ' active' : '') + (inputColorAllowFav && inputColorRow === 1 ? ' focus' : '');
      text(favBtn, isFav ? '\u2605 Favorited (Remove)' : '\u2605 Add to Favorites');
    }
    text($('inputColorBadge'), (inputColorAllowFav && inputColorRow === 1) ? (isFav ? 'Favorited' : 'Favorite') : cur.name);
  }

  function openInputColorModal(inputId, title, allowFav) {
    inputColorTargetId = inputId;
    inputColorAllowFav = !!allowFav;
    var saved = (prefs.inputColors && prefs.inputColors[inputId]) || '';
    inputColorIdx = Math.max(0, arrFindIndex(INPUT_COLOR_PRESETS, function (p) { return p.id === saved; }));
    inputColorRow = 0;
    inputColorModalOpen = true;
    text($('inputColorTitle'), (title || 'Input') + (inputColorAllowFav ? ' Options' : ' Color'));
    renderInputColorModal();
    var m = $('inputColorModal');
    if (m) m.className = 'open';
  }

  function closeInputColorModal() {
    if (!inputColorModalOpen) return;
    inputColorModalOpen = false;
    inputColorTargetId = '';
    var m = $('inputColorModal');
    if (m) m.className = '';
    var is = $('inputColorStrip');
    if (is) is.innerHTML = '';
    blurActive();
  }

  function updateInputColorModalFocus() {
    var strip = $('inputColorStrip');
    if (strip) {
      var chips = strip.children;
      for (var i = 0; i < chips.length; i++) {
        chips[i].classList.toggle('focus', inputColorRow === 0 && i === inputColorIdx);
      }
    }
    var cur = INPUT_COLOR_PRESETS[inputColorIdx] || INPUT_COLOR_PRESETS[0];
    var isFav = inputColorAllowFav && Array.isArray(prefs.favoriteChannels) && prefs.favoriteChannels.indexOf(inputColorTargetId) !== -1;
    var favBtn = $('inputFavBtn');
    if (favBtn) favBtn.classList.toggle('focus', inputColorAllowFav && inputColorRow === 1);
    text($('inputColorBadge'), (inputColorAllowFav && inputColorRow === 1) ? (isFav ? 'Favorited' : 'Favorite') : cur.name);
  }

  function inputColorModalKey(k) {
    if (k === 38) inputColorRow = 0;
    else if (k === 40 && inputColorAllowFav) inputColorRow = 1;
    else if (inputColorRow === 0 && k === 37) inputColorIdx = Math.max(0, inputColorIdx - 1);
    else if (inputColorRow === 0 && k === 39) inputColorIdx = Math.min(INPUT_COLOR_PRESETS.length - 1, inputColorIdx + 1);
    updateInputColorModalFocus();
  }

  function inputColorModalActivate() {
    if (!inputColorTargetId) return;
    if (inputColorAllowFav && inputColorRow === 1) {
      if (!Array.isArray(prefs.favoriteChannels)) prefs.favoriteChannels = [];
      var idx = prefs.favoriteChannels.indexOf(inputColorTargetId);
      var added = (idx === -1);
      if (added) prefs.favoriteChannels.push(inputColorTargetId);
      else prefs.favoriteChannels.splice(idx, 1);
      savePrefs();
      var id = inputColorTargetId;
      closeInputColorModal();
      makeView(false);
      focusAppInView(id);
      toast(added ? 'Added to Favorite Channels' : 'Removed from Favorite Channels');
      return;
    }
    var preset = INPUT_COLOR_PRESETS[inputColorIdx];
    if (!preset) return;
    if (!prefs.inputColors) prefs.inputColors = {};
    if (preset.id) prefs.inputColors[inputColorTargetId] = preset.id;
    else delete prefs.inputColors[inputColorTargetId];
    savePrefs();
    var id = inputColorTargetId;
    closeInputColorModal();
    focusAppInView(id);
    toast('Input color: ' + preset.name);
  }

  function haDrawerActivate() {
    if (!haEntities.length || haIndex >= haEntities.length) {
      closeHaDrawer(false);
      Glasshouse.ha.openBar(function (err) {
        if (err) toast(err.message || 'Could not open HA Bar.');
      });
      return;
    }
    var ent = haEntities[haIndex];
    if (!ent || ent.readOnly) return;
    var listEl = $('haList');
    var chip = listEl ? listEl.children[haIndex] : null;
    if (ent.domain === 'scene' || ent.domain === 'script') {
      if (chip) {
        chip.classList.remove('scene-flash');
        void chip.offsetWidth;
        chip.classList.add('scene-flash');
        setTimeout(function () {
          if (chip) chip.classList.remove('scene-flash');
        }, 2000);
      }
      Glasshouse.ha.act(ent.id, 'toggle', function (err) {
        if (err) {
          toast(err.message || 'Could not activate ' + (ent.name || ent.id));
        } else {
          setTimeout(function () { fetchHaEntities(); }, 700);
          setTimeout(function () { fetchHaEntities(); }, 1600);
          setTimeout(function () { fetchHaEntities(); }, 3000);
        }
      });
      return;
    }
    // Instant optimistic toggle on frame 0
    ent.active = !ent.active;
    ent.state = ent.active ? 'on' : 'off';
    ent.valueText = ent.active ? (typeof ent.pct === 'number' && ent.pct > 0 ? ent.pct + '%' : 'On') : 'Off';
    if (chip) {
      chip.classList.toggle('on', !!ent.active);
      applyHaTintToEl(chip, ent, false);
      var stEl = chip.querySelector('.ha-chip-state');
      if (stEl) text(stEl, ent.valueText);
    }
    Glasshouse.ha.act(ent.id, 'toggle', function (err) {
      if (err) {
        toast(err.message || 'Could not toggle ' + (ent.name || ent.id));
        fetchHaEntities();
      } else {
        scheduleHaSync();
      }
    });
  }

  function triggerHaBar() {
    if (haDrawerOpen) {
      closeHaDrawer(false);
    } else {
      openHaDrawer();
    }
  }

  // ---- Wallpaper gallery modal ----
  function getFilteredWallpapers() {
    var out = [];
    for (var i = 0; i < WALLPAPERS.length; i++) {
      out.push({ idx: i, item: WALLPAPERS[i] });
    }
    return out;
  }

  function buildWallGrid() {
    var grid = $('wallGrid');
    if (!grid) return false;
    grid.innerHTML = '';
    wallVisibleList = getFilteredWallpapers();
    var wallFrag = document.createDocumentFragment();
    for (var vi = 0; vi < wallVisibleList.length; vi++) {
      var origIdx = wallVisibleList[vi].idx;
      var w = wallVisibleList[vi].item;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'wall-item';
      card.setAttribute('data-wall', String(vi));
      card.setAttribute('data-wall-orig', String(origIdx));
      card.setAttribute('aria-label', w.name);

      var thumbSrc = (w.id === 'customurl') ? sanitizeWallpaperUrl(prefs.customWallpaperUrl) : w.thumb;
      if (thumbSrc) {
        var img = document.createElement('img');
        img.className = 'wall-thumb';
        img.loading = 'eager';
        img.decoding = 'async';
        img.alt = '';
        img.src = thumbSrc;
        card.appendChild(img);
      } else {
        var oled = document.createElement('div');
        oled.className = 'wall-oled-card';
        oled.innerHTML = (w.id === 'customurl')
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
        card.appendChild(oled);
      }

      var check = document.createElement('span');
      check.className = 'wall-check';
      check.textContent = '\u2713 Active';
      card.appendChild(check);

      var meta = document.createElement('div');
      meta.className = 'wall-meta';
      var title = document.createElement('span');
      title.className = 'wall-title';
      title.textContent = w.name;
      var kind = document.createElement('span');
      kind.className = 'wall-kind';
      kind.textContent = (w.id === 'customurl') ? (thumbSrc ? 'Direct Link' : 'Set URL in Dashboard') : (w.id === 'custom' ? 'Uploaded Image' : (w.url ? 'Wallpaper' : 'Pure Black'));
      meta.appendChild(title);
      meta.appendChild(kind);
      card.appendChild(meta);

      wallFrag.appendChild(card);
    }
    grid.appendChild(wallFrag);
    wallFocusEl = null;
    wallActiveEl = null;
    wallModalBuilt = true;
    return true;
  }

  function wallRotateLabel(mins) {
    if (!mins) return 'Off';
    return mins >= 60 ? 'Every 1 hr' : ('Every ' + mins + ' min');
  }

  var wallFadeTimer = null;
  var wallFadeEndTimer = null;
  function pickRandomWallpaper() {
    if (covered || document.hidden || panelMode || wallModalOpen) return;
    var candidates = [];
    for (var i = 0; i < WALLPAPERS.length; i++) {
      if (WALLPAPERS[i].url && i !== prefs.wallpaper) candidates.push(i);
    }
    if (!candidates.length) return;
    var nextIdx = candidates[Math.floor(Math.random() * candidates.length)];
    var curtain = $('oledCurtain');
    clearTimeout(wallFadeTimer);
    clearTimeout(wallFadeEndTimer);
    if (curtain && effectiveTheme() !== 'oled') {
      curtain.classList.add('wall-fade');
      wallFadeTimer = setTimeout(function () {
        prefs.wallpaper = nextIdx;
        savePrefs();
        applyThemeAndWall(false);
        wallFadeEndTimer = setTimeout(function () {
          curtain.classList.remove('wall-fade');
        }, 140);
      }, 950);
    } else {
      prefs.wallpaper = nextIdx;
      savePrefs();
      applyThemeAndWall(false);
    }
  }

  function syncWallRotateTimer() {
    clearInterval(wallRotateTimer);
    wallRotateTimer = null;
    clearTimeout(idleDimTimer);
    idleDimTimer = null;
    clearTimeout(scenicTimer);
    scenicTimer = null;
    clearTimeout(scenicDelayTimer);
    scenicDelayTimer = null;
    if (prefs.wallRotateMin > 0 && !covered && !document.hidden) {
      wallRotateTimer = setInterval(pickRandomWallpaper, prefs.wallRotateMin * 60000);
    }
  }

  var wallSliderTrackW = 0;

  function cycleWallRotate(dir) {
    var idx = Math.max(0, WALL_ROTATE_INTERVALS.indexOf(prefs.wallRotateMin || 0));
    var step = dir === -1 ? -1 : 1;
    prefs.wallRotateMin = WALL_ROTATE_INTERVALS[(idx + step + WALL_ROTATE_INTERVALS.length) % WALL_ROTATE_INTERVALS.length];
    savePrefs();
    syncWallRotateTimer();
    resetIdleDimTimer();
    updateWallModalFocus();
    toast('Wallpaper Auto-Rotate: ' + wallRotateLabel(prefs.wallRotateMin));
  }

  function updateWallModalFocus() {
    var grid = $('wallGrid');
    if (!grid) return;
    var thumbEl = $('wallSliderThumb');
    if (thumbEl && !wallSliderTrackW && thumbEl.parentNode) {
      wallSliderTrackW = thumbEl.parentNode.clientWidth || 0;
    }
    var rotRow = $('wallRotateRow');
    if (rotRow) rotRow.classList.toggle('focus', wallRotateFocused);
    text($('wallRotatePill'), wallRotateLabel(prefs.wallRotateMin || 0));

    var rIdx = Math.max(0, WALL_ROTATE_INTERVALS.indexOf(prefs.wallRotateMin || 0));
    var rFrac = rIdx / (WALL_ROTATE_INTERVALS.length - 1);
    var fillEl = $('wallSliderFill');
    if (fillEl) fillEl.style.transform = 'scaleX(' + rFrac + ')';
    if (thumbEl) {
      thumbEl.style.transform = 'translate3d(' + Math.round(wallSliderTrackW * rFrac) + 'px, 0, 0)';
    }
    var stops = $('wallSliderStops') ? $('wallSliderStops').children : [];
    for (var i = 0; i < stops.length; i++) {
      stops[i].classList.toggle('active', i === rIdx);
    }

    var kids = grid.children;
    var f = wallRotateFocused ? null : (kids[wallModalIndex] || null);
    if (wallFocusEl !== f) {
      if (wallFocusEl) wallFocusEl.classList.remove('focus');
      if (f) f.classList.add('focus');
      wallFocusEl = f;
    }
    var activeVisIdx = -1;
    for (var v = 0; v < wallVisibleList.length; v++) {
      if (wallVisibleList[v].idx === prefs.wallpaper) { activeVisIdx = v; break; }
    }
    var a = activeVisIdx >= 0 ? (kids[activeVisIdx] || null) : null;
    if (wallActiveEl !== a) {
      if (wallActiveEl) wallActiveEl.classList.remove('active');
      if (a) a.classList.add('active');
      wallActiveEl = a;
    }
    if (f) {
      var targetScroll = f.offsetTop - Math.round((grid.clientHeight - f.offsetHeight) / 2);
      grid.scrollTop = Math.max(0, targetScroll);
    }
    var wp = WALLPAPERS[prefs.wallpaper] || WALLPAPERS[0];
    text($('wallActiveBadge'), wp.name);
  }

  function openWallModal() {
    buildWallGrid();
    wallModalIndex = 0;
    for (var v = 0; v < wallVisibleList.length; v++) {
      if (wallVisibleList[v].idx === prefs.wallpaper) { wallModalIndex = v; break; }
    }
    wallRotateFocused = false;
    wallModalOpen = true;
    pointerArmed = false;
    var m = $('wallModal');
    if (m) m.className = 'open';
    updateWallModalFocus();
  }

  function closeWallModal() {
    wallModalOpen = false;
    wallRotateFocused = false;
    wallFocusEl = null;
    wallActiveEl = null;
    wallModalBuilt = false;
    wallSliderTrackW = 0;
    var m = $('wallModal');
    if (m) m.className = '';
    var wg = $('wallGrid');
    if (wg) wg.innerHTML = '';
    blurActive();
  }

  function wallModalKey(k) {
    if (wallRotateFocused) {
      if (k === 37) cycleWallRotate(-1);
      else if (k === 39) cycleWallRotate(1);
      else if (k === 40) {
        wallRotateFocused = false;
        updateWallModalFocus();
      }
      return;
    }
    var idx = wallModalIndex;
    var max = Math.max(0, wallVisibleList.length - 1);
    var next = idx;
    if (k === 37) next = idx > 0 ? idx - 1 : 0;
    else if (k === 39) next = idx < max ? idx + 1 : max;
    else if (k === 38) {
      if (idx < 3) {
        wallRotateFocused = true;
        updateWallModalFocus();
        return;
      }
      next = idx - 3;
    } else if (k === 40) next = idx + 3 <= max ? idx + 3 : max;
    if (next !== idx) {
      wallModalIndex = next;
      updateWallModalFocus();
    }
  }

  function wallModalSelect(visIdx) {
    var entry = wallVisibleList[visIdx];
    if (!entry || !entry.item) return;
    prefs.wallpaper = entry.idx;
    savePrefs();
    applyThemeAndWall(false);
    buildControlsList();
    renderPanel();
    closeWallModal();
    toast('Wallpaper: ' + entry.item.name);
  }

  // ---- Timed Dark Mode 24-Hour Schedule Modal ----
  function renderNightModal() {
    var nm = prefs.nightMode || { enabled: false, start: 22, end: 7 };
    var st = nm.start | 0;
    var ed = nm.end | 0;
    var active = isNightActive();

    text($('nightStatusBadge'), !nm.enabled ? 'Off' : (active ? 'Active Now' : 'Scheduled'));
    text($('nightStartVal'), pad2(st) + ':00');
    text($('nightEndVal'), pad2(ed) + ':00');
    text($('nightStartPinLbl'), pad2(st) + ':00');
    text($('nightEndPinLbl'), pad2(ed) + ':00');

    var sw = $('nightEnabledSw');
    if (sw) sw.className = 'switch' + (nm.enabled ? ' on' : '');

    var shiftSw = $('oledShiftSw');
    if (shiftSw) shiftSw.className = 'switch' + (prefs.pixelShift ? ' on' : '');

    text($('oledIdleVal'), prefs.idleDimMin ? (prefs.idleDimMin + ' min') : 'Off');

    var startPct = (st / 24) * 100;
    var endPct = (ed / 24) * 100;
    var sp = $('nightStartPin');
    var ep = $('nightEndPin');
    if (sp) sp.style.left = startPct + '%';
    if (ep) ep.style.left = endPct + '%';

    var spanA = $('nightSpanA');
    var spanB = $('nightSpanB');
    if (spanA && spanB) {
      if (!nm.enabled) {
        spanA.className = 'night-span';
        spanB.className = 'night-span';
      } else if (st === ed) {
        spanA.style.left = '0%';
        spanA.style.width = '100%';
        spanA.className = 'night-span show';
        spanB.className = 'night-span';
      } else if (st < ed) {
        spanA.style.left = startPct + '%';
        spanA.style.width = (endPct - startPct) + '%';
        spanA.className = 'night-span show';
        spanB.className = 'night-span';
      } else {
        spanA.style.left = startPct + '%';
        spanA.style.width = (100 - startPct) + '%';
        spanA.className = 'night-span show';
        spanB.style.left = '0%';
        spanB.style.width = endPct + '%';
        spanB.className = 'night-span show';
      }
    }

    var nowMarker = $('nightNowMarker');
    if (nowMarker) {
      var d = new Date();
      var nowPct = ((d.getHours() + d.getMinutes() / 60) / 24) * 100;
      nowMarker.style.left = nowPct + '%';
    }

    var rows = $('nightControls') ? $('nightControls').children : [];
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.toggle('focus', i === nightModalRow);
    }
  }

  function openNightModal() {
    nightModalOpen = true;
    nightModalRow = 0;
    pointerArmed = false;
    renderNightModal();
    var m = $('nightModal');
    if (m) m.className = 'open';
  }

  function closeNightModal() {
    if (!nightModalOpen) return;
    nightModalOpen = false;
    var m = $('nightModal');
    if (m) m.className = '';
    if (panelMode) {
      buildControlsList();
      renderPanel();
    }
    blurActive();
  }

  function adjustNightHour(which, delta) {
    if (nightToggling) return;
    if (!prefs.nightMode) prefs.nightMode = { enabled: false, start: 22, end: 7 };
    if (which === 'start') {
      prefs.nightMode.start = (prefs.nightMode.start + delta + 24) % 24;
    } else {
      prefs.nightMode.end = (prefs.nightMode.end + delta + 24) % 24;
    }
    // Never auto-enable schedule when just adjusting hours!
    savePrefs();
    renderNightModal();
    if (prefs.nightMode.enabled) {
      requestAnimationFrame(function () {
        applyThemeAndWall(true, true);
      });
    }
  }

  function stepIdleDim(delta) {
    var idx = Math.max(0, IDLE_DIM_MINS.indexOf(prefs.idleDimMin || 0));
    var step = delta < 0 ? -1 : 1;
    prefs.idleDimMin = IDLE_DIM_MINS[(idx + step + IDLE_DIM_MINS.length) % IDLE_DIM_MINS.length];
    savePrefs();
    resetIdleDimTimer();
    renderNightModal();
    toast('Auto Idle Dim: ' + (prefs.idleDimMin ? (prefs.idleDimMin + ' min') : 'Off'));
  }

  function stepScenicMode(delta) {
    var idx = Math.max(0, SCENIC_MODE_SECS.indexOf(prefs.scenicModeSec || 0));
    var step = delta < 0 ? -1 : 1;
    prefs.scenicModeSec = SCENIC_MODE_SECS[(idx + step + SCENIC_MODE_SECS.length) % SCENIC_MODE_SECS.length];
    savePrefs();
    resetIdleDimTimer();
    renderNightModal();
    toast('Scenic Mode: ' + scenicModeLabel(prefs.scenicModeSec));
  }

  function updateNightModalFocus() {
    var rows = $('nightControls') ? $('nightControls').children : [];
    for (var i = 0; i < rows.length; i++) {
      rows[i].classList.toggle('focus', i === nightModalRow);
    }
  }

  function nightModalKey(k) {
    if (k === 38) {
      nightModalRow = Math.max(0, nightModalRow - 1);
      updateNightModalFocus();
    } else if (k === 40) {
      nightModalRow = Math.min(5, nightModalRow + 1);
      updateNightModalFocus();
    } else if (k === 37 || k === 39) {
      var delta = k === 37 ? -1 : 1;
      if (nightModalRow === 0 || nightModalRow === 3) {
        nightModalActivate();
      } else if (nightModalRow === 1) {
        adjustNightHour('start', delta);
      } else if (nightModalRow === 2) {
        adjustNightHour('end', delta);
      } else if (nightModalRow === 4) {
        stepIdleDim(delta);
      }
    }
  }

  function nightModalActivate() {
    if (nightToggling) return;
    if (!prefs.nightMode) prefs.nightMode = { enabled: false, start: 22, end: 7 };
    if (nightModalRow === 0) {
      nightToggling = true;
      prefs.nightMode.enabled = !prefs.nightMode.enabled;
      savePrefs();
      renderNightModal();
      requestAnimationFrame(function () {
        applyThemeAndWall(true, true);
        setTimeout(function () { nightToggling = false; }, 350);
      });
    } else if (nightModalRow === 1) {
      adjustNightHour('start', 1);
    } else if (nightModalRow === 2) {
      adjustNightHour('end', 1);
    } else if (nightModalRow === 3) {
      prefs.pixelShift = !prefs.pixelShift;
      if (!prefs.pixelShift) {
        var inner = $('stageInner');
        if (inner) inner.style.transform = '';
      }
      savePrefs();
      renderNightModal();
      toast('OLED Pixel Shift: ' + (prefs.pixelShift ? 'On' : 'Off'));
    } else if (nightModalRow === 4) {
      stepIdleDim(1);
    } else if (nightModalRow === 5) {
      closeNightModal();
      enterFrameMode();
    }
  }

  // ---- Scenic Mode Settings Pop-Out Modal (#scenicModal) ----
  var SCENIC_HIDE_MODES = ['none', 'lights', 'tabs', 'lights_tabs', 'all'];
  var SCENIC_ANIM_SPEEDS = ['slow', 'normal', 'fast', 'instant'];
  var SCENIC_WALL_MINS = [0, 1, 3, 5, 10, 15, 30];

  function scenicHideLabel(m) {
    if (m === 'lights') return 'Hide Lights';
    if (m === 'tabs') return 'Hide Tabs';
    if (m === 'lights_tabs') return 'Hide Lights & Tabs';
    if (m === 'all') return 'Hide All';
    return 'Keep All';
  }

  function scenicAnimLabel(sp) {
    if (sp === 'instant') return 'Instant';
    if (sp === 'fast') return 'Fast';
    if (sp === 'normal') return 'Normal';
    return 'Slow';
  }

  function applyScenicStyles() {
    var st = $('dynamicScenicStyle');
    if (!st && document.head) {
      st = document.createElement('style');
      st.id = 'dynamicScenicStyle';
      document.head.appendChild(st);
    }
    if (!st) return;

    var hOp = (typeof prefs.scenicHeaderOpacity === 'number' ? prefs.scenicHeaderOpacity : 20) / 100;
    var dOp = (typeof prefs.scenicDockOpacity === 'number' ? prefs.scenicDockOpacity : 20) / 100;
    var sp = prefs.scenicAnimSpeed || 'slow';
    var fadeDur = sp === 'instant' ? '0s' : (sp === 'fast' ? '0.9s' : (sp === 'normal' ? '2.2s' : '5s'));
    var moveDur = sp === 'instant' ? '0s' : (sp === 'fast' ? '0.5s' : (sp === 'normal' ? '1.2s' : '2.5s'));
    var wMove = sp === 'instant' ? '0s' : (sp === 'fast' ? '0.22s' : (sp === 'normal' ? '0.4s' : '0.55s'));
    var wFade = sp === 'instant' ? '0s' : (sp === 'fast' ? '0.32s' : (sp === 'normal' ? '0.6s' : '0.95s'));
    var wDelay = sp === 'instant' ? '0s' : (sp === 'fast' ? '0.08s' : (sp === 'normal' ? '0.2s' : '0.38s'));
    var ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

    var css = '';
    css += 'body.scenic-mode header { opacity: ' + hOp + ' !important; transition: opacity ' + fadeDur + ' ' + ease + '; }\n';
    css += 'body.scenic-mode #dockTray, body.scenic-mode #gridClip { opacity: ' + dOp + ' !important; transition: transform ' + moveDur + ' ' + ease + ', opacity ' + fadeDur + ' ' + ease + '; }\n';
    css += 'body.scenic-mode #hero, body.scenic-mode #haSubDock, body.scenic-mode #metricsWidget, body.scenic-mode #arrangeBar, body.scenic-mode footer, body.scenic-mode #grid > .tile:nth-child(n+7), body.scenic-mode #wallShade { transition: opacity ' + fadeDur + ' ' + ease + '; }\n';
    css += 'body.scenic-waking #dockTray, body.scenic-waking #gridClip { transition: transform ' + wMove + ' ' + ease + ' 0s, opacity ' + wFade + ' ' + ease + ' ' + wDelay + '; }\n';
    css += 'body.scenic-waking header, body.scenic-waking #hero, body.scenic-waking #haSubDock, body.scenic-waking #metricsWidget, body.scenic-waking footer, body.scenic-waking #wallShade, body.scenic-waking #grid > .tile:nth-child(n+7) { transition: opacity ' + wFade + ' ' + ease + ' ' + wDelay + '; }\n';

    var hm = prefs.scenicHideHeader || 'none';
    if (hm === 'lights' || hm === 'lights_tabs' || hm === 'all') {
      css += 'body.scenic-mode #haBtn, body.scenic-mode #haRightBtn { opacity: 0 !important; pointer-events: none !important; }\n';
    }
    if (hm === 'tabs' || hm === 'lights_tabs' || hm === 'all') {
      css += 'body.scenic-mode #tabs { opacity: 0 !important; pointer-events: none !important; }\n';
    }
    if (hm === 'all') {
      css += 'body.scenic-mode #statusPill { opacity: 0 !important; pointer-events: none !important; }\n';
    }
    if (prefs.scenicHideDate) {
      css += 'body.scenic-mode #dateLabel { display: none !important; }\n';
    }
    if (prefs.scenicHideClock) {
      css += 'body.scenic-mode #clock { display: none !important; }\n';
    }
    if (prefs.scenicHideWeather) {
      css += 'body.scenic-mode #weather, body.scenic-mode #statusSep { display: none !important; }\n';
    }
    st.textContent = css;
  }

  function getScenicItems() {
    var hOp = (typeof prefs.scenicHeaderOpacity === 'number' ? prefs.scenicHeaderOpacity : 20);
    var dOp = (typeof prefs.scenicDockOpacity === 'number' ? prefs.scenicDockOpacity : 20);
    var cyc = prefs.scenicWallRotateMin || 0;
    return [
      { id: 'delay', title: 'Auto-Enter Delay', desc: 'Idle time before Scenic Mode starts', pill: scenicModeLabel(prefs.scenicModeSec || 0) },
      { id: 'headerOpacity', title: 'Top Bar Opacity', desc: 'Opacity of header bars in Scenic Mode', pill: hOp + '%' },
      { id: 'hideHeader', title: 'Top Bar Elements', desc: 'Hide Lights button, middle tabs, or entire header', pill: scenicHideLabel(prefs.scenicHideHeader || 'none') },
      { id: 'hideDate', title: 'Hide Date in Scenic', desc: 'Temporarily hide date in status bar', toggle: !!prefs.scenicHideDate },
      { id: 'hideClock', title: 'Hide Clock in Scenic', desc: 'Temporarily hide clock in status bar', toggle: !!prefs.scenicHideClock },
      { id: 'hideWeather', title: 'Hide Weather in Scenic', desc: 'Temporarily hide weather in status bar', toggle: !!prefs.scenicHideWeather },
      { id: 'dockOpacity', title: 'Dock & Tiles Opacity', desc: 'Combined opacity of dock tray and tiles', pill: dOp + '%' },
      { id: 'animSpeed', title: 'Animation Speed', desc: 'Scenic enter & wake transition speed', pill: scenicAnimLabel(prefs.scenicAnimSpeed || 'slow') },
      { id: 'wallCycle', title: 'Scenic Background Cycle', desc: 'Cycle wallpapers in Scenic only (restores on input)', pill: cyc ? ('Every ' + cyc + 'm') : 'Off' },
      { id: 'keepTopShelf', title: 'Top Shelf in Scenic', desc: 'Keep Jellyfin Top Shelf active during Scenic Mode', toggle: !!prefs.scenicKeepTopShelf },
      { id: 'enterNow', title: 'Enter Scenic Mode Now', desc: 'Preview Scenic Mode with these settings', pill: 'Enter \u203A', action: true }
    ];
  }

  function renderScenicModal() {
    var box = $('scenicList');
    if (!box) return;
    var prevScroll = box.scrollTop;
    var items = getScenicItems();
    scenicModalIdx = Math.max(0, Math.min(scenicModalIdx, items.length - 1));
    text($('scenicStatusBadge'), scenicModeLabel(prefs.scenicModeSec || 0));
    var frag = document.createDocumentFragment();
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scenic-row' + (it.action ? ' action-row' : '') + (i === scenicModalIdx ? ' focus' : '');
      btn.setAttribute('data-scenic', String(i));
      var rightHtml = (typeof it.toggle === 'boolean')
        ? '<span class="switch' + (it.toggle ? ' on' : '') + '"></span>'
        : '<span class="setting-pill">' + esc(it.pill) + '</span>';
      btn.innerHTML = '<span>' + esc(it.title) + '<small>' + esc(it.desc) + '</small></span>' + rightHtml;
      frag.appendChild(btn);
    }
    box.innerHTML = '';
    box.appendChild(frag);
    box.scrollTop = prevScroll;
    var cur = box.children[scenicModalIdx];
    if (cur) {
      if (scenicModalIdx === 0) {
        box.scrollTop = 0;
      } else {
        var top = cur.offsetTop;
        var bot = top + cur.offsetHeight;
        if (top < box.scrollTop + 8) box.scrollTop = Math.max(0, top - 8);
        else if (bot > box.scrollTop + box.clientHeight - 8) box.scrollTop = Math.max(0, bot - box.clientHeight + 8);
      }
    }
  }

  function openScenicModal() {
    scenicModalIdx = 0;
    scenicModalOpen = true;
    pointerArmed = false;
    renderScenicModal();
    var m = $('scenicModal');
    if (m) m.className = 'open';
  }

  function closeScenicModal() {
    if (!scenicModalOpen) return;
    scenicModalOpen = false;
    var m = $('scenicModal');
    if (m) m.className = '';
    var box = $('scenicList');
    if (box) box.innerHTML = '';
    if (panelMode) {
      buildControlsList();
      renderPanel();
    }
    blurActive();
  }

  function scenicModalKey(k) {
    var items = getScenicItems();
    if (k === 38) {
      scenicModalIdx = Math.max(0, scenicModalIdx - 1);
      renderScenicModal();
    } else if (k === 40) {
      scenicModalIdx = Math.min(items.length - 1, scenicModalIdx + 1);
      renderScenicModal();
    } else if (k === 37 || k === 39) {
      scenicModalActivate(k === 37 ? -1 : 1, true);
    }
  }

  function scenicModalActivate(stepDir, fromArrow) {
    var items = getScenicItems();
    var it = items[scenicModalIdx];
    if (!it) return;
    var dir = stepDir === -1 ? -1 : 1;
    if (it.id === 'delay') {
      var idx = Math.max(0, SCENIC_MODE_SECS.indexOf(prefs.scenicModeSec || 0));
      prefs.scenicModeSec = SCENIC_MODE_SECS[(idx + dir + SCENIC_MODE_SECS.length) % SCENIC_MODE_SECS.length];
      resetIdleDimTimer();
    } else if (it.id === 'headerOpacity') {
      var curH = typeof prefs.scenicHeaderOpacity === 'number' ? prefs.scenicHeaderOpacity : 20;
      prefs.scenicHeaderOpacity = Math.max(0, Math.min(100, curH + dir * 10));
      applyScenicStyles();
    } else if (it.id === 'hideHeader') {
      var hi = Math.max(0, SCENIC_HIDE_MODES.indexOf(prefs.scenicHideHeader || 'none'));
      prefs.scenicHideHeader = SCENIC_HIDE_MODES[(hi + dir + SCENIC_HIDE_MODES.length) % SCENIC_HIDE_MODES.length];
      applyScenicStyles();
    } else if (it.id === 'hideDate') {
      prefs.scenicHideDate = !prefs.scenicHideDate;
      applyScenicStyles();
    } else if (it.id === 'hideClock') {
      prefs.scenicHideClock = !prefs.scenicHideClock;
      applyScenicStyles();
    } else if (it.id === 'hideWeather') {
      prefs.scenicHideWeather = !prefs.scenicHideWeather;
      applyScenicStyles();
    } else if (it.id === 'keepTopShelf') {
      prefs.scenicKeepTopShelf = !prefs.scenicKeepTopShelf;
    } else if (it.id === 'dockOpacity') {
      var curD = typeof prefs.scenicDockOpacity === 'number' ? prefs.scenicDockOpacity : 20;
      prefs.scenicDockOpacity = Math.max(0, Math.min(100, curD + dir * 10));
      applyScenicStyles();
    } else if (it.id === 'animSpeed') {
      var si = Math.max(0, SCENIC_ANIM_SPEEDS.indexOf(prefs.scenicAnimSpeed || 'slow'));
      prefs.scenicAnimSpeed = SCENIC_ANIM_SPEEDS[(si + dir + SCENIC_ANIM_SPEEDS.length) % SCENIC_ANIM_SPEEDS.length];
      applyScenicStyles();
    } else if (it.id === 'wallCycle') {
      var wi = Math.max(0, SCENIC_WALL_MINS.indexOf(prefs.scenicWallRotateMin || 0));
      prefs.scenicWallRotateMin = SCENIC_WALL_MINS[(wi + dir + SCENIC_WALL_MINS.length) % SCENIC_WALL_MINS.length];
    } else if (it.id === 'enterNow') {
      if (fromArrow) return;
      closeScenicModal();
      closePanel();
      enterScenicMode();
      return;
    }
    savePrefs();
    renderScenicModal();
  }

  // ---- Hold-OK app & input rearrange ----
  function findViewIndexById(id) {
    for (var i = 0; i < view.length; i++) {
      if ((view[i].kind === 'app' || view[i].kind === 'input' || view[i].kind === 'ha' || view[i].kind === 'utility' || view[i].kind === 'channel') && view[i].id === id) return i;
    }
    return -1;
  }

  function appTitleById(id) {
    for (var i = 0; i < allApps.length; i++) if (allApps[i].id === id) return allApps[i].title;
    for (var i = 0; i < allInputs.length; i++) if (allInputs[i].id === id) return allInputs[i].title;
    for (var i = 0; i < allChannels.length; i++) if (allChannels[i].id === id) return allChannels[i].title;
    for (var i = 0; i < haEntities.length; i++) if (haEntities[i].id === id) return haEntities[i].name || haEntities[i].id;
    if (id === 'settings') return 'Control Center';
    if (id === 'lghome') return 'LG Home';
    return '';
  }

  function setArrangeBar(show, msg) {
    var bar = $('arrangeBar');
    if (!bar) return;
    if (show) {
      text(bar, msg);
      bar.className = 'glass-surface show';
    } else {
      bar.className = 'glass-surface';
    }
  }

  function focusAppInView(id) {
    makeView(false);
    var ni = findViewIndexById(id);
    if (ni >= 0) {
      index = ni;
      lastGrid = ni;
    }
    updateFocus(false);
  }

  function startArrangeMode(itemId, kind) {
    if (!itemId || (tab !== 0 && tab !== 1 && tab !== 2)) return;
    if (tab === 0) {
      arrangeKind = 'app';
      arrangeOriginOrder = prefs.appOrder.slice();
      var seen = Object.create(null);
      var out = [];
      for (var i = 0; i < view.length; i++) {
        var vid = view[i] && view[i].id;
        if (vid && !seen[vid]) { seen[vid] = true; out.push(vid); }
      }
      for (var i = 0; i < prefs.appOrder.length; i++) {
        var pid = prefs.appOrder[i];
        if (pid && !seen[pid]) { seen[pid] = true; out.push(pid); }
      }
      var appIds = getOrderedApps().map(function (a) { return a.id; });
      for (var i = 0; i < appIds.length; i++) {
        if (!seen[appIds[i]]) { seen[appIds[i]] = true; out.push(appIds[i]); }
      }
      prefs.appOrder = out;
    } else if (kind === 'input' || kind === 'utility' || kind === 'channel' || tab === 2) {
      arrangeKind = 'input';
      arrangeOriginOrder = prefs.inputOrder.slice();
      var homeDash = arrFind(allApps, function (a) {
        var id = String(a.id || '').toLowerCase();
        var t = String(a.title || '').toLowerCase();
        return id === 'com.webos.app.homeconnect' || a.brand === 'home' || t.indexOf('home dashboard') !== -1;
      });
      var baseIds = allInputs.map(function (d) { return d.id; })
        .concat(homeDash ? [homeDash.id] : [])
        .concat(['settings', 'lghome'])
        .concat(allChannels.slice(0, 24).map(function (c) { return c.id; }));
      var seen = Object.create(null);
      var out = [];
      for (var i = 0; i < prefs.inputOrder.length; i++) {
        var id = prefs.inputOrder[i];
        if (baseIds.indexOf(id) !== -1 && !seen[id]) { seen[id] = true; out.push(id); }
      }
      for (var i = 0; i < baseIds.length; i++) {
        if (!seen[baseIds[i]]) out.push(baseIds[i]);
      }
      prefs.inputOrder = out;
    } else if (kind === 'ha') {
      arrangeKind = 'ha';
      arrangeOriginOrder = prefs.haOrder.slice();
      prefs.haOrder = getOrderedHaEntities().map(function (e) { return e.id; });
    } else {
      arrangeKind = 'app';
      arrangeOriginOrder = prefs.appOrder.slice();
      var baseIds = getOrderedApps().map(function (a) { return a.id; });
      var seen = Object.create(null);
      var out = [];
      for (var i = 0; i < prefs.appOrder.length; i++) {
        var pid = prefs.appOrder[i];
        if (pid && !seen[pid]) { seen[pid] = true; out.push(pid); }
      }
      for (var i = 0; i < baseIds.length; i++) {
        if (!seen[baseIds[i]]) { seen[baseIds[i]] = true; out.push(baseIds[i]); }
      }
      prefs.appOrder = out;
    }
    arrangeAppId = itemId;
    arrangeMode = true;
    setArrangeBar(true, 'Moving ' + appTitleById(itemId) + '  \u00B7  \u2191\u2193\u2190\u2192  \u00B7  OK Place  \u00B7  \u21B5 Cancel');
    focusAppInView(itemId);
    sound('select');
  }

  function isArrangeTarget(item) {
    if (!item) return false;
    if (tab === 0 && arrangeKind === 'app') return item.kind === 'app' || item.kind === 'input' || item.kind === 'utility' || item.kind === 'ha';
    if (arrangeKind === 'input') return item.kind === 'input' || item.kind === 'utility' || item.kind === 'channel' || (tab === 2 && item.kind === 'app');
    return item.kind === arrangeKind;
  }

  function bestInRow(r, col) {
    var start = r * 6;
    var end = Math.min(view.length, start + 6);
    var best = -1;
    var bestDist = 99;
    for (var i = start; i < end; i++) {
      if (!isArrangeTarget(view[i])) continue;
      var dist = Math.abs((i - start) - col);
      if (dist < bestDist) { bestDist = dist; best = i; }
    }
    return best;
  }

  function moveArrange(k) {
    if (!arrangeMode || !view.length) return;
    if (!view[index] || view[index].id !== arrangeAppId) {
      var si = findViewIndexById(arrangeAppId);
      if (si < 0) return;
      index = si;
    }
    var order = arrangeKind === 'input' ? prefs.inputOrder : (arrangeKind === 'ha' ? prefs.haOrder : prefs.appOrder);
    var fromIdx = order.indexOf(arrangeAppId);
    if (fromIdx < 0) return;

    var targetId = '';

    if (tab === 2 && inputSections.length) {
      var curSec = null;
      for (var s = 0; s < inputSections.length; s++) {
        var sec = inputSections[s];
        if (index >= sec.start && index < sec.start + sec.count) { curSec = sec; break; }
      }
      if (!curSec) return;
      var secEnd = curSec.start + curSec.count;
      var rel = index - curSec.start;
      var sRow = Math.floor(rel / 6);
      var sCol = rel % 6;
      var sRows = Math.ceil(curSec.count / 6);
      if (k === 37) {
        if (index - 1 >= curSec.start) targetId = view[index - 1].id;
      } else if (k === 39) {
        if (index + 1 < secEnd) targetId = view[index + 1].id;
      } else if (k === 38) {
        if (sRow > 0) {
          var ti = Math.min(secEnd - 1, curSec.start + (sRow - 1) * 6 + sCol);
          if (ti >= curSec.start) targetId = view[ti].id;
        }
      } else if (k === 40) {
        if (sRow + 1 < sRows) {
          var ti = Math.min(secEnd - 1, curSec.start + (sRow + 1) * 6 + sCol);
          if (ti < secEnd) targetId = view[ti].id;
        }
      }
    } else {
      var row = Math.floor(index / 6);
      var col = index % 6;
      var rows = Math.ceil(view.length / 6);

      if (k === 37) {
        for (var i = index - 1; i >= 0; i--) {
          if (isArrangeTarget(view[i])) { targetId = view[i].id; break; }
        }
      } else if (k === 39) {
        for (var i = index + 1; i < view.length; i++) {
          if (isArrangeTarget(view[i])) { targetId = view[i].id; break; }
        }
      } else if (k === 38) {
        for (var r = row - 1; r >= 0; r--) {
          var bi = bestInRow(r, col);
          if (bi >= 0) { targetId = view[bi].id; break; }
        }
      } else if (k === 40) {
        for (var r = row + 1; r < rows; r++) {
          var bi = bestInRow(r, col);
          if (bi >= 0) { targetId = view[bi].id; break; }
        }
      }
    }

    if (!targetId || targetId === arrangeAppId) return;
    var toIdx = order.indexOf(targetId);
    if (toIdx < 0) return;
    order.splice(fromIdx, 1);
    order.splice(toIdx, 0, arrangeAppId);

    focusAppInView(arrangeAppId);
    sound('move');
  }

  function commitArrangeMode() {
    if (!arrangeMode) return;
    var id = arrangeAppId;
    arrangeMode = false;
    setArrangeBar(false);
    savePrefs();
    focusAppInView(id);
    heroKey = '';
    if (view[index]) scheduleHero(view[index], true);
    toast('Saved position for ' + appTitleById(id));
    arrangeAppId = '';
    arrangeOriginOrder = [];
  }

  function cancelArrangeMode() {
    if (!arrangeMode) return;
    var id = arrangeAppId;
    arrangeMode = false;
    if (arrangeKind === 'input') prefs.inputOrder = arrangeOriginOrder.slice();
    else if (arrangeKind === 'ha') prefs.haOrder = arrangeOriginOrder.slice();
    else prefs.appOrder = arrangeOriginOrder.slice();
    setArrangeBar(false);
    focusAppInView(id);
    heroKey = '';
    if (view[index]) scheduleHero(view[index], true);
    toast('Move cancelled');
    arrangeAppId = '';
    arrangeOriginOrder = [];
  }

  function cancelHold() {
    clearTimeout(okTimer);
    clearTimeout(holdHintTimer);
    clearTimeout(variantTimer);
    clearTimeout(haHoldHintTimer);
    clearTimeout(haHoldTimer1);
    clearTimeout(haHoldTimer2);
    okTimer = null;
    holdHintTimer = null;
    variantTimer = null;
    haHoldHintTimer = null;
    haHoldTimer1 = null;
    haHoldTimer2 = null;
    okHoldStartTime = 0;
    if (pressedEl) { pressedEl.classList.remove('pressed'); pressedEl = null; }
    if (holdEl) {
      holdEl.classList.remove('holding', 'charge-long', 'charge-ha', 'ready-shake', 'red-charge', 'charging', 'color-ready');
      holdEl = null;
    }
    detachChargeSvg();
  }

  function bumpControlBtn() {
    var btn = $('controlBtn');
    if (!btn) return;
    clearTimeout(ctrlBumpTimer);
    btn.classList.remove('bump');
    void btn.offsetWidth;
    btn.classList.add('bump');
    ctrlBumpTimer = setTimeout(function () {
      btn.classList.remove('bump');
    }, 260);
  }

  function moveInputsGrid(k) {
    var secIdx = 0;
    for (var s = 0; s < inputSections.length; s++) {
      var sec = inputSections[s];
      if (index >= sec.start && index < sec.start + sec.count) { secIdx = s; break; }
    }
    var sec = inputSections[secIdx];
    var local = index - sec.start;
    var row = Math.floor(local / 6);
    var col = local % 6;
    var rows = Math.ceil(sec.count / 6);

    if (k === 37) {
      if (index > 0) index--;
    } else if (k === 39) {
      if (index < view.length - 1) index++;
    } else if (k === 38) {
      if (row > 0) {
        index -= 6;
      } else if (secIdx > 0) {
        var prev = inputSections[secIdx - 1];
        var prevRows = Math.ceil(prev.count / 6);
        var lastRowStart = prev.start + (prevRows - 1) * 6;
        index = Math.min(prev.start + prev.count - 1, lastRowStart + col);
      } else {
        zone = 'nav';
        nav = navIdxForTab(tab);
      }
    } else if (k === 40) {
      if (row < rows - 1) {
        index = Math.min(sec.start + sec.count - 1, index + 6);
      } else if (secIdx < inputSections.length - 1) {
        var next = inputSections[secIdx + 1];
        index = Math.min(next.start + next.count - 1, next.start + col);
      }
    }
    lastGrid = index;
    updateFocus(false);
    sound('move');
  }

  function move(k) {
    if (sleepDimActive) {
      sleepDimActive = false;
      if ($('sleepDim')) $('sleepDim').className = '';
      syncMetricsWidget();
      if (prefs.haMode === 'tiles' || prefs.haMode === 'dock') fetchHaEntities();
      return;
    }
    if (tileVisualsModalOpen) { tileVisualsKey(k); sound('move'); return; }
    if (unmergeModalOpen) { unmergeModalKey(k); sound('move'); return; }
    if (themeModalOpen) { themeModalKey(k); sound('move'); return; }
    if (statusBarModalOpen) { statusBarModalKey(k); sound('move'); return; }
    if (topShelfUsersModalOpen) { topShelfUsersModalKey(k); sound('move'); return; }
    if (topShelfModalOpen) { topShelfModalKey(k); sound('move'); return; }
    if (hideAppsModalOpen) { hideAppsModalKey(k); sound('move'); return; }
    if (svgModalOpen) { svgModalKey(k); sound('move'); return; }
    if (svgModalOpen) {
      var sEl = findAttr(e.target, 'data-svgidx');
      if (sEl) {
        svgFocusSide = 0;
        svgModalIdx = +sEl.getAttribute('data-svgidx');
        svgDraftObj = null;
        svgDraftSeed = 0;
        var sItems = getSvgModalItems();
        svgSymIdx = sItems[svgModalIdx] ? matchDefaultSymbolIdx(sItems[svgModalIdx]) : 0;
        renderSvgModal();
      } else if (e.target === $('svgSymBtn')) {
        svgFocusSide = 1; svgActIdx = 0; svgModalActivate();
      } else if (e.target === $('svgGenBtn')) {
        svgFocusSide = 1; svgActIdx = 1; svgModalActivate();
      } else if (e.target === $('svgApplyBtn')) {
        svgFocusSide = 1; svgActIdx = 2; svgModalActivate();
      } else if (e.target === $('svgResetBtn')) {
        svgFocusSide = 1; svgActIdx = 3; svgModalActivate();
      } else if (e.target === $('svgModal')) {
        closeSvgModal();
      }
      return;
    }

    if (hideHaModalOpen) { hideHaModalKey(k); sound('move'); return; }
    if (mergeModalOpen) { mergeModalKey(k); sound('move'); return; }
    if (advModalOpen) { advModalKey(k); sound('move'); return; }
    if (colorModalOpen) { colorModalKey(k); sound('move'); return; }
    if (haModeModalOpen) { haModeModalKey(k); sound('move'); return; }
    if (widgetsModalOpen) { widgetsModalKey(k); sound('move'); return; }
    if (mediaModalOpen) { mediaModalKey(k); sound('move'); return; }
    if (metricsModalOpen) { metricsModalKey(k); sound('move'); return; }
    if (variantModalOpen) { variantModalKey(k); sound('move'); return; }
    if (inputColorModalOpen) { inputColorModalKey(k); sound('move'); return; }
    if (scenicModalOpen) { scenicModalKey(k); sound('move'); return; }
    if (nightModalOpen) { nightModalKey(k); sound('move'); return; }
    if (wallModalOpen) { wallModalKey(k); sound('move'); return; }
    if (haDrawerOpen) { haDrawerKey(k); sound('move'); return; }
    if (arrangeMode) { moveArrange(k); return; }
    if (searchOpen) { searchMove(k); sound('move'); return; }
    if (panelMode) { panelKey(k); sound('move'); return; }

    if (zone === 'hadock') {
      if (haSubArrangeMode) {
        if (k === 37) moveHaSubArrange(-1);
        else if (k === 39) moveHaSubArrange(1);
        return;
      }
      var subItems = getOrderedHaEntities().slice(0, 8);
      if (k === 37) {
        haSubIndex = Math.max(0, haSubIndex - 1);
      } else if (k === 39) {
        haSubIndex = Math.min(Math.max(0, subItems.length - 1), haSubIndex + 1);
      } else if (k === 38) {
        zone = 'grid';
        index = Math.min(5, Math.max(0, lastGrid));
      } else if (k === 40 && view.length > 6) {
        zone = 'grid';
        index = Math.min(view.length - 1, 6 + Math.min(5, haSubIndex));
        lastGrid = index;
      }
      updateFocus(false);
      updateHaSubFocus();
      sound('move');
      return;
    }

    if (zone === 'hadock' && haSubArrangeMode) {
      cancelHaSubArrange();
      sound('back');
      return;
    }
    if (zone === 'media') {
      if (k === 37) {
        if (mediaFocusIdx > 0) {
          mediaFocusIdx--;
          updateMediaWidgetFocus();
          sound('move');
          return;
        }
        zone = 'nav';
        nav = 0;
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      if (k === 39) {
        if (mediaFocusIdx < 2) {
          mediaFocusIdx++;
          updateMediaWidgetFocus();
          sound('move');
          return;
        }
        zone = 'nav';
        nav = 1;
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      if (k === 40) {
        zone = 'grid';
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      return;
    }

    if (zone === 'nav') {
      var haMode = prefs.haMode || 'left';
      var vis = getVisibleTabs();
      var maxTabNav = vis.length;
      if (k === 37) {
        if (nav === 1) {
          if ($('statusMedia') && $('statusMedia').classList.contains('visible')) {
            zone = 'media';
            mediaFocusIdx = 2;
            updateMediaWidgetFocus();
            updateFocus(false);
            sound('move');
            return;
          }
          if (haMode === 'left') {
            triggerHaBar();
            sound('move');
            return;
          }
          // When Lights is right/tiles/dock/off, stay at Home (1)
          return;
        }
        if (nav === CTRL_NAV) {
          nav = (haMode === 'right') ? 0 : maxTabNav;
        } else if (haMode === 'right' && nav === 0) {
          nav = maxTabNav;
        } else {
          nav = Math.max(haMode === 'left' ? 0 : 1, nav - 1);
        }
      } else if (k === 39) {
        if (nav === CTRL_NAV) {
          bumpControlBtn();
          sound('move');
          return;
        }
        if (haMode === 'right' && nav === maxTabNav) {
          nav = 0; // Right-side Lights button
        } else if (haMode === 'right' && nav === 0) {
          nav = CTRL_NAV; // Control Center
        } else if (nav === maxTabNav) {
          nav = CTRL_NAV;
        } else {
          nav++;
        }
      } else if (k === 38) {
        if (nav === CTRL_NAV) {
          bumpControlBtn();
          sound('move');
          return;
        }
      } else if (k === 40) {
        clearTimeout(navAutoSwitchTimer);
        navAutoSwitchTimer = null;
        var curEntry = (nav >= 1 && nav <= maxTabNav) ? vis[nav - 1] : null;
        if (curEntry && curEntry.tabId !== tab && curEntry.tabId !== 3) {
          zone = 'grid';
          changeTab(curEntry.tabId);
          sound('move');
          return;
        } else if (view.length) {
          zone = 'grid';
          index = Math.min(lastGrid, view.length - 1);
        }
      }
      updateFocus(false);
      sound('move');
      return;
    }

    if (zone === 'media') {
      if (dx < 0) {
        if (mediaFocusIdx > 0) {
          mediaFocusIdx--;
          updateMediaWidgetFocus();
          return true;
        }
        zone = 'nav';
        nav = 0;
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dx > 0) {
        if (mediaFocusIdx < 2) {
          mediaFocusIdx++;
          updateMediaWidgetFocus();
          return true;
        }
        zone = 'nav';
        nav = 1;
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dy < 0) {
        zone = 'nav';
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dy > 0) {
        zone = 'grid';
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      return false;
    }

    if (zone === 'hero') {
      if (k === 40) {
        zone = 'grid';
        heroFocusIdx = 0;
      } else if (k === 38) {
        zone = 'nav';
        nav = navIdxForTab(tab);
        heroFocusIdx = 0;
      } else if (k === 37) {
        if (heroFocusIdx === 1) {
          var nowTs = Date.now();
          if (nowTs - jfLastLeftTs < 350) {
            heroFocusIdx = 0;
            jfLastLeftTs = 0;
          } else {
            jfLastLeftTs = nowTs;
            cycleJfShelf(-1);
          }
        }
      } else if (k === 39) {
        if (heroFocusIdx === 0) {
          heroFocusIdx = 1;
        } else {
          cycleJfShelf(1);
        }
      }
      updateFocus(false);
      sound('move');
      return;
    }

    if (!view.length) return;
    if (tab === 2 && inputSections.length) {
      moveInputsGrid(k);
      return;
    }

    lastGrid = index;
    var rows = Math.ceil(view.length / 6);
    var row = Math.floor(index / 6);

    if (k === 38) {
      if (row === 0) {
        if (jfShelfActive && jfShelfItem) {
          zone = 'hero';
        } else {
          zone = 'nav';
          nav = navIdxForTab(tab);
        }
      } else {
        index -= 6;
      }
    } else if (k === 40) {
      if (tab === 0 && row === 0 && prefs.haMode === 'dock' && haEntities.length > 0) {
        zone = 'hadock';
        var subCount = Math.min(8, haEntities.length);
        haSubIndex = Math.min(subCount - 1, index);
        updateFocus(false);
        updateHaSubFocus();
        fetchHaEntities();
        sound('move');
        return;
      }
      if (row < rows - 1) index = Math.min(view.length - 1, index + 6);
    } else if (k === 37) {
      index = Math.max(0, index - 1);
    } else if (k === 39) {
      index = Math.min(view.length - 1, index + 1);
    }
    lastGrid = index;
    updateFocus(false);
    sound('move');
  }

  function activate() {
    if (sleepDimActive) {
      sleepDimActive = false;
      if ($('sleepDim')) $('sleepDim').className = '';
      syncMetricsWidget();
      if (prefs.haMode === 'tiles' || prefs.haMode === 'dock') fetchHaEntities();
      return;
    }
    if (tileVisualsModalOpen) { tileVisualsActivate(); sound('select'); return; }
    if (statusBarModalOpen) { statusBarModalActivate(1); sound('select'); return; }
    if (topShelfUsersModalOpen) { topShelfUsersModalActivate(); sound('select'); return; }
    if (topShelfModalOpen) { topShelfModalActivate(1); sound('select'); return; }
    if (unmergeModalOpen) { unmergeModalActivate(); sound('select'); return; }
    if (themeModalOpen) { themeModalActivate(); sound('select'); return; }
    if (hideAppsModalOpen) { hideAppsModalActivate(); sound('select'); return; }
    if (svgModalOpen) { svgModalActivate(); sound('select'); return; }
    if (svgModalOpen) {
      var sEl = findAttr(e.target, 'data-svgidx');
      if (sEl) {
        svgFocusSide = 0;
        svgModalIdx = +sEl.getAttribute('data-svgidx');
        svgDraftObj = null;
        svgDraftSeed = 0;
        var sItems = getSvgModalItems();
        svgSymIdx = sItems[svgModalIdx] ? matchDefaultSymbolIdx(sItems[svgModalIdx]) : 0;
        renderSvgModal();
      } else if (e.target === $('svgSymBtn')) {
        svgFocusSide = 1; svgActIdx = 0; svgModalActivate();
      } else if (e.target === $('svgGenBtn')) {
        svgFocusSide = 1; svgActIdx = 1; svgModalActivate();
      } else if (e.target === $('svgApplyBtn')) {
        svgFocusSide = 1; svgActIdx = 2; svgModalActivate();
      } else if (e.target === $('svgResetBtn')) {
        svgFocusSide = 1; svgActIdx = 3; svgModalActivate();
      } else if (e.target === $('svgModal')) {
        closeSvgModal();
      }
      return;
    }

    if (hideHaModalOpen) { hideHaModalActivate(); sound('select'); return; }
    if (mergeModalOpen) { mergeModalActivate(); sound('select'); return; }
    if (advModalOpen) { advModalActivate(); sound('select'); return; }
    if (colorModalOpen) { colorModalActivate(); sound('select'); return; }
    if (haModeModalOpen) { haModeModalActivate(); sound('select'); return; }
    if (widgetsModalOpen) { widgetsModalActivate(); sound('select'); return; }
    if (mediaModalOpen) { mediaModalActivate(); sound('select'); return; }
    if (metricsModalOpen) { metricsModalActivate(); sound('select'); return; }
    if (zone === 'media') {
      var cmds = ['previous', 'play_pause', 'next'];
      mediaWidgetAct(cmds[mediaFocusIdx] || 'play_pause');
      sound('select');
      return;
    }
    if (variantModalOpen) { variantModalActivate(); sound('select'); return; }
    if (inputColorModalOpen) { inputColorModalActivate(); sound('select'); return; }
    if (scenicModalOpen) { scenicModalActivate(); sound('select'); return; }
    if (nightModalOpen) { nightModalActivate(); sound('select'); return; }
    if (wallModalOpen) {
      if (wallRotateFocused) { cycleWallRotate(1); sound('select'); return; }
      wallModalSelect(wallModalIndex);
      sound('select');
      return;
    }
    if (haDrawerOpen) {
      if (haArrangeMode) { commitHaArrange(); sound('select'); return; }
      haDrawerActivate();
      sound('select');
      return;
    }
    if (searchOpen) { searchActivate(); sound('select'); return; }
    if (panelMode) {
      if (ccArrangeMode) { commitCcArrange(); sound('select'); return; }
      panelActivate(0);
      sound('select');
      return;
    }
    if (zone === 'hadock') {
      if (haSubArrangeMode) { commitHaSubArrange(); sound('select'); return; }
      haSubDockActivate(); sound('select'); return;
    }
    if (zone === 'hadock' && haSubArrangeMode) {
      cancelHaSubArrange();
      sound('back');
      return;
    }
    if (zone === 'media') {
      if (dx < 0) {
        if (mediaFocusIdx > 0) {
          mediaFocusIdx--;
          updateMediaWidgetFocus();
          return true;
        }
        zone = 'nav';
        nav = 0;
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dx > 0) {
        if (mediaFocusIdx < 2) {
          mediaFocusIdx++;
          updateMediaWidgetFocus();
          return true;
        }
        zone = 'nav';
        nav = 1;
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dy < 0) {
        zone = 'nav';
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dy > 0) {
        zone = 'grid';
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      return false;
    }

    if (zone === 'hero') {
      if (jfShelfActive && jfShelfItem) {
        if (heroFocusIdx === 1) {
          cycleJfShelf(1);
        } else {
          launchLitefinItem(jfShelfItem.itemId, jfShelfItem.title);
        }
        sound('select');
      }
      return;
    }
    if (zone === 'media') {
      if (k === 37) {
        if (mediaFocusIdx > 0) {
          mediaFocusIdx--;
          updateMediaWidgetFocus();
          sound('move');
          return;
        }
        zone = 'nav';
        nav = 0;
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      if (k === 39) {
        if (mediaFocusIdx < 2) {
          mediaFocusIdx++;
          updateMediaWidgetFocus();
          sound('move');
          return;
        }
        zone = 'nav';
        nav = 1;
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      if (k === 40) {
        zone = 'grid';
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      return;
    }

    if (zone === 'nav') {
      if (nav === 0) { triggerHaBar(); sound('select'); return; }
      if (nav === CTRL_NAV) { openPanel('controls'); sound('select'); return; }
      var vis = getVisibleTabs();
      var targetTab = (vis[nav - 1] && vis[nav - 1].tabId !== undefined) ? vis[nav - 1].tabId : 0;
      changeTab(targetTab);
      sound('select');
      return;
    }
    launchItem(view[index]);
    sound('select');
  }

  function goBack() {
    if (sleepDimActive) {
      sleepDimActive = false;
      if ($('sleepDim')) $('sleepDim').className = '';
      syncMetricsWidget();
      if (prefs.haMode === 'tiles' || prefs.haMode === 'dock') fetchHaEntities();
      sound('back');
      return;
    }
    if (tileVisualsModalOpen) { closeTileVisualsModal(); sound('back'); return; }
    if (statusBarModalOpen) { closeStatusBarModal(); sound('back'); return; }
    if (topShelfUsersModalOpen) { closeTopShelfUsersModal(); sound('back'); return; }
    if (topShelfModalOpen) { closeTopShelfModal(); sound('back'); return; }
    if (unmergeModalOpen) { closeUnmergeModal(); sound('back'); return; }
    if (themeModalOpen) { closeThemeModal(); sound('back'); return; }
    if (hideAppsModalOpen) { closeHideAppsModal(); sound('back'); return; }
    if (svgModalOpen) {
      if (svgFocusSide === 1) { svgFocusSide = 0; renderSvgModal(); sound('back'); return; }
      closeSvgModal(); sound('back'); return;
    }
    if (svgModalOpen) {
      var sEl = findAttr(e.target, 'data-svgidx');
      if (sEl) {
        svgFocusSide = 0;
        svgModalIdx = +sEl.getAttribute('data-svgidx');
        svgDraftObj = null;
        svgDraftSeed = 0;
        var sItems = getSvgModalItems();
        svgSymIdx = sItems[svgModalIdx] ? matchDefaultSymbolIdx(sItems[svgModalIdx]) : 0;
        renderSvgModal();
      } else if (e.target === $('svgSymBtn')) {
        svgFocusSide = 1; svgActIdx = 0; svgModalActivate();
      } else if (e.target === $('svgGenBtn')) {
        svgFocusSide = 1; svgActIdx = 1; svgModalActivate();
      } else if (e.target === $('svgApplyBtn')) {
        svgFocusSide = 1; svgActIdx = 2; svgModalActivate();
      } else if (e.target === $('svgResetBtn')) {
        svgFocusSide = 1; svgActIdx = 3; svgModalActivate();
      } else if (e.target === $('svgModal')) {
        closeSvgModal();
      }
      return;
    }

    if (hideHaModalOpen) { closeHideHaModal(); sound('back'); return; }
    if (mergeModalOpen) { closeMergeModal(); sound('back'); return; }
    if (advModalOpen) { closeAdvModal(); sound('back'); return; }
    if (colorModalOpen) { closeColorModal(); sound('back'); return; }
    if (haModeModalOpen) { closeHaModeModal(); sound('back'); return; }
    if (widgetsModalOpen) { closeWidgetsModal(); sound('back'); return; }
    if (mediaModalOpen) { closeMediaModal(); sound('back'); return; }
    if (metricsModalOpen) { closeMetricsModal(); sound('back'); return; }
    if (zone === 'media') { zone = 'grid'; updateMediaWidgetFocus(); updateFocus(false); sound('back'); return; }
    if (variantModalOpen) { closeVariantModal(); sound('back'); return; }
    if (inputColorModalOpen) { closeInputColorModal(); sound('back'); return; }
    if (scenicModalOpen) { closeScenicModal(); sound('back'); return; }
    if (nightModalOpen) { closeNightModal(); sound('back'); return; }
    if (wallModalOpen) { closeWallModal(); sound('back'); return; }
    if (haDrawerOpen) {
      if (haArrangeMode) { cancelHaArrange(); sound('back'); return; }
      closeHaDrawer(false);
      sound('back');
      return;
    }
    if (arrangeMode) { cancelArrangeMode(); sound('back'); return; }
    if (searchOpen) { closeSearch(); sound('back'); return; }
    if (panelMode) {
      if (ccArrangeMode) { cancelCcArrange(); sound('back'); return; }
      closePanel();
      sound('back');
      return;
    }
    if (zone === 'hadock' && haSubArrangeMode) {
      cancelHaSubArrange();
      sound('back');
      return;
    }
    if (zone === 'media') {
      if (dx < 0) {
        if (mediaFocusIdx > 0) {
          mediaFocusIdx--;
          updateMediaWidgetFocus();
          return true;
        }
        zone = 'nav';
        nav = 0;
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dx > 0) {
        if (mediaFocusIdx < 2) {
          mediaFocusIdx++;
          updateMediaWidgetFocus();
          return true;
        }
        zone = 'nav';
        nav = 1;
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dy < 0) {
        zone = 'nav';
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      if (dy > 0) {
        zone = 'grid';
        updateMediaWidgetFocus();
        updateFocus(false);
        return true;
      }
      return false;
    }

    if (zone === 'hero') {
      zone = 'grid';
      updateFocus(false);
      sound('back');
      return;
    }
    if (zone === 'media') {
      if (k === 37) {
        if (mediaFocusIdx > 0) {
          mediaFocusIdx--;
          updateMediaWidgetFocus();
          sound('move');
          return;
        }
        zone = 'nav';
        nav = 0;
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      if (k === 39) {
        if (mediaFocusIdx < 2) {
          mediaFocusIdx++;
          updateMediaWidgetFocus();
          sound('move');
          return;
        }
        zone = 'nav';
        nav = 1;
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      if (k === 40) {
        zone = 'grid';
        updateMediaWidgetFocus();
        updateFocus(false);
        sound('move');
        return;
      }
      return;
    }

    if (zone === 'nav') {
      zone = 'grid';
      updateFocus(false);
      sound('back');
      return;
    }
    if (tab !== 0) {
      changeTab(0);
      sound('back');
      return;
    }
    openPanel('recents');
    sound('back');
  }

  function resetKeys() {
    cancelHold();
    okPressed = false;
    okHeld = false;
    okHoldStarted = false;
    backPressed = false;
  }

  function onKeyDown(e) {
    resetIdleDimTimer();
    if (frameModeActive) {
      e.preventDefault();
      exitFrameMode();
      return;
    }
    if (scenicModeActive) {
      e.preventDefault();
      exitScenicMode();
      return;
    }
    if (entranceActive) {
      if ([13, 37, 38, 39, 40, 461, 27, 8].indexOf(e.keyCode) !== -1) finishEntrance();
    }
    var k = e.keyCode;
    debugLastKey = k;

    if (searchOpen && !(prefs.nativeKeyboard && searchZone === 'input')) {
      if (k === 8) {
        e.preventDefault();
        searchText = searchText.slice(0, -1);
        updateSearch();
        return;
      }
      if (e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && k !== 13) {
        e.preventDefault();
        searchText = (searchText + e.key).slice(0, 48);
        updateSearch();
        return;
      }
    }

    // LG Color Buttons: Red=403 (Home), Green=404 (Search), Yellow=405 (Inputs), Blue=406 (Control Center)
    if (k >= 403 && k <= 406) {
      if (nightModalOpen) closeNightModal();
      if (k === 403 && wallModalOpen) { e.preventDefault(); toggleWallpaperQuality(); sound('select'); return; }
      if (wallModalOpen) closeWallModal();
      if (haDrawerOpen) closeHaDrawer(false);
      if (arrangeMode) cancelArrangeMode();
    }
    if (k === 403) { e.preventDefault(); if (panelMode) closePanel(); if (searchOpen) closeSearch(); zone = 'grid'; changeTab(0); return; }
    if (k === 404) { e.preventDefault(); if (panelMode) closePanel(); openSearch(); return; }
    if (k === 405) { e.preventDefault(); if (panelMode) closePanel(); if (searchOpen) closeSearch(); zone = 'grid'; changeTab(2); return; }
    if (k === 406) { e.preventDefault(); if (searchOpen) closeSearch(); if (panelMode === 'controls') closePanel(); else openPanel('controls'); return; }

    // Channel +/- (427/428) AND Volume +/- (447/448, 175/174) AND PageUp/PageDown (33/34) adjust light brightness ±10%
    if (!colorModalOpen && (k === 427 || k === 428 || k === 447 || k === 448 || k === 175 || k === 174 || k === 33 || k === 34)) {
      var up = (k === 427 || k === 447 || k === 175 || k === 33);
      if (haDrawerOpen) {
        e.preventDefault();
        haDrawerAdjust(up ? 10 : -10);
        sound('move');
        return;
      }
      if (zone === 'hadock') {
        e.preventDefault();
        haSubDockAdjust(up ? 10 : -10);
        sound('move');
        return;
      }
      if (zone === 'grid' && view[index] && view[index].kind === 'ha') {
        e.preventDefault();
        haTileAdjust(up ? 10 : -10);
        sound('move');
        return;
      }
    }

    if ([13, 37, 38, 39, 40, 461, 27, 8].indexOf(k) === -1) return;
    e.preventDefault();

    // Keep native :focus from lingering on buttons while we drive focus ourselves
    var ae = document.activeElement;
    if (ae && ae !== document.body) blurActive();

    if (k === 13) {
      if (okPressed) return;
      okPressed = true;
      okHeld = false;
      okHoldStarted = false;
      okHoldStage = '';
      haHoldStage = '';
      okHoldStartTime = Date.now();

      var pe = null;
      if (wallModalOpen) {
        var wg = $('wallGrid');
        pe = wg ? (wg.children[wallModalIndex] || null) : null;
      } else if (haDrawerOpen && !colorModalOpen) {
        pe = haFocusEl;
      } else if (zone === 'nav' && nav === 0) {
        pe = (prefs.haMode === 'right') ? $('haRightBtn') : $('haBtn');
      } else if (zone === 'nav' && nav === CTRL_NAV) {
        pe = $('controlBtn');
      } else if (!searchOpen && !panelMode && !nightModalOpen && !colorModalOpen && !variantModalOpen && !inputColorModalOpen) {
        pe = focusedTileEl;
      }
      if (pe) { pe.classList.add('pressed'); pressedEl = pe; }

      if (panelMode === 'controls' && !ccArrangeMode && !wallModalOpen && !nightModalOpen && !advModalOpen && !themeModalOpen && !statusBarModalOpen && !haModeModalOpen && !tileVisualsModalOpen && !mergeModalOpen && !hideAppsModalOpen && !unmergeModalOpen) {
        var ccItem = panelList[panelIndex];
        if (ccItem) {
          okTimer = setTimeout(function () {
            if (panelMode !== 'controls' || ccArrangeMode) return;
            okHeld = true;
            cancelHold();
            startCcArrange(ccItem);
          }, 900);
          return;
        }
      }

      // 1) Lights Drawer Hold-OK:
      //    0.25s-1.0s rainbow sweep -> at 1.0s shakes (release = Color Picker) -> at 2.3s Arrange Mode
      if (haDrawerOpen && !colorModalOpen && !haArrangeMode && haEntities[haIndex]) {
        var targetEnt = haEntities[haIndex];
        haHoldHintTimer = setTimeout(function () {
          if (!haDrawerOpen || haEntities[haIndex] !== targetEnt) return;
          if (pressedEl) { pressedEl.classList.remove('pressed'); pressedEl = null; }
          if (haFocusEl) { haFocusEl.classList.add('charging'); holdEl = haFocusEl; }
        }, 250);
        haHoldTimer1 = setTimeout(function () {
          if (!haDrawerOpen || haEntities[haIndex] !== targetEnt) return;
          haHoldStage = 'color';
          if (holdEl) holdEl.classList.add('color-ready');
          if (prefs.showTips) toast('Release for Color \u00B7 Keep holding to move');
        }, 1000);
        haHoldTimer2 = setTimeout(function () {
          if (!haDrawerOpen || haEntities[haIndex] !== targetEnt) return;
          haHoldStage = 'arrange';
          okHeld = true;
          cancelHold();
          startHaArrange(targetEnt.id);
        }, 2300);
        return;
      }

      // 1b) Sub-Dock Lights Hold-OK: 0.25s-1.0s rainbow sweep -> 1.0s shake (release = Color Picker) -> 2.3s Arrange
      if (zone === 'hadock' && !haSubArrangeMode && !colorModalOpen && !haModeModalOpen && !panelMode && !wallModalOpen && !nightModalOpen) {
        var subItems = getOrderedHaEntities().slice(0, 8);
        var targetEnt = subItems[haSubIndex];
        if (targetEnt) {
          haHoldHintTimer = setTimeout(function () {
            if (zone !== 'hadock') return;
            if (pressedEl) { pressedEl.classList.remove('pressed'); pressedEl = null; }
            if (haSubFocusEl) { haSubFocusEl.classList.add('charging'); holdEl = haSubFocusEl; }
          }, 250);
          haHoldTimer1 = setTimeout(function () {
            if (zone !== 'hadock') return;
            haHoldStage = 'sub-color';
            if (holdEl) holdEl.classList.add('color-ready');
            if (prefs.showTips) toast('Release for Color \u00B7 Keep holding to move');
          }, 1000);
          haHoldTimer2 = setTimeout(function () {
            if (zone !== 'hadock') return;
            haHoldStage = 'sub-arrange';
            okHeld = true;
            cancelHold();
            startHaSubArrange(targetEnt.id);
          }, 2300);
          return;
        }
      }

      // 2) Unified Grid Hold-OK:
      //    - Home Light tiles (kind === 'ha'): 0.25s-1.0s rainbow sweep -> 1.0s shake (release = Color) -> 2.3s Arrange
      //    - 2-Stage tiles (Grouped Home apps, Inputs, Utilities, TV Channels):
      //      0.25s-2.0s cyan border -> 2.0s shake + red border (release = Arrange) -> 3.3s Color / Client Switcher
      //    - 1-Stage tiles (Regular Apps): 0.25s-2.2s cyan border -> 2.2s Arrange
      var curItem = view[index];
      var canHoldItem = !searchOpen && !panelMode && !wallModalOpen && !nightModalOpen && !colorModalOpen && !variantModalOpen && !inputColorModalOpen && !haDrawerOpen && !arrangeMode &&
        zone === 'grid' && curItem && (
          curItem.kind === 'app' || curItem.kind === 'input' || curItem.kind === 'ha' || curItem.kind === 'utility' || curItem.kind === 'channel'
        );
      if (canHoldItem) {
        var holdTargetId = curItem.id;
        var holdTargetKind = curItem.kind;
        var holdTargetTitle = curItem.title;

        // 2a) Home Light tile (rainbow color sweep + shake + cyan move charge)
        if (curItem.kind === 'ha' && curItem.entity) {
          var targetEnt = curItem.entity;
          holdHintTimer = setTimeout(function () {
            if (!view[index] || view[index].id !== holdTargetId) return;
            okHoldStarted = true;
            if (pressedEl) { pressedEl.classList.remove('pressed'); pressedEl = null; }
            if (focusedTileEl) {
              focusedTileEl.classList.add('charging');
              holdEl = focusedTileEl;
            }
          }, 250);
          okTimer = setTimeout(function () {
            if (!view[index] || view[index].id !== holdTargetId) return;
            okHoldStage = 'ha-color';
            if (holdEl) {
              attachChargeSvg(holdEl);
              holdEl.classList.add('color-ready', 'holding', 'charge-ha');
            }
            if (prefs.showTips) toast('Release for Color \u00B7 Keep holding to move');
          }, 1000);
          variantTimer = setTimeout(function () {
            if (!view[index] || view[index].id !== holdTargetId) return;
            okHeld = true;
            okHoldStarted = false;
            okHoldStage = '';
            cancelHold();
            startArrangeMode(holdTargetId, 'ha');
          }, 2300);
          return;
        }

        var groupKey = (tab === 0 && curItem.kind === 'app') ? getAppGroupKey(curItem) : '';
        var isGrouped = !!(groupKey && getGroupSiblings(groupKey).length >= 2);
        var holdTargetKind = curItem.kind;
        var isColorable = (curItem.kind === 'input' || curItem.kind === 'utility' || curItem.kind === 'channel');
        var hasRedLoop = isGrouped || isColorable;

        holdHintTimer = setTimeout(function () {
          if (!view[index] || view[index].id !== holdTargetId) return;
          okHoldStarted = true;
          if (pressedEl) { pressedEl.classList.remove('pressed'); pressedEl = null; }
          if (focusedTileEl) {
            attachChargeSvg(focusedTileEl);
            focusedTileEl.classList.add('holding');
            if (!hasRedLoop) focusedTileEl.classList.add('charge-long');
            holdEl = focusedTileEl;
          }
          if (prefs.showTips) toast('Keep holding OK to move ' + holdTargetTitle + '\u2026');
        }, 250);

        if (hasRedLoop) {
          okTimer = setTimeout(function () {
            if (!view[index] || view[index].id !== holdTargetId) return;
            okHoldStage = 'arrange';
            if (holdEl) holdEl.classList.add('ready-shake', 'red-charge');
            if (prefs.showTips) toast(isColorable ? 'Release to move \u00B7 Keep holding for tile color' : 'Release to move \u00B7 Keep holding to switch client');
          }, 1550);
          variantTimer = setTimeout(function () {
            if (!view[index] || view[index].id !== holdTargetId) return;
            okHeld = true;
            okHoldStarted = false;
            okHoldStage = '';
            cancelHold();
            if (isColorable) {
              openInputColorModal(holdTargetId, holdTargetTitle, holdTargetKind === 'channel');
            } else if (groupKey) {
              openVariantModal(groupKey);
            }
            sound('select');
          }, 2800);
        } else {
          okTimer = setTimeout(function () {
            if (!view[index] || view[index].id !== holdTargetId) return;
            okHeld = true;
            okHoldStarted = false;
            okHoldStage = '';
            cancelHold();
            startArrangeMode(holdTargetId, holdTargetKind);
          }, 2200);
        }
      }
      return;
    }

    if (k === 461 || k === 27 || k === 8) {
      if (!backPressed) goBack();
      backPressed = true;
      return;
    }

    move(k);
  }

  function onKeyUp(e) {
    if ([461, 27, 8].indexOf(e.keyCode) !== -1) backPressed = false;
    if (e.keyCode !== 13 || !okPressed) return;
    e.preventDefault();
    var prevHaStage = haHoldStage;
    var prevOkStage = okHoldStage;
    var heldMs = okHoldStartTime ? (Date.now() - okHoldStartTime) : 0;
    haHoldStage = '';
    okHoldStage = '';
    cancelHold();
    okPressed = false;
    if (okHeld) {
      okHeld = false;
      return;
    }
    if (haDrawerOpen && !colorModalOpen && prevHaStage === 'color') {
      var ent = haEntities[haIndex];
      if (ent) openColorModal(ent);
      sound('select');
      return;
    }
    if (zone === 'hadock' && !colorModalOpen && prevHaStage === 'sub-color') {
      var subItems = getOrderedHaEntities().slice(0, 8);
      var ent = subItems[haSubIndex];
      if (ent) openColorModal(ent);
      sound('select');
      return;
    }
    if (prevOkStage === 'ha-color' && view[index] && view[index].entity) {
      okHoldStarted = false;
      openColorModal(view[index].entity);
      sound('select');
      return;
    }
    if (prevOkStage === 'arrange' && view[index]) {
      okHoldStarted = false;
      var it = view[index];
      // Forgiving window: if red border visually closed (>= 3.15s), open color / client switcher!
      if (heldMs >= 2700) {
        var gKey = (tab === 0 && it.kind === 'app') ? getAppGroupKey(it) : '';
        if (it.kind === 'input' || it.kind === 'utility' || it.kind === 'channel') {
          openInputColorModal(it.id, it.title, it.kind === 'channel');
          sound('select');
          return;
        }
        if (gKey && getGroupSiblings(gKey).length >= 2) {
          openVariantModal(gKey);
          sound('select');
          return;
        }
      }
      startArrangeMode(it.id, it.kind);
      return;
    }
    if (arrangeMode) {
      commitArrangeMode();
      sound('select');
      return;
    }
    if (okHoldStarted) {
      okHoldStarted = false;
      if (prefs.showTips) toast('Keep holding OK until it shakes');
      return;
    }
    activate();
  }

  // ------------------------------------------------------------------
  // Pointer / Mouse Click Support (Desktop Preview)
  // ------------------------------------------------------------------
  function findAttr(el, attr) {
    while (el && el !== document.body) {
      if (el.hasAttribute && el.hasAttribute(attr)) return el;
      el = el.parentNode;
    }
    return null;
  }

  document.addEventListener('mousemove', function (e) {
    if (!window.__GLASSHOUSE_PREVIEW__) return;
    if (pointerX !== null && Math.abs(e.clientX - pointerX) + Math.abs(e.clientY - pointerY) > 3) {
      pointerArmed = true;
    }
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (!pointerArmed) return;

    if (wallModalOpen) {
      var stopEl = findAttr(e.target, 'data-wrot');
      if (stopEl) {
        var sIdx = +stopEl.getAttribute('data-wrot');
        if (WALL_ROTATE_INTERVALS[sIdx] !== undefined) {
          prefs.wallRotateMin = WALL_ROTATE_INTERVALS[sIdx];
          wallRotateFocused = true;
          savePrefs();
          syncWallRotateTimer();
    resetIdleDimTimer();
    syncMetricsWidget();
          updateWallModalFocus();
          toast('Wallpaper Auto-Rotate: ' + wallRotateLabel(prefs.wallRotateMin));
        }
        return;
      }
      var wEl = findAttr(e.target, 'data-wall');
      if (wEl) {
        var wi = +wEl.getAttribute('data-wall');
        if (wi !== wallModalIndex) {
          wallModalIndex = wi;
          updateWallModalFocus();
        }
      }
      return;
    }

    if (nightModalOpen) {
      var nEl = findAttr(e.target, 'data-night');
      if (nEl) {
        nightModalRow = +nEl.getAttribute('data-night');
        renderNightModal();
      }
      return;
    }

    if (haDrawerOpen) {
      var hEl = findAttr(e.target, 'data-ha');
      if (hEl) {
        haIndex = +hEl.getAttribute('data-ha');
        updateHaFocus();
      }
      return;
    }

    if (arrangeMode) return;

    if (searchOpen) {
      var kEl = findAttr(e.target, 'data-key');
      var rEl = findAttr(e.target, 'data-result');
      if (kEl) {
        var pos = kEl.getAttribute('data-key').split(',');
        searchZone = 'keys'; searchRow = +pos[0]; searchCol = +pos[1];
        renderSearchFocus();
      } else if (rEl) {
        searchZone = 'results'; searchIndex = +rEl.getAttribute('data-result');
        renderSearchFocus();
      }
      return;
    }

    if (panelMode) {
      var setEl = findAttr(e.target, 'data-setting');
      if (setEl) {
        panelIndex = +setEl.getAttribute('data-setting');
        updatePanelFocus();
      }
      return;
    }

    var tileEl = findAttr(e.target, 'data-index');
    if (tileEl) {
      zone = 'grid';
      index = +tileEl.getAttribute('data-index');
      updateFocus(false);
      pointerArmed = true;
      return;
    }
    if (closestId(e.target, 'haBtn')) {
      zone = 'nav';
      nav = 0;
      updateFocus(false);
      pointerArmed = true;
      return;
    }
    var tabEl = findAttr(e.target, 'data-tab');
    if (tabEl) {
      zone = 'nav';
      nav = navIdxForTab(+tabEl.getAttribute('data-tab'));
      updateFocus(false);
      pointerArmed = true;
      return;
    }
    if (closestId(e.target, 'heroPlayBtn') && jfShelfActive) {
      zone = 'hero';
      heroFocusIdx = 0;
      updateFocus(false);
      pointerArmed = true;
      return;
    }
    if (closestId(e.target, 'heroTimerSkipLeft') && jfShelfActive) {
      cycleJfShelf(-1);
      sound('select');
      return;
    }
    if (closestId(e.target, 'heroTimerSkipRight') && jfShelfActive) {
      cycleJfShelf(1);
      sound('select');
      return;
    }
    if (closestId(e.target, 'heroTimerBar') && jfShelfActive) {
      zone = 'hero';
      heroFocusIdx = 1;
      updateFocus(false);
      pointerArmed = true;
      return;
    }
    if (closestId(e.target, 'controlBtn')) {
      zone = 'nav';
      nav = CTRL_NAV;
      updateFocus(false);
      pointerArmed = true;
    }
  });

  document.addEventListener('click', function (e) {
    resetIdleDimTimer();
    setTimeout(blurActive, 0);
    if (frameModeActive) {
      exitFrameMode();
      return;
    }
    if (scenicModeActive) {
      exitScenicMode();
      return;
    }
    if (sleepDimActive) {
      sleepDimActive = false;
      if ($('sleepDim')) $('sleepDim').className = '';
      syncMetricsWidget();
      if (prefs.haMode === 'tiles' || prefs.haMode === 'dock') fetchHaEntities();
      return;
    }
    if (colorModalOpen) {
      var cEl = findAttr(e.target, 'data-color');
      if (cEl) {
        colorModalIdx = +cEl.getAttribute('data-color');
        updateColorModalFocus();
        colorModalActivate();
      } else if (e.target === $('colorModal')) {
        closeColorModal();
      }
      return;
    }

    if (variantModalOpen) {
      var lEl = findAttr(e.target, 'data-variant-look');
      var vEl = findAttr(e.target, 'data-variant');
      if (lEl) {
        variantIdx = +lEl.getAttribute('data-variant-look');
        variantRow = 1;
        variantModalActivate();
      } else if (vEl) {
        variantIdx = +vEl.getAttribute('data-variant');
        variantRow = 0;
        variantModalActivate();
      } else if (e.target === $('variantModal')) {
        closeVariantModal();
      }
      return;
    }

    if (inputColorModalOpen) {
      var icEl = findAttr(e.target, 'data-incolor');
      var favBtn = $('inputFavBtn');
      if (icEl) {
        inputColorRow = 0;
        inputColorIdx = +icEl.getAttribute('data-incolor');
        inputColorModalActivate();
      } else if (favBtn && (e.target === favBtn || favBtn.contains(e.target))) {
        inputColorRow = 1;
        inputColorModalActivate();
      } else if (e.target === $('inputColorModal')) {
        closeInputColorModal();
      }
      return;
    }

    if (nightModalOpen) {
      var nEl = findAttr(e.target, 'data-night');
      if (nEl) {
        nightModalRow = +nEl.getAttribute('data-night');
        nightModalActivate();
      } else if (e.target === $('nightModal')) {
        closeNightModal();
      }
      return;
    }

    if (wallModalOpen) {
      var stopEl = findAttr(e.target, 'data-wrot');
      if (stopEl) {
        var sIdx = +stopEl.getAttribute('data-wrot');
        if (WALL_ROTATE_INTERVALS[sIdx] !== undefined) {
          prefs.wallRotateMin = WALL_ROTATE_INTERVALS[sIdx];
          wallRotateFocused = true;
          savePrefs();
          syncWallRotateTimer();
    resetIdleDimTimer();
    syncMetricsWidget();
          updateWallModalFocus();
          toast('Wallpaper Auto-Rotate: ' + wallRotateLabel(prefs.wallRotateMin));
        }
        return;
      }
      var wEl = findAttr(e.target, 'data-wall');
      if (wEl) {
        wallModalIndex = +wEl.getAttribute('data-wall');
        updateWallModalFocus();
        wallModalSelect(wallModalIndex);
      } else if (e.target === $('wallModal')) {
        closeWallModal();
      }
      return;
    }

    if (haDrawerOpen) {
      var hEl = findAttr(e.target, 'data-ha');
      if (hEl) {
        haIndex = +hEl.getAttribute('data-ha');
        updateHaFocus();
        haDrawerActivate();
        return;
      }
      if (closestId(e.target, 'haBtn') || closestId(e.target, 'haRightBtn')) {
        closeHaDrawer(false);
        return;
      }
      closeHaDrawer(false);
      return;
    }

    if (arrangeMode) {
      commitArrangeMode();
      return;
    }

    if (searchOpen) {
      var kEl = findAttr(e.target, 'data-key');
      var rEl = findAttr(e.target, 'data-result');
      if (kEl) {
        var pos = kEl.getAttribute('data-key').split(',');
        searchZone = 'keys'; searchRow = +pos[0]; searchCol = +pos[1];
        renderSearchFocus();
        searchActivate();
      } else if (rEl) {
        searchZone = 'results'; searchIndex = +rEl.getAttribute('data-result');
        renderSearchFocus();
        searchActivate();
      }
      return;
    }

    if (topShelfUsersModalOpen) {
      var tsuEl = findAttr(e.target, 'data-tsurow');
      if (tsuEl) {
        topShelfUsersIdx = +tsuEl.getAttribute('data-tsurow');
        topShelfUsersModalActivate();
      } else if (e.target === $('topShelfUsersModal')) {
        closeTopShelfUsersModal();
      }
      return;
    }
    if (topShelfModalOpen) {
      var tsEl = findAttr(e.target, 'data-tsrow');
      if (tsEl) {
        topShelfIdx = +tsEl.getAttribute('data-tsrow');
        topShelfModalActivate(1);
      } else if (e.target === $('topShelfModal')) {
        closeTopShelfModal();
      }
      return;
    }
    if (statusBarModalOpen) {
      var sbEl = findAttr(e.target, 'data-sbar');
      if (sbEl) {
        statusBarIdx = +sbEl.getAttribute('data-sbar');
        statusBarModalActivate(1);
      } else if (e.target === $('statusBarModal')) {
        closeStatusBarModal();
      }
      return;
    }

    if (unmergeModalOpen) {
      var uEl = findAttr(e.target, 'data-unmerge');
      if (uEl) {
        unmergeIdx = +uEl.getAttribute('data-unmerge');
        unmergeModalActivate();
      } else if (e.target === $('unmergeModal')) {
        closeUnmergeModal();
      }
      return;
    }

    if (tileVisualsModalOpen) {
      var tEl = findAttr(e.target, 'data-tvs');
      if (tEl) {
        tileVisualsIdx = +tEl.getAttribute('data-tvs');
        tileVisualsActivate();
      } else if (e.target === $('tileVisualsModal')) {
        closeTileVisualsModal();
      }
      return;
    }

    if (scenicModalOpen) {
      var scEl = findAttr(e.target, 'data-scenic');
      if (scEl) {
        scenicModalIdx = +scEl.getAttribute('data-scenic');
        scenicModalActivate();
      } else if (e.target === $('scenicModal')) {
        closeScenicModal();
      }
      return;
    }

    if (themeModalOpen) {
      var thEl = findAttr(e.target, 'data-theme');
      var tsEl = findAttr(e.target, 'data-tilestyle');
      var tvBtn = $('themeTileVisualsBtn');
      if (thEl) {
        themeModalSection = 0;
        themeModalIdx = +thEl.getAttribute('data-theme');
        themeModalActivate();
      } else if (tsEl) {
        themeModalSection = 1;
        themeModalTileIdx = +tsEl.getAttribute('data-tilestyle');
        themeModalActivate();
      } else if (tvBtn && (e.target === tvBtn || tvBtn.contains(e.target))) {
        themeModalSection = 2;
        updateThemeModalFocus();
        openTileVisualsModal();
      } else if (e.target === $('themeModal')) {
        closeThemeModal();
      }
      return;
    }

    if (hideAppsModalOpen) {
      var haEl = findAttr(e.target, 'data-hideapp');
      if (haEl) {
        hideAppsIdx = +haEl.getAttribute('data-hideapp');
        hideAppsModalActivate();
      } else if (e.target === $('hideAppsModal')) {
        closeHideAppsModal();
      }
      return;
    }

    if (mergeModalOpen) {
      var mEl = findAttr(e.target, 'data-merge');
      var ugEl = findAttr(e.target, 'data-unmerge');
      if (mEl) {
        mergeFocusSec = 0;
        mergeIdx = +mEl.getAttribute('data-merge');
        mergeModalActivate();
      } else if (ugEl) {
        mergeFocusSec = 1;
        unmergeIdx = +ugEl.getAttribute('data-unmerge');
        mergeModalActivate();
      } else if (e.target === $('mergeModal')) {
        closeMergeModal();
      }
      return;
    }

    if (svgModalOpen) {
      var sEl = findAttr(e.target, 'data-svgidx');
      if (sEl) {
        svgFocusSide = 0;
        svgModalIdx = +sEl.getAttribute('data-svgidx');
        svgDraftObj = null;
        svgDraftSeed = 0;
        var sItems = getSvgModalItems();
        svgSymIdx = sItems[svgModalIdx] ? matchDefaultSymbolIdx(sItems[svgModalIdx]) : 0;
        renderSvgModal();
      } else if (e.target === $('svgSymBtn')) {
        svgFocusSide = 1; svgActIdx = 0; svgModalActivate();
      } else if (e.target === $('svgGenBtn')) {
        svgFocusSide = 1; svgActIdx = 1; svgModalActivate();
      } else if (e.target === $('svgApplyBtn')) {
        svgFocusSide = 1; svgActIdx = 2; svgModalActivate();
      } else if (e.target === $('svgResetBtn')) {
        svgFocusSide = 1; svgActIdx = 3; svgModalActivate();
      } else if (e.target === $('svgModal')) {
        closeSvgModal();
      }
      return;
    }

    if (hideHaModalOpen) {
      var hhEl = findAttr(e.target, 'data-hideha');
      if (hhEl) {
        hideHaIdx = +hhEl.getAttribute('data-hideha');
        hideHaModalActivate();
      } else if (e.target === $('hideHaModal')) {
        closeHideHaModal();
      }
      return;
    }

    if (advModalOpen) {
      var aEl = findAttr(e.target, 'data-adv');
      if (aEl) {
        advModalIdx = +aEl.getAttribute('data-adv');
        advModalActivate();
      } else if (e.target === $('advModal')) {
        closeAdvModal();
      }
      return;
    }

    if (haModeModalOpen) {
      var hmEl = findAttr(e.target, 'data-hamode');
      var mgEl = $('haManageBtn');
      if (hmEl) {
        haModeModalRow = 0;
        haModeModalIdx = +hmEl.getAttribute('data-hamode');
        haModeModalActivate();
      } else if (mgEl && (e.target === mgEl || mgEl.contains(e.target))) {
        haModeModalRow = 1;
        haModeModalActivate();
      } else if (e.target === $('haModeModal')) {
        closeHaModeModal();
      }
      return;
    }

    if (metricsModalOpen) {
      var mmEl = findAttr(e.target, 'data-mmodal');
      if (mmEl) {
        var parts = mmEl.getAttribute('data-mmodal').split(':');
        metricsModalRow = +parts[0];
        metricsModalIdx = +parts[1];
        metricsModalActivate();
      } else if (e.target === $('metricsModal')) {
        closeMetricsModal();
      }
      return;
    }

    if (sleepDimModalOpen) {
      var sdEl = findAttr(e.target, 'data-sdim');
      if (sdEl) {
        sleepDimModalIdx = +sdEl.getAttribute('data-sdim');
        sleepDimModalActivate();
      } else if (e.target === $('sleepDimModal')) {
        closeSleepDimModal();
      }
      return;
    }

    if (panelMode) {
      if (e.target === $('shade')) {
        closePanel();
        return;
      }
      var setEl = findAttr(e.target, 'data-setting');
      if (setEl) {
        panelIndex = +setEl.getAttribute('data-setting');
        updatePanelFocus();
        panelActivate(0);
      }
      return;
    }

    if (wallModalOpen && closestId(e.target, 'wallRotateRow')) {
      wallRotateFocused = true;
      cycleWallRotate(1);
      return;
    }

    var haSubEl = findAttr(e.target, 'data-hasub');
    if (haSubEl) {
      zone = 'hadock';
      haSubIndex = +haSubEl.getAttribute('data-hasub');
      updateFocus(false);
      updateHaSubFocus();
      haSubDockActivate();
      return;
    }

    var tileEl = findAttr(e.target, 'data-index');
    if (tileEl) {
      zone = 'grid';
      index = +tileEl.getAttribute('data-index');
      updateFocus(false);
      activate();
      return;
    }

    if (closestId(e.target, 'haBtn') || closestId(e.target, 'haRightBtn')) {
      triggerHaBar();
      return;
    }

    var tabEl = findAttr(e.target, 'data-tab');
    if (tabEl) {
      zone = 'grid';
      changeTab(+tabEl.getAttribute('data-tab'));
      return;
    }

    if (closestId(e.target, 'heroPlayBtn') && jfShelfActive && jfShelfItem) {
      launchLitefinItem(jfShelfItem.itemId, jfShelfItem.title);
      return;
    }
    if (closestId(e.target, 'heroTimerSkipLeft') && jfShelfActive) {
      cycleJfShelf(-1);
      sound('select');
      return;
    }
    if (closestId(e.target, 'heroTimerSkipRight') && jfShelfActive) {
      cycleJfShelf(1);
      sound('select');
      return;
    }
    if (closestId(e.target, 'heroTimerBar') && jfShelfActive) {
      cycleJfShelf(1);
      sound('select');
      return;
    }
    if (closestId(e.target, 'controlBtn')) {
      openPanel('controls');
    }
  });

  // ------------------------------------------------------------------
  // Covered / Home / Lifecycle Timers
  // ------------------------------------------------------------------
  // ------------------------------------------------------------------
  // Live TV Performance Metrics Widget (/api/prometheus/metrics)
  // ------------------------------------------------------------------
  var metricsTimer = null;
  var metricsInFlight = false;
  var prevCpuTotal = 0;
  var prevCpuIdle = 0;
  var prevNetBytes = 0;
  var prevNetTs = 0;

  function parsePromValue(txt, name) {
    var re = new RegExp('^' + name + '(?:\\{[^}]*\\})?\\s+([0-9eE.+-]+)', 'm');
    var m = re.exec(txt);
    return m ? parseFloat(m[1]) : null;
  }

  function formatNetRate(bytesPerSec) {
    if (bytesPerSec === null || isNaN(bytesPerSec)) return '-- KB/s';
    if (bytesPerSec >= 1048576) return (bytesPerSec / 1048576).toFixed(1) + ' MB/s';
    return Math.round(bytesPerSec / 1024) + ' KB/s';
  }

  function setMetricBar(barId, pct, cls) {
    var bar = $(barId);
    if (!bar) return;
    var frac = Math.max(0.03, Math.min(1, (pct || 0) / 100));
    bar.style.transform = 'scaleX(' + frac + ')';
    bar.className = 'mw-bar-fill' + (cls || '');
  }

  function updateMetricsDom(cpuPct, ramUsedMb, ramTotalMb, tempC, netBps) {
    var cpuEl = $('mwCpu');
    var ramEl = $('mwRam');
    var tempEl = $('mwTemp');
    var wifiEl = $('mwWifi');
    var cpuCls = cpuPct >= 80 ? ' hot' : (cpuPct >= 55 ? ' warn' : '');
    if (cpuEl) text(cpuEl, cpuPct !== null ? (Math.round(cpuPct) + '%') : '--%');
    setMetricBar('mwCpuBar', cpuPct !== null ? cpuPct : 0, cpuCls);

    var ramPct = (ramUsedMb !== null && ramTotalMb) ? Math.round((ramUsedMb / ramTotalMb) * 100) : null;
    var ramCls = (ramPct !== null && ramPct >= 85) ? ' hot' : ((ramPct !== null && ramPct >= 70) ? ' warn' : '');
    if (ramEl) text(ramEl, ramPct !== null ? (ramPct + '%') : '--%');
    setMetricBar('mwRamBar', ramPct !== null ? ramPct : 0, ramCls);

    var tempPct = tempC !== null ? Math.max(0, Math.min(100, ((tempC - 30) / 65) * 100)) : 0;
    var tempCls = tempC >= 80 ? ' hot' : (tempC >= 70 ? ' warn' : '');
    if (tempEl) text(tempEl, tempC !== null ? (Math.round(tempC) + '\u00B0C') : '--\u00B0C');
    setMetricBar('mwTempBar', tempPct, tempCls);

    var netPct = netBps !== null ? Math.max(0, Math.min(100, (netBps / (10 * 1048576)) * 100)) : 0;
    var netCls = netPct >= 80 ? ' hot' : (netPct >= 50 ? ' warn' : '');
    if (wifiEl) text(wifiEl, formatNetRate(netBps));
    setMetricBar('mwNetBar', netPct, netCls);
  }

  function fetchLiveMetricsFromPerf(onDone, onFail) {
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', '/api/perf?range=5m', true);
      xhr.timeout = 2500;
      xhr.onerror = xhr.ontimeout = function () { if (onFail) onFail(); };
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        if (xhr.status !== 200) { if (onFail) onFail(); return; }
        try {
          var d = JSON.parse(xhr.responseText || '{}');
          var s = d && d.samples;
          if (!d || !d.ok || !s || !s.t || !s.t.length) { if (onFail) onFail(); return; }
          var last = s.t.length - 1;
          var cpuPct = (typeof s.cpu[last] === 'number') ? s.cpu[last] : null;
          var ramTotalMb = d.memTotal ? (d.memTotal / 1024) : null;
          var ramUsedMb = (typeof s.mem[last] === 'number') ? (s.mem[last] / 1024) : null;
          var tempC = (typeof s.temp[last] === 'number') ? s.temp[last] : null;
          var rx = (typeof s.rx[last] === 'number') ? s.rx[last] : 0;
          var tx = (typeof s.tx[last] === 'number') ? s.tx[last] : 0;
          var netBps = (s.rx[last] !== null || s.tx[last] !== null) ? (rx + tx) : null;
          updateMetricsDom(cpuPct, ramUsedMb, ramTotalMb, tempC, netBps);
          if (onDone) onDone();
        } catch (err) {
          if (onFail) onFail();
        }
      };
      xhr.send();
    } catch (e) {
      if (onFail) onFail();
    }
  }

  function fetchLiveMetrics() {
    if (!prefs.showMetrics || tab !== 0 || covered || document.hidden || scenicModeActive || sleepDimActive || frameModeActive || metricsInFlight) return;
    if (typeof window.Glasshouse === 'undefined' || window.Glasshouse._isMock) {
      updateMetricsDom(24 + Math.round(Math.random() * 8), 780, 1236, 62, 240 * 1024);
      return;
    }
    metricsInFlight = true;
    fetchLiveMetricsFromPerf(
      function () { metricsInFlight = false; },
      function () { fetchLiveMetricsFromProm(function () { metricsInFlight = false; }); }
    );
  }

  function fetchLiveMetricsFromProm(onDone) {
    try {
      var xhr = new XMLHttpRequest();
      xhr.open('GET', '/api/prometheus/metrics', true);
      xhr.timeout = 2500;
      xhr.onerror = xhr.ontimeout = function () { if (onDone) onDone(); };
      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        if (xhr.status !== 200) { if (onDone) onDone(); return; }
        var txt = xhr.responseText || '';
        var tempC = parsePromValue(txt, 'glasshouse_soc_temperature_celsius');
        var memTotal = parsePromValue(txt, 'glasshouse_memory_total_bytes');
        var memAvail = parsePromValue(txt, 'glasshouse_memory_available_bytes');
        var rxBytes = parsePromValue(txt, 'glasshouse_network_receive_bytes_total');
        var txBytes = parsePromValue(txt, 'glasshouse_network_transmit_bytes_total');
        var ramUsedMb = (memTotal && memAvail !== null) ? ((memTotal - memAvail) / 1048576) : null;
        var ramTotalMb = memTotal ? (memTotal / 1048576) : null;

        var now = Date.now();
        var totalNet = (rxBytes !== null && txBytes !== null) ? (rxBytes + txBytes) : null;
        var netBps = null;
        if (totalNet !== null && prevNetTs > 0 && now > prevNetTs && totalNet >= prevNetBytes) {
          netBps = (totalNet - prevNetBytes) / ((now - prevNetTs) / 1000);
        }
        if (totalNet !== null) {
          prevNetBytes = totalNet;
          prevNetTs = now;
        }

        var totalCpu = 0;
        var idleCpu = 0;
        var lines = txt.split('\n');
        for (var i = 0; i < lines.length; i++) {
          var ln = lines[i];
          if (ln.indexOf('glasshouse_cpu_seconds_total{') === 0) {
            var sp = ln.lastIndexOf(' ');
            var v = sp > 0 ? parseFloat(ln.slice(sp + 1)) : 0;
            if (!isNaN(v)) {
              totalCpu += v;
              if (ln.indexOf('mode="idle"') !== -1 || ln.indexOf('mode="iowait"') !== -1) idleCpu += v;
            }
          }
        }
        var cpuPct = null;
        if (prevCpuTotal > 0 && totalCpu > prevCpuTotal) {
          var dTot = totalCpu - prevCpuTotal;
          var dIdle = idleCpu - prevCpuIdle;
          cpuPct = Math.max(0, Math.min(100, ((dTot - dIdle) / dTot) * 100));
        }
        prevCpuTotal = totalCpu;
        prevCpuIdle = idleCpu;
        updateMetricsDom(cpuPct, ramUsedMb, ramTotalMb, tempC, netBps);
        if (onDone) onDone();
      };
      xhr.send();
    } catch (e) {
      if (onDone) onDone();
    }
  }

  function stopMetricsPoll() {
    clearInterval(metricsTimer);
    metricsTimer = null;
  }

  function enterFrameMode() {
    closePanel();
    frameModeActive = true;
    document.body.classList.add('frame-mode');
    syncMetricsWidget();
    toast('Frame Mode \u2014 Press any key to return');
  }

  function exitFrameMode() {
    if (!frameModeActive) return;
    frameModeActive = false;
    document.body.classList.remove('frame-mode');
    syncMetricsWidget();
  }

  function pickScenicWallpaper() {
    if (covered || document.hidden || !scenicModeActive) return;
    var curIdx = (scenicActiveWallpaper !== null) ? scenicActiveWallpaper : prefs.wallpaper;
    var candidates = [];
    for (var i = 0; i < WALLPAPERS.length; i++) {
      if (WALLPAPERS[i].url && i !== curIdx) candidates.push(i);
    }
    if (!candidates.length) return;
    var nextIdx = candidates[Math.floor(Math.random() * candidates.length)];
    var curtain = $('oledCurtain');
    clearTimeout(wallFadeTimer);
    clearTimeout(wallFadeEndTimer);
    if (curtain && effectiveTheme() !== 'oled') {
      curtain.classList.add('wall-fade');
      wallFadeTimer = setTimeout(function () {
        if (!scenicModeActive) return;
        scenicActiveWallpaper = nextIdx;
        applyThemeAndWall(false);
        wallFadeEndTimer = setTimeout(function () {
          curtain.classList.remove('wall-fade');
        }, 140);
      }, 950);
    } else {
      scenicActiveWallpaper = nextIdx;
      applyThemeAndWall(false);
    }
  }

  function enterScenicMode() {
    if (covered || document.hidden || scenicModeActive || frameModeActive) return;
    if (jfShelfActive && !prefs.scenicKeepTopShelf) clearJfShelf();
    if (haDrawerOpen) closeHaDrawer(false);
    clearHaOpening();
    if (arrangeMode) cancelArrangeMode();
    if (haSubArrangeMode) cancelHaSubArrange();
    if (unmergeModalOpen) closeUnmergeModal();
    if (themeModalOpen) closeThemeModal();
    if (hideAppsModalOpen) closeHideAppsModal();
    if (svgModalOpen) closeSvgModal();
    if (hideHaModalOpen) closeHideHaModal();
    if (mergeModalOpen) closeMergeModal();
    if (tileVisualsModalOpen) closeTileVisualsModal();
    if (advModalOpen) closeAdvModal();
    if (haModeModalOpen) closeHaModeModal();
    if (widgetsModalOpen) closeWidgetsModal();
    if (mediaModalOpen) closeMediaModal();
    if (metricsModalOpen) closeMetricsModal();
    if (scenicModalOpen) closeScenicModal();
    if (nightModalOpen) closeNightModal();
    if (wallModalOpen) closeWallModal();
    if (colorModalOpen) closeColorModal();
    if (variantModalOpen) closeVariantModal();
    if (inputColorModalOpen) closeInputColorModal();
    if (searchOpen) closeSearch();
    if (panelMode) closePanel();

    var needMakeView = (tab !== 0 || page !== 0);
    tab = 0;
    page = 0;
    zone = 'grid';
    index = 0;
    lastGrid = 0;
    nav = 1;
    function activateScenic() {
      var clip = $('gridClip');
      if (clip) {
        clip.classList.remove('tab-slide-r-a', 'tab-slide-r-b', 'tab-slide-l-a', 'tab-slide-l-b');
        void clip.offsetWidth;
      }
      scenicModeActive = true;
      document.body.classList.remove('scenic-waking');
      document.body.classList.add('scenic-mode');
      syncMetricsWidget();
      clearInterval(scenicWallTimer);
      scenicWallTimer = null;
      if (prefs.scenicWallRotateMin > 0) {
        scenicSavedWallpaper = prefs.wallpaper;
        scenicActiveWallpaper = prefs.wallpaper;
        scenicWallTimer = setInterval(pickScenicWallpaper, prefs.scenicWallRotateMin * 60000);
      }
    }

    if (needMakeView && loaded) {
      heroKey = '';
      makeView(false);
      clearTimeout(scenicDelayTimer);
      scenicDelayTimer = setTimeout(function () {
        scenicDelayTimer = null;
        if (covered || document.hidden || scenicModeActive || frameModeActive) return;
        activateScenic();
      }, 2000);
      return;
    } else {
      updateStageClasses();
      updateFocus(false);
    }

    activateScenic();
  }

  function exitScenicMode() {
    clearTimeout(scenicDelayTimer);
    scenicDelayTimer = null;
    clearTimeout(scenicWakeTimer);
    scenicWakeTimer = null;
    clearInterval(scenicWallTimer);
    scenicWallTimer = null;
    var hadCustomScenicWall = (scenicActiveWallpaper !== null && scenicActiveWallpaper !== prefs.wallpaper);
    scenicActiveWallpaper = null;
    scenicSavedWallpaper = null;
    if (!scenicModeActive) return;
    scenicModeActive = false;
    document.body.classList.add('scenic-waking');
    document.body.classList.remove('scenic-mode');
    if (hadCustomScenicWall) applyThemeAndWall(false);
    syncMetricsWidget();
    if (prefs.haMode === 'tiles' || prefs.haMode === 'dock') fetchHaEntities();
    scenicWakeTimer = setTimeout(function () {
      scenicWakeTimer = null;
      document.body.classList.remove('scenic-waking');
    }, 1400);
    resetIdleDimTimer();
  }

  function renderDebugHud() {
    var hud = $('debugHud');
    if (!hud || !prefs.debugMode) return;
    var tabName = tab === 1 ? 'Apps' : (tab === 2 ? 'Inputs' : 'Home');
    var lines = [
      'DEBUG  |  FPS: ' + debugFps + ' (max ' + debugFrameMs + ' ms)',
      'FOCUS  |  ' + zone + ' \u00B7 ' + tabName + ' \u00B7 ' + index + '/' + view.length + ' \u00B7 key ' + debugLastKey,
      'CACHE  |  DOM ' + gridTiles.length + ' \u00B7 Apps ' + allApps.length + ' \u00B7 Inputs ' + allInputs.length + ' \u00B7 HA ' + haEntities.length + '/' + allHaEntities.length,
      'THEME  |  ' + (prefs.theme || 'liquid') + ' \u00B7 ' + (prefs.iconStyle || 'branded') + ' \u00B7 1080p'
    ];
    var cpuEl = $('mwCpu'), ramEl = $('mwRam'), tmpEl = $('mwTemp');
    if (cpuEl && cpuEl.textContent && cpuEl.textContent !== '--%') {
      lines.push('TV     |  CPU ' + cpuEl.textContent + ' \u00B7 RAM ' + (ramEl ? ramEl.textContent : '--') + ' \u00B7 Temp ' + (tmpEl ? tmpEl.textContent : '--'));
    }
    if (prefs.debugMode === 'expanded') {
      var heapStr = 'N/A';
      if (window.performance && performance.memory) {
        var usedMb = (performance.memory.usedJSHeapSize / 1048576).toFixed(1);
        var totMb = (performance.memory.totalJSHeapSize / 1048576).toFixed(1);
        heapStr = usedMb + '/' + totMb + ' MB';
      }
      var domCount = document.getElementsByTagName('*').length;
      lines.push('MEM    |  Heap ' + heapStr + ' \u00B7 DOM ' + domCount + ' \u00B7 Frost ' + Object.keys(frostCache).length + ' \u00B7 JFImgs ' + jfPreloadedImgs.length);
      lines.push('TIMERS |  HA:' + (haPollTimer ? '1' : '0') + ' Met:' + (metricsTimer ? '1' : '0') + ' WRot:' + (wallRotateTimer ? '1' : '0') + ' JFAuto:' + (jfAutoTimer ? '1' : '0') + ' Idle:' + (idleDimTimer ? '1' : '0'));
      var tCache = (tabDomCache[0] ? 1 : 0) + (tabDomCache[1] ? 1 : 0) + (tabDomCache[2] ? 1 : 0);
      lines.push('STATE  |  JFShelf:' + (jfShelfActive ? '1' : '0') + '(' + jfSuggestions.length + ') Scenic:' + (scenicModeActive ? '1' : '0') + ' TabCache:' + tCache + ' Covered:' + (covered ? '1' : '0'));
    }
    hud.textContent = lines.join('\n');
  }

  function startDebugLoop() {
    if (debugRafId) return;
    var frames = 0;
    var maxDt = 0;
    var lastSample = Date.now();
    var lastFrame = lastSample;
    function tick() {
      if (!prefs.debugMode || covered || document.hidden) {
        debugRafId = 0;
        return;
      }
      var now = Date.now();
      frames++;
      var dt = now - lastFrame;
      if (dt > maxDt) maxDt = dt;
      lastFrame = now;
      if (now - lastSample >= 1000) {
        debugFps = Math.round((frames * 1000) / (now - lastSample));
        debugFrameMs = maxDt;
        frames = 0;
        maxDt = 0;
        lastSample = now;
        renderDebugHud();
      }
      debugRafId = requestAnimationFrame(tick);
    }
    debugRafId = requestAnimationFrame(tick);
  }

  function stopDebugLoop() {
    if (debugRafId) {
      cancelAnimationFrame(debugRafId);
      debugRafId = 0;
    }
  }

  function syncDebugHud() {
    var hud = $('debugHud');
    var active = !!(prefs.debugMode && !covered && !document.hidden);
    if (hud) {
      hud.classList.toggle('visible', active);
      hud.setAttribute('aria-hidden', active ? 'false' : 'true');
    }
    if (active) {
      renderDebugHud();
      startDebugLoop();
    } else {
      stopDebugLoop();
    }
  }

  function syncMetricsWidget() {
    var el = $('metricsWidget');
    var mode = prefs.metricsMode || (prefs.showMetrics ? 'bars' : 'off');
    var show = !!(mode !== 'off' && tab === 0 && !covered && !document.hidden && !frameModeActive && !scenicModeActive && !sleepDimActive);
    syncDebugHud();
    if (el) {
      el.classList.toggle('visible', show);
      el.classList.toggle('compact', mode === 'compact');
      el.classList.toggle('right', prefs.metricsPos === 'right');
      el.setAttribute('aria-hidden', show ? 'false' : 'true');
    }
    if (show) {
      if (!metricsTimer) {
        fetchLiveMetrics();
        metricsTimer = setInterval(fetchLiveMetrics, 5000);
      }
    } else {
      stopMetricsPoll();
    }
  }

  function startTimers() {
    clearInterval(clockTimer);
    clearInterval(weatherTimer);
    clearTimeout(weatherBootTimer);
    clearInterval(shiftTimer);
    clearInterval(wallWatchTimer);
    clearInterval(haPollTimer);
    updateClock();
    weatherBootTimer = setTimeout(updateWeather, 900);
    clockTimer = setInterval(updateClock, 10000);
    weatherTimer = setInterval(updateWeather, 600000);
    shiftTimer = setInterval(stepPixelShift, 180000);
    wallWatchTimer = setInterval(checkWallpaperHealth, 10000);
    haPollTimer = setInterval(function () {
      var haVisible = haDrawerOpen || (tab === 0 && (prefs.haMode === 'tiles' || prefs.haMode === 'dock' || prefs.mediaWidgetEnabled));
      if (!covered && !document.hidden && !scenicModeActive && !sleepDimActive && !frameModeActive && !arrangeMode && !haArrangeMode && !okPressed && haVisible) {
        fetchHaEntities();
      }
    }, 10000);
    syncWallRotateTimer();
    resetIdleDimTimer();
    syncMetricsWidget();
    if (!haEntitiesLoaded && !haWarmTimer) {
      haWarmTimer = setTimeout(function () {
        haWarmTimer = null;
        if (!covered && !document.hidden) fetchHaEntities(function () {
          if (prefs.haMode === 'tiles' && tab === 0 && loaded) makeView(false);
        });
      }, 1200);
    }
  }

  function stopTimers() {
    clearInterval(clockTimer);
    clearInterval(weatherTimer);
    clearTimeout(weatherBootTimer);
    clearTimeout(channelsBootTimer);
    channelsBootTimer = null;
    clearTimeout(uncoverRefreshTimer);
    uncoverRefreshTimer = null;
    clearTimeout(haWarmTimer);
    haWarmTimer = null;
    clearInterval(shiftTimer);
    clearInterval(wallWatchTimer);
    clearInterval(haPollTimer);
    clearInterval(wallRotateTimer);
    wallRotateTimer = null;
    clearTimeout(idleDimTimer);
    idleDimTimer = null;
    clearTimeout(scenicTimer);
    scenicTimer = null;
    clearTimeout(scenicDelayTimer);
    scenicDelayTimer = null;
    clearInterval(scenicWallTimer);
    scenicWallTimer = null;
    clearTimeout(haSyncTimer);
    haSyncTimer = null;
    clearTimeout(heroTimer);
    clearInterval(mediaTickTimer);
    mediaTickTimer = null;
    stopJfAutoTimer();
    clearTimeout(jfCurtainTimer);
    jfCurtainTimer = null;
    for (var pw = 0; pw < tabPrewarmTimers.length; pw++) clearTimeout(tabPrewarmTimers[pw]);
    tabPrewarmTimers = [];
    clearTimeout(showTimer);
    clearTimeout(frostTimer);
    if (advScrollAnim) { cancelAnimationFrame(advScrollAnim); advScrollAnim = null; }
    stopMetricsPoll();
    stopPreview();
    showToken++;
  }

  function handleCovered(nowCovered) {
    var nextCov = !!nowCovered || !!document.hidden;
    if (nextCov === covered) return;
    covered = nextCov;
    document.body.classList.toggle('is-covered', covered);
    if (covered) {
      if (scenicModeActive) exitScenicMode();
      if (haDrawerOpen) closeHaDrawer(false);
      if (arrangeMode) cancelArrangeMode();
      clearHaOpening();
      resetKeys();
      stopTimers();
      finishEntrance();
      tabDomCache = [null, null, null];
      if (dockGlassCanvas) { dockGlassCanvas.width = 0; dockGlassCanvas.height = 0; dockGlassCanvas = null; dockGlassCtx = null; }
      if (frostCanvas) { frostCanvas.width = 0; frostCanvas.height = 0; frostCanvas = null; frostCtx = null; }
      var wpEl = $('wallpaper');
      if (wpEl) wpEl.style.backgroundImage = 'none';
      applyThemeAndWall(true);
    } else {
      // Returning from another app: Dock icons are already in DOM (0ms!),
      // refresh background, live HA states, & silently check catalogue after 1800ms.
      applyThemeAndWall(false);
      startTimers();
      if (jfShelfActive && prefs.jfEnabled !== false && jfSuggestions.length) {
        cycleJfShelf(1);
      }
      fetchHaEntities();
      if (!loaded) {
        loadCatalogue(null, false);
      } else {
        finishBootSplash();
        clearTimeout(uncoverRefreshTimer);
        uncoverRefreshTimer = setTimeout(function () {
          uncoverRefreshTimer = null;
          if (!covered && !document.hidden) loadCatalogue(null, true);
        }, 1800);
      }
    }
  }

  Glasshouse.onHome(function () {
    var hadOverlay = haDrawerOpen || arrangeMode || haSubArrangeMode || wallModalOpen || nightModalOpen || hideAppsModalOpen || hideHaModalOpen || mergeModalOpen || tileVisualsModalOpen || advModalOpen || haModeModalOpen || metricsModalOpen || searchOpen || !!panelMode;
    if (haDrawerOpen) closeHaDrawer(false);
    clearHaOpening();
    if (arrangeMode) cancelArrangeMode();
    if (haSubArrangeMode) cancelHaSubArrange();
    if (unmergeModalOpen) closeUnmergeModal();
    if (themeModalOpen) closeThemeModal();
    if (hideAppsModalOpen) closeHideAppsModal();
    if (svgModalOpen) closeSvgModal();
    if (hideHaModalOpen) closeHideHaModal();
    if (mergeModalOpen) closeMergeModal();
    if (tileVisualsModalOpen) closeTileVisualsModal();
    if (advModalOpen) closeAdvModal();
    if (haModeModalOpen) closeHaModeModal();
    if (widgetsModalOpen) closeWidgetsModal();
    if (mediaModalOpen) closeMediaModal();
    if (metricsModalOpen) closeMetricsModal();
    if (scenicModalOpen) closeScenicModal();
    if (nightModalOpen) closeNightModal();
    if (wallModalOpen) closeWallModal();
    if (searchOpen) closeSearch();
    if (panelMode) closePanel();
    var alreadyHome = loaded && tab === 0 && page === 0;
    zone = 'grid';
    tab = 0;
    nav = 1;
    page = 0;
    index = 0;
    lastGrid = 0;
    if (alreadyHome && !hadOverlay) {
      updateFocus(false);
      return;
    }
    if (alreadyHome) {
      updateFocus(false);
      return;
    }
    heroKey = '';
    makeView(false);
  });

  Glasshouse.onChanged(function () {
    channelsLoaded = false;
    loadCatalogue(null, true);
  });

  if (Glasshouse.storage && typeof Glasshouse.storage.onChange === 'function') {
    Glasshouse.storage.onChange(function () {
      Glasshouse.storage.all(function (err, all) {
        if (err || !all) return;
        var res = applyDashboardSettingsFromAll(all, true);
        if (res.anyChanged) {
          Glasshouse.storage.set(PREFS_KEY, prefs);
          syncDashboardSettingsToStorage(false);
          applyTileVisuals();
          applyScenicStyles();
          if (res.visualChanged) { tabDomCache = [null, null, null]; applyThemeAndWall(); }
          if (res.clockChanged) updateClock();
          if (res.weatherChanged) updateWeather();
          if (res.wallRotChanged) syncWallRotateTimer();
          if (res.metricsChanged) syncMetricsWidget();
          if (res.dockChanged && loaded) { tabDomCache = [null, null, null]; heroKey = ''; makeView(); }
          resetIdleDimTimer();
        }
      });
    });
  }

  Glasshouse.onCovered(function (isCov) {
    handleCovered(isCov);
  });

  function handleWheelStep(step, dir) {
    if (covered || document.hidden || !loaded || !step) return;
    if (frameModeActive) {
      exitFrameMode();
      return;
    }
    if (scenicModeActive) {
      exitScenicMode();
      return;
    }
    if (sleepDimActive) {
      sleepDimActive = false;
      if ($('sleepDim')) $('sleepDim').className = '';
      syncMetricsWidget();
      if (prefs.haMode === 'tiles' || prefs.haMode === 'dock') fetchHaEntities();
      resetIdleDimTimer();
      return;
    }
    resetIdleDimTimer();
    var now = Date.now();
    if (now - lastWheelAt < 55) return;
    lastWheelAt = now;
    if (dir === 'horizontal' || dir === 'vertical') wheelDirection = dir;
    var down = step > 0;
    var anyModal = wallModalOpen || scenicModalOpen || nightModalOpen || advModalOpen || mergeModalOpen || unmergeModalOpen ||
      hideAppsModalOpen || hideHaModalOpen || svgModalOpen || themeModalOpen || statusBarModalOpen || topShelfModalOpen || topShelfUsersModalOpen ||
      tileVisualsModalOpen || haModeModalOpen || metricsModalOpen || colorModalOpen || variantModalOpen ||
      inputColorModalOpen || haDrawerOpen || !!panelMode || searchOpen;
    if (!anyModal && zone !== 'grid') {
      zone = 'grid';
      updateFocus(false);
    }
    var activeDir = dir || wheelDirection;
    var k;
    if (anyModal) {
      k = down ? 40 : 38;
    } else if (activeDir === 'horizontal') {
      k = down ? 39 : 37;
    } else {
      k = down ? 40 : 38;
    }
    onKeyDown({ keyCode: k, preventDefault: function () {} });
  }

  if (typeof Glasshouse.onWheel === 'function') {
    Glasshouse.onWheel(handleWheelStep);
  } else {
    window.addEventListener('wheel', function (e) {
      if (covered || document.hidden || !loaded) return;
      var delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!delta) return;
      e.preventDefault();
      handleWheelStep(delta > 0 ? 1 : -1, wheelDirection);
    }, false);
  }

  document.addEventListener('visibilitychange', function () {
    handleCovered(Glasshouse.isCovered() || document.hidden);
  });

  window.addEventListener('resize', function () {
    cachedTabMetrics = null;
    wallSliderTrackW = 0;
    fitStage();
    positionTabLens();
    syncFrostPositions();
  });
  window.addEventListener('blur', resetKeys);
  document.addEventListener('keydown', onKeyDown, true);
  (function () {
    var si = $('searchInput');
    if (!si) return;
    si.addEventListener('input', onSearchInput);
    si.addEventListener('focus', function () { if (searchOpen) { searchZone = 'input'; renderSearchFocus(); } });
  })();

  document.addEventListener('keyup', onKeyUp, true);

  window.__glassTvStatus = function () {
    return {
      preview: !!window.__GLASSHOUSE_PREVIEW__,
      loaded: loaded,
      covered: covered,
      tab: tab,
      page: page,
      zone: zone,
      nav: nav,
      index: index,
      focusedTitle: view[index] ? view[index].title : '',
      theme: prefs.theme,
      effectiveTheme: effectiveTheme(),
      wallpaper: WALLPAPERS[prefs.wallpaper] ? WALLPAPERS[prefs.wallpaper].name : '',
      panel: panelMode,
      searchOpen: searchOpen,
      clock24: prefs.clock24,
      clockMode: prefs.clockMode,
      showWeather: prefs.showWeather !== false,
      showDate: prefs.showDate !== false,
      pixelShift: !!prefs.pixelShift,
      showTips: prefs.showTips,
      animSpeed: prefs.animSpeed,
      startupTab: prefs.startupTab,
      hideUnusedInputs: prefs.hideUnusedInputs !== false,
      statusBarModalOpen: statusBarModalOpen,
      nightMode: prefs.nightMode,
      nightActive: isNightActive(),
      nightModalOpen: nightModalOpen,
      colorModalOpen: colorModalOpen,
      variantModalOpen: variantModalOpen,
      inputColorModalOpen: inputColorModalOpen,
      haMode: prefs.haMode,
      haModeModalOpen: haModeModalOpen,
      advModalOpen: advModalOpen,
      tileVisualsModalOpen: tileVisualsModalOpen,
      mergeModalOpen: mergeModalOpen,
      hideAppsModalOpen: hideAppsModalOpen,
      themeModalOpen: themeModalOpen,
      unmergeModalOpen: unmergeModalOpen,
      customGroupsCount: (prefs.customGroups || []).length,
      hiddenAppCount: (prefs.hiddenAppIds || []).length,
      iconStyle: prefs.iconStyle,
      idleDimMin: prefs.idleDimMin,
      themesCount: THEMES.length,
      tileOpacity: prefs.tileOpacity,
      tileGloss: prefs.tileGloss,
      wallRotateMin: prefs.wallRotateMin,
      livePreview: prefs.livePreview !== false,
      haDrawerOpen: haDrawerOpen,
      haArrangeMode: haArrangeMode,
      haCount: haEntities.length,
      wallModalOpen: wallModalOpen,
      arrangeMode: arrangeMode,
      arrangeAppId: arrangeAppId,
      haOpening: haOpening,
      appOrderCount: prefs.appOrder.length,
      dockTitles: view.slice(0, 6).map(function (x) { return x.title; })
    };
  };

  // Boot (staged priority: 1. Top 6 Dock Icons -> 2. Background -> 3. Lower rows & secondary)
  fitStage();
  $('stageInner').addEventListener('scroll', lockStageScroll);
  $('stage').addEventListener('scroll', lockStageScroll);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      cachedTabMetrics = null;
      positionTabLens();
      syncFrostPositions();
    });
  }
  // Crash-recovery guard: if a previous Glass Style switch crashed the TV, reset to Liquid Glass cleanly
  try {
    if (sessionStorage.getItem('glasstv_theme_guard') === '1') {
      sessionStorage.removeItem('glasstv_theme_guard');
      prefs.theme = 'liquid';
      savePrefs();
    }
  } catch (e) {}

  covered = !!(Glasshouse.isCovered() || document.hidden);
  // Defer background until Stage 2 (after Dock Icons paint!)
  applyTileVisuals();
  applyScenicStyles();
  applyHaMode();
  applyThemeAndWall(true);
  if (!covered) startTimers();
  loadCatalogue(null, false);
  loadStorage(function () {
    applyHaMode();
    syncMetricsWidget();
    if (prefs.startupTab && prefs.startupTab !== tab && (prefs.startupTab === 1 || prefs.startupTab === 2)) {
      changeTab(prefs.startupTab);
    }
    scheduleTabPrewarm();
  });
  var tabPrewarmTimers = [];
  function scheduleTabPrewarm() {
    for (var i = 0; i < tabPrewarmTimers.length; i++) clearTimeout(tabPrewarmTimers[i]);
    tabPrewarmTimers = [];
    if (covered || document.hidden || scenicModeActive || sleepDimActive) return;
    var targets = [1, 2];
    for (var t = 0; t < targets.length; t++) {
      (function (targetTab, delay) {
        if (targetTab === tab || tabDomCache[targetTab]) return;
        tabPrewarmTimers.push(setTimeout(function () {
          if (covered || document.hidden || scenicModeActive || sleepDimActive) return;
          if (!loaded || targetTab === tab || tabDomCache[targetTab]) return;
          var grid = $('grid' + targetTab);
          if (!grid) return;
          var items = [];
          var secs = [];
          if (targetTab === 1) {
            items = getOrderedApps();
          } else if (targetTab === 2) {
            if (!channelsLoaded) loadChannels();
            var homeDashApp = arrFind(allApps, function (a) {
              var id = String(a.id || '').toLowerCase();
              var tt = String(a.title || '').toLowerCase();
              return id === 'com.webos.app.homeconnect' || a.brand === 'home' || tt.indexOf('home dashboard') !== -1;
            });
            var baseInputs = allInputs.concat(homeDashApp ? [homeDashApp] : []).concat([
              makeUtilityItem('settings', 'Control Center', 'Quick controls & appearance.'),
              makeUtilityItem('lghome', 'LG Home', 'Switch back to LG\u2019s default Home screen.')
            ]).concat(allChannels.slice(0, 24));
            var order = prefs.inputOrder || [];
            var orderedIn = baseInputs;
            if (order.length) {
              var byId = Object.create(null);
              for (var bi = 0; bi < baseInputs.length; bi++) byId[baseInputs[bi].id] = baseInputs[bi];
              var out = [];
              var seen = Object.create(null);
              for (var oi = 0; oi < order.length; oi++) {
                var it = byId[order[oi]];
                if (it && !seen[it.id]) { seen[it.id] = true; out.push(it); }
              }
              for (var bi2 = 0; bi2 < baseInputs.length; bi2++) {
                if (!seen[baseInputs[bi2].id]) out.push(baseInputs[bi2]);
              }
              orderedIn = out;
            }
            var favMap = Object.create(null);
            if (Array.isArray(prefs.favoriteChannels)) {
              for (var fi = 0; fi < prefs.favoriteChannels.length; fi++) favMap[prefs.favoriteChannels[fi]] = true;
            }
            var tvInputs = orderedIn.filter(function (d) { return d.kind === 'input' && d.port > 0 && !d.tuner && !isWirelessOrMiscInput(d) && !favMap[d.id] && !(prefs.hideUnusedInputs !== false && d.unused); });
            var favChannels = orderedIn.filter(function (d) { return !!favMap[d.id]; });
            var wireless = orderedIn.filter(function (d) { return !favMap[d.id] && (d.kind === 'utility' || d.kind === 'app' || (d.kind === 'input' && isWirelessOrMiscInput(d))); });
            var tvChannels = orderedIn.filter(function (d) { return !favMap[d.id] && ((d.kind === 'input' && !!d.tuner) || d.kind === 'channel'); });
            if (tvInputs.length) { secs.push({ title: 'TV Inputs', start: items.length, count: tvInputs.length }); for (var a1 = 0; a1 < tvInputs.length; a1++) items.push(tvInputs[a1]); }
            if (favChannels.length) { secs.push({ title: 'Favorites', start: items.length, count: favChannels.length }); for (var a2 = 0; a2 < favChannels.length; a2++) items.push(favChannels[a2]); }
            if (wireless.length) { secs.push({ title: 'Wireless & Devices', start: items.length, count: wireless.length }); for (var a3 = 0; a3 < wireless.length; a3++) items.push(wireless[a3]); }
            if (tvChannels.length) { secs.push({ title: 'Live TV & Channels', start: items.length, count: tvChannels.length }); for (var a4 = 0; a4 < tvChannels.length; a4++) items.push(tvChannels[a4]); }
          }
          if (!items.length) return;
          var forceNative = prefs.iconStyle === 'native';
          var frag = document.createDocumentFragment();
          var tiles = [];
          var secIdx = 0;
          for (var j = 0; j < items.length; j++) {
            if (targetTab === 2 && secIdx < secs.length && j === secs[secIdx].start) {
              var hdr = document.createElement('div');
              hdr.className = 'grid-section-hdr' + (secIdx === 0 ? ' first' : '');
              text(hdr, secs[secIdx].title);
              frag.appendChild(hdr);
              secIdx++;
            }
            var tEl = createTileElement(items[j], j, forceNative);
            tiles.push(tEl);
            frag.appendChild(tEl);
          }
          grid.innerHTML = '';
          grid.appendChild(frag);
          tabDomCache[targetTab] = {
            mounted: true,
            view: items,
            gridTiles: tiles,
            inputSections: secs
          };
        }, delay));
      })(targets[t], 1800 + t * 1000);
    }
  }

  // Hard failsafe so boot splash can never freeze the launcher after TV restart
  setTimeout(finishBootSplash, 2200);
})();
