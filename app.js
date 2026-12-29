const ROTATE_INTERVAL_MS = 10 * 60 * 1000;
const VARIANT_SWITCH_INTERVAL_MS = 8 * 60 * 1000;
const sourceDefinitions = [
  {
    name: "Al Jazeera English",
    shortName: "AJ",
    videoId: "gCNeDWCI0vo",
    flagKey: "qa",
    regionLabel: "Doha",
    timeZone: "Asia/Qatar",
  },
  {
    name: "TRT World",
    shortName: "TRT",
    videoId: "adUSssjOCLY",
    flagKey: "tr",
    regionLabel: "Ankara",
    timeZone: "Europe/Istanbul",
  },
  {
    name: "CNN Türk",
    shortName: "CNN TR",
    videoId: "6N8_r2uwLEc",
    flagKey: "tr",
    regionLabel: "Istanbul",
    timeZone: "Europe/Istanbul",
  },
  {
    name: "Arise News",
    shortName: "Arise",
    videoId: "wqAwGhKnkjc",
    flagKey: "ng",
    regionLabel: "Lagos",
    timeZone: "Africa/Lagos",
  },
  {
    name: "Citizen TV Kenya",
    shortName: "Citizen",
    videoId: "gyp8Onb4vmk",
    flagKey: "ke",
    regionLabel: "Nairobi",
    timeZone: "Africa/Nairobi",
  },
  {
    name: "DW News",
    shortName: "DW",
    videoId: "LuKwFajn37U",
    flagKey: "de",
    regionLabel: "Bonn",
    timeZone: "Europe/Berlin",
  },
  {
    name: "FRANCE 24",
    shortName: "F24",
    videoId: "a47ckXKZjxI",
    flagKey: "fr",
    regionLabel: "Paris",
    timeZone: "Europe/Paris",
  },
  {
    name: "CNA",
    shortName: "CNA",
    videoId: "-PWMxjBgr0k",
    flagKey: "sg",
    regionLabel: "Singapore",
    timeZone: "Asia/Singapore",
  },
  {
    name: "CNA Originals",
    shortName: "CNA O",
    videoId: "9Y4kOQk_K3Y",
    flagKey: "sg",
    regionLabel: "Singapore",
    timeZone: "Asia/Singapore",
  },
  {
    name: "NTN24",
    shortName: "NTN24",
    videoId: "GNyQH9R1_V0",
    flagKey: "co",
    regionLabel: "Bogota",
    timeZone: "America/Bogota",
  },
  {
    name: "teleSUR",
    shortName: "teleSUR",
    videoId: "cOsv8sEoMAY",
    flagKey: "ve",
    regionLabel: "Caracas",
    timeZone: "America/Caracas",
  },
  {
    name: "TN",
    shortName: "TN",
    videoId: "cb12KmMMDJA",
    flagKey: "ar",
    regionLabel: "Buenos Aires",
    timeZone: "America/Argentina/Buenos_Aires",
  },
  {
    name: "Milenio",
    shortName: "Milenio",
    videoId: "oPy8a-TCjzA",
    flagKey: "mx",
    regionLabel: "Mexico City",
    timeZone: "America/Mexico_City",
  },
  {
    name: "CNN",
    shortName: "CNN",
    videoId: "GotlA1KKWoo",
    flagKey: "us",
    regionLabel: "Atlanta",
    timeZone: "America/New_York",
  },
  {
    name: "CNN en Español",
    shortName: "CNN ES",
    videoId: "Qr61waJ6AZg",
    flagKey: "us", // US-based CNN Spanish-language feed; not Spain
    regionLabel: "Atlanta",
    timeZone: "America/New_York",
  },
  {
    name: "Fox News",
    shortName: "Fox",
    videoId: "C96oohpWBGw",
    flagKey: "us",
    regionLabel: "New York",
    timeZone: "America/New_York",
  },
  {
    name: "Noticias Telemundo",
    shortName: "Telemundo",
    videoId: "c660thEPeeY",
    flagKey: "us",
    regionLabel: "Miami",
    timeZone: "America/New_York",
  },
  {
    name: "Bloomberg Business News",
    shortName: "Bloomberg",
    videoId: "QB5BNdBFujE",
    flagKey: "us",
    regionLabel: "New York",
    timeZone: "America/New_York",
  },
  {
    name: "Yahoo Finance",
    shortName: "Yahoo",
    videoId: "KQp-e_XQnDE",
    captionsDefaultOn: true,
    flagKey: "us",
    regionLabel: "New York",
    timeZone: "America/New_York",
  },
  {
    name: "ABC News Australia",
    shortName: "ABC",
    videoId: "vOTiJkg1voo",
    flagKey: "au",
    regionLabel: "Ultimo",
    timeZone: "Australia/Sydney",
  },
  {
    name: "7NEWS",
    shortName: "7NEWS",
    videoId: "XVzArIxYnKM",
    flagKey: "au",
    regionLabel: "Sydney",
    timeZone: "Australia/Sydney",
  },
  {
    name: "CBC News",
    shortName: "CBC",
    videoId: "5vfaDsMhCF4",
    flagKey: "ca",
    regionLabel: "Toronto",
    timeZone: "America/Toronto",
  },
  {
    name: "RTVE 24H",
    shortName: "RTVE",
    videoId: "b4tE5aKhtlg",
    flagKey: "es",
    regionLabel: "Madrid",
    timeZone: "Europe/Madrid",
  },
  {
    name: "Africanews English",
    shortName: "AF",
    videoId: "NQjabLGdP5g",
    flagKey: "cg",
    regionLabel: "Pointe-Noire",
    timeZone: "Africa/Brazzaville",
  },
  {
    name: "Euronews English",
    shortName: "EN",
    videoId: "pykpO5kQJ98",
    flagKey: "eu",
    regionLabel: "Lyon",
    timeZone: "Europe/Paris",
  },
  {
    name: "TVP World",
    shortName: "TVP",
    videoId: "tvXWIgsWuK0",
    flagKey: "pl",
    regionLabel: "Warsaw",
    timeZone: "Europe/Warsaw",
  },
  {
    name: "Phoenix InfoNews",
    shortName: "PHX",
    videoId: "Ry--eMIjYLQ",
    flagKey: "hk",
    regionLabel: "Hong Kong",
    timeZone: "Asia/Hong_Kong",
  },
  {
    name: "WION LIVE",
    shortName: "WION",
    videoId: "vfszY1JYbMc",
    flagKey: "in",
    regionLabel: "Noida",
    timeZone: "Asia/Kolkata",
  },
  {
    name: "GB News",
    shortName: "GB",
    videoId: "EDbWwVR7i9Q",
    flagKey: "gb",
    regionLabel: "London",
    timeZone: "Europe/London",
  },
  {
    name: "BBC News Arabic",
    shortName: "BBC AR",
    videoId: "O1pGmVtj2Y8",
    flagKey: "gb",
    regionLabel: "London",
    timeZone: "Europe/London",
  },
  {
    name: "Sky News",
    shortName: "Sky",
    videoId: "umLWFz4izTM",
    flagKey: "gb",
    regionLabel: "London",
    timeZone: "Europe/London",
  },
  {
    name: "Arirang TV",
    shortName: "Arirang",
    videoId: "hvVlyZ5GiE8",
    flagKey: "kr",
    regionLabel: "Seoul",
    timeZone: "Asia/Seoul",
  },
  {
    name: "NHK WORLD-JAPAN",
    shortName: "NHK",
    videoId: "IimtbuqYIE8",
    flagKey: "jp",
    regionLabel: "Tokyo",
    timeZone: "Asia/Tokyo",
  },
  {
    name: "TBS NEWS DIG",
    shortName: "TBS",
    videoId: "Anr15FA9OCI",
    flagKey: "jp",
    regionLabel: "Tokyo",
    timeZone: "Asia/Tokyo",
  },
  {
    name: "ABC News",
    shortName: "ABC US",
    videoId: "KQhNZQ_Uag8",
    flagKey: "us",
    regionLabel: "New York",
    timeZone: "America/New_York",
  },
  {
    name: "Channels TV",
    shortName: "Channels",
    videoId: "W8nThq62Vb4",
    flagKey: "ng",
    regionLabel: "Lagos",
    timeZone: "Africa/Lagos",
  },
  {
    name: "Al Arabiya",
    shortName: "Arabiya",
    videoId: "n7eQejkXbnM",
    flagKey: "sa",
    regionLabel: "Riyadh",
    timeZone: "Asia/Riyadh",
  },
  {
    name: "CGTN",
    shortName: "CGTN",
    videoId: "0i7n3r01L2U",
    flagKey: "cn",
    regionLabel: "Beijing",
    timeZone: "Asia/Shanghai",
  },
  {
    name: "CCTV 4 AS",
    shortName: "CCTV 4 AS",
    videoId: "cAqktxCy0ls",
    flagKey: "cn",
    regionLabel: "Beijing",
    timeZone: "Asia/Shanghai",
  },
  {
    name: "CCTV 4 AM",
    shortName: "CCTV 4 AM",
    videoId: "fMbq8IaIDxk",
    flagKey: "cn",
    regionLabel: "Washington, D.C.",
    timeZone: "America/New_York",
  },
];

function shuffledCopy(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }
  return shuffled;
}

function createRandomChannelGroups(sources) {
  const shuffledSources = shuffledCopy(sources);
  const totalGroups = 6;
  const baseGroupSize = Math.floor(sources.length / totalGroups);
  const extraSources = sources.length % totalGroups;
  const groupSizes = shuffledCopy(
    Array.from(
      { length: totalGroups },
      (_, index) => baseGroupSize + (index < extraSources ? 1 : 0)
    )
  );
  let sourceIndex = 0;

  return groupSizes.map((size, groupIndex) => {
    const variants = shuffledSources.slice(sourceIndex, sourceIndex + size);
    sourceIndex += size;
    return {
      key: `random-group-${groupIndex + 1}`,
      name: variants.map((variant) => variant.name).join(" / "),
      switchLabel: `Switch ${variants
        .map((variant) => variant.shortName)
        .join("/")}`,
      switchIntervalMs: VARIANT_SWITCH_INTERVAL_MS,
      variants,
    };
  });
}

const channels = createRandomChannelGroups(sourceDefinitions);

const grid = document.getElementById("grid");
const template = document.getElementById("tileTemplate");
const statusText = document.getElementById("statusText");
const protocolWarning = document.getElementById("protocolWarning");
const rotationCountdown = document.getElementById("rotationCountdown");
const nextAudioBtn = document.getElementById("nextAudioBtn");
const muteAllBtn = document.getElementById("muteAllBtn");
const pauseFeedsBtn = document.getElementById("pauseFeedsBtn");
const playerWrapResizeObserver =
  typeof ResizeObserver === "function"
    ? new ResizeObserver((entries) => {
        entries.forEach((entry) => {
          updatePlayerFrameFit(entry.target);
        });
      })
    : null;

let activeIndex = -1;
let rotationTimer = null;
let rotationStartAt = null;
let rotationCountdownTimer = null;
let feedsPaused = false;
const variantIndices = {};
const variantTimers = {};
const variantNextSwitchAt = {};
const audioVariantPointers = {};
let audioActivationToken = 0;
const LOUD_CHANNEL_VOLUME_OVERRIDES = {
  "wqAwGhKnkjc": 50, // Arise News
  W8nThq62Vb4: 50, // Channels TV
};
const TIME_FORMATTERS = {};

function captionsDefaultOn(videoId) {
  return sourceDefinitions.some(
    (source) => source.videoId === videoId && source.captionsDefaultOn,
  );
}

function buildEmbedUrl(videoId) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "1",
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    enablejsapi: "1",
  });
  if (captionsDefaultOn(videoId)) {
    params.set("cc_load_policy", "1");
    params.set("cc_lang_pref", "en");
  }
  if (window.location.protocol.startsWith("http")) {
    params.set("origin", window.location.origin);
  }
  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function buildThumbnailUrl(videoId) {
  if (typeof videoId !== "string" || videoId.length === 0) {
    return "";
  }
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
}

function updatePlayerThumbnail(frame, videoId) {
  const playerWrap = frame?.closest(".playerWrap");
  if (!playerWrap) {
    return;
  }
  const thumbnailUrl = buildThumbnailUrl(videoId);
  if (!thumbnailUrl) {
    playerWrap.style.removeProperty("--player-thumbnail");
    return;
  }
  playerWrap.style.setProperty("--player-thumbnail", `url("${thumbnailUrl}")`);
}

function getChannelIndexByKey(channelKey) {
  return channels.findIndex((channel) => channel.key === channelKey);
}

function getCurrentVariant(channelKey) {
  const channel = channels[getChannelIndexByKey(channelKey)];
  if (!channel?.variants?.length) {
    return null;
  }
  const index = variantIndices[channelKey] ?? 0;
  return channel.variants[index] ?? channel.variants[0];
}

function getChannelSource(channel, explicitSource = null) {
  if (!channel) {
    return null;
  }
  if (explicitSource) {
    return explicitSource;
  }
  if (channel.variants?.length) {
    return getCurrentVariant(channel.key);
  }
  return channel;
}

function getDisplayChannelName(index) {
  const channel = channels[index];
  if (!channel) {
    return "";
  }
  if (channel.variants?.length) {
    return getCurrentVariant(channel.key)?.name ?? channel.name;
  }
  return channel.name;
}

function getCurrentVideoId(channel) {
  if (channel.variants?.length) {
    const variant = getCurrentVariant(channel.key);
    return variant?.videoId ?? "";
  }
  return channel.videoId;
}

function getVariantSwitchIntervalMs(channelKey) {
  const channel = channels[getChannelIndexByKey(channelKey)];
  if (!channel?.variants?.length) {
    return channel?.switchIntervalMs ?? VARIANT_SWITCH_INTERVAL_MS;
  }
  const currentVariant = getCurrentVariant(channelKey);
  return (
    currentVariant?.switchIntervalMs ??
    channel?.switchIntervalMs ??
    VARIANT_SWITCH_INTERVAL_MS
  );
}

function getTargetVolumeForChannelIndex(index) {
  const channel = channels[index];
  if (!channel) {
    return 100;
  }
  const videoId = getCurrentVideoId(channel);
  return LOUD_CHANNEL_VOLUME_OVERRIDES[videoId] ?? 100;
}

function getRegionTimeMeta(channel, explicitSource = null) {
  const source = getChannelSource(channel, explicitSource);
  if (!source) {
    return null;
  }
  return {
    regionLabel: source.regionLabel ?? source.name,
    timeZone: source.timeZone,
  };
}

function getCurrentFlagKey(channel, explicitSource = null) {
  return getChannelSource(channel, explicitSource)?.flagKey ?? "";
}

function syncTileFlagBackground(tile, flagKey) {
  if (!tile) {
    return;
  }
  if (flagKey) {
    tile.dataset.flag = flagKey;
    return;
  }
  delete tile.dataset.flag;
}

function getTimeForTimeZone(timeZone) {
  if (!timeZone) {
    return "--:--";
  }
  if (!TIME_FORMATTERS[timeZone]) {
    TIME_FORMATTERS[timeZone] = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
    });
  }
  return TIME_FORMATTERS[timeZone].format(new Date());
}

function syncTilePresentation(
  tile,
  channel,
  explicitSource = null,
  { syncVideo = false, forceReload = false } = {},
) {
  const source = getChannelSource(channel, explicitSource);
  if (!tile || !channel || !source) {
    if (tile) {
      syncTileFlagBackground(tile, "");
    }
    return null;
  }
  const frame = tile.querySelector(".playerFrame");
  const channelName = tile.querySelector(".channelName");
  const regionClock = tile.querySelector(".regionClock");
  if (channelName) {
    channelName.textContent = source.name ?? channel.name ?? "";
  }
  if (frame) {
    frame.dataset.channelKey = channel.key;
    frame.title = `${source.name ?? channel.name ?? ""} Live`;
    if (syncVideo && source.videoId) {
      switchFrameVideo(frame, source.videoId, { forceReload });
    } else {
      frame.dataset.currentVideoId = source.videoId ?? "";
      updatePlayerThumbnail(frame, source.videoId ?? "");
    }
  }
  syncTileFlagBackground(tile, getCurrentFlagKey(channel, source));
  const meta = getRegionTimeMeta(channel, source);
  if (!meta?.regionLabel || !meta?.timeZone) {
    if (regionClock) {
      regionClock.hidden = true;
    }
    updateTileHeaderCompression(tile);
    return source;
  }
  if (regionClock) {
    regionClock.hidden = false;
    regionClock.textContent = `${meta.regionLabel} ${getTimeForTimeZone(meta.timeZone)}`;
  }
  updateTileHeaderCompression(tile);
  return source;
}

function updateTileRegionClock(channelKey) {
  const channelIndex = getChannelIndexByKey(channelKey);
  const channel = channels[channelIndex];
  const tile = document.querySelector(`.tile[data-channel-key="${channelKey}"]`);
  if (!channel || !tile) {
    return;
  }
  syncTilePresentation(tile, channel);
}

function updateAllRegionClocks() {
  channels.forEach((channel) => {
    updateTileRegionClock(channel.key);
  });
}

function updateTileHeaderCompression(tile) {
  if (!tile) {
    return;
  }
  const channelMain = tile.querySelector(".channelMain");
  if (!channelMain) {
    return;
  }
  const isOverflowing = channelMain.scrollWidth > channelMain.clientWidth + 1;
  tile.classList.toggle("compactHeader", isOverflowing);
}

function updateAllTileHeaderCompression() {
  document.querySelectorAll(".tile").forEach((tile) => {
    updateTileHeaderCompression(tile);
  });
}

function updatePlayerFrameFit(playerWrap) {
  if (!playerWrap) {
    return;
  }
  const frame = playerWrap.querySelector(".playerFrame");
  if (!frame) {
    return;
  }
  const availableWidth = playerWrap.clientWidth;
  const availableHeight = playerWrap.clientHeight;
  if (!availableWidth || !availableHeight) {
    frame.style.removeProperty("width");
    frame.style.removeProperty("height");
    return;
  }
  const aspectRatio = 16 / 9;
  let frameWidth = availableWidth;
  let frameHeight = frameWidth / aspectRatio;
  if (frameHeight > availableHeight) {
    frameHeight = availableHeight;
    frameWidth = frameHeight * aspectRatio;
  }
  frame.style.width = `${frameWidth}px`;
  frame.style.height = `${frameHeight}px`;
}

function updateAllPlayerFrameFits() {
  document.querySelectorAll(".playerWrap").forEach((playerWrap) => {
    updatePlayerFrameFit(playerWrap);
  });
}

function syncVariantUiByChannelKey(channelKey, explicitSource = null) {
  const channel = channels[getChannelIndexByKey(channelKey)];
  if (!channel?.variants?.length) {
    return;
  }
  const tile = document.querySelector(`.tile[data-channel-key="${channelKey}"]`);
  if (!tile) {
    return;
  }
  syncTilePresentation(tile, channel, explicitSource);
}

function handleYouTubePlayerMessage(event) {
  if (!event.origin.includes("youtube.com")) {
    return;
  }
  const frame = [...document.querySelectorAll(".playerFrame")].find(
    (candidate) => candidate.contentWindow === event.source,
  );
  if (!frame) {
    return;
  }

  let payload = event.data;
  if (typeof payload === "string") {
    if (!payload.startsWith("{")) {
      return;
    }
    try {
      payload = JSON.parse(payload);
    } catch {
      return;
    }
  }

  const channelKey = frame.dataset.channelKey;
  const channel = channels[getChannelIndexByKey(channelKey)];
  const reportedVideoId = payload.info?.videoData?.video_id;
  const currentVideoId = frame.dataset.currentVideoId ?? "";
  const expectedVideoId = frame.dataset.expectedVideoId ?? "";
  const isAwaitingExpectedVideo =
    expectedVideoId.length > 0 && expectedVideoId !== currentVideoId;
  const isExpectedVideoPending = expectedVideoId.length > 0;
  if (
    channelKey &&
    channel?.variants?.length &&
    typeof reportedVideoId === "string" &&
    reportedVideoId.length > 0
  ) {
    if (
      isExpectedVideoPending &&
      reportedVideoId !== expectedVideoId &&
      frame.dataset.playerReady === "true" &&
      frame.dataset.retryVideoId !== expectedVideoId
    ) {
      frame.dataset.retryVideoId = expectedVideoId;
      sendPlayerCommand(frame, "loadVideoById", [expectedVideoId]);
    }
    if (isAwaitingExpectedVideo && reportedVideoId !== expectedVideoId) {
      return;
    }
    if (
      reportedVideoId !== currentVideoId &&
      reportedVideoId !== expectedVideoId
    ) {
      return;
    }
    if (reportedVideoId === expectedVideoId) {
      frame.dataset.expectedVideoId = "";
      frame.dataset.switchRequestedAt = "0";
      frame.dataset.pendingVideoId = "";
      frame.dataset.retryVideoId = "";
    }
    const matchedIndex = channel.variants.findIndex(
      (variant) => variant.videoId === reportedVideoId,
    );
    if (matchedIndex >= 0) {
      const matchedVariant = channel.variants[matchedIndex];
      if (!matchedVariant) {
        return;
      }
      const didChangeVariant = variantIndices[channelKey] !== matchedIndex;
      variantIndices[channelKey] = matchedIndex;
      syncVariantUiByChannelKey(channelKey, matchedVariant);
      if (didChangeVariant) {
        scheduleVariantSwitch(channelKey);
      }
    }
  }
  if (payload.event === "onReady") {
    frame.dataset.playerReady = "true";
    sendPlayerCommand(frame, "addEventListener", ["onApiChange"]);
    sendPlayerCommand(frame, "addEventListener", ["onStateChange"]);
    const pendingVideoId = frame.dataset.pendingVideoId;
    if (pendingVideoId && pendingVideoId === currentVideoId) {
      sendPlayerCommand(frame, "loadVideoById", [pendingVideoId]);
    }
    const channelIndex = getChannelIndexByKey(channelKey);
    if (channelIndex >= 0 && channelIndex === activeIndex) {
      maximizeAndStabilizeAudio(frame, channelIndex, audioActivationToken);
    } else {
      sendPlayerCommand(frame, "mute");
    }
  }
  if (["onReady", "onApiChange", "onStateChange"].includes(payload.event)) {
    applyCaptionPolicyForFrame(frame, { loadModule: payload.event !== "onApiChange" });
  }
}

function sendPlayerCommand(iframe, func, args = []) {
  iframe.contentWindow?.postMessage(
    JSON.stringify({ event: "command", func, args }),
    "https://www.youtube.com",
  );
}

function applyCaptionPolicyForFrame(frame, { loadModule = true } = {}) {
  if (captionsDefaultOn(frame.dataset.currentVideoId)) {
    if (loadModule) {
      sendPlayerCommand(frame, "loadModule", ["captions"]);
    }
    sendPlayerCommand(frame, "setOption", ["captions", "track", { languageCode: "en" }]);
  } else {
    if (loadModule) {
      sendPlayerCommand(frame, "unloadModule", ["captions"]);
    }
    sendPlayerCommand(frame, "setOption", ["captions", "track", {}]);
  }
}

function applyCaptionPolicyAll() {
  document.querySelectorAll(".playerFrame").forEach((frame) => {
    applyCaptionPolicyForFrame(frame);
  });
}

function syncTileAudioStatusText(tile, statusText, shouldAnnounce = false) {
  if (!tile) {
    return;
  }
  const audioStatusText = tile.querySelector(".audioStatusText");
  if (!audioStatusText) {
    return;
  }
  if (shouldAnnounce) {
    audioStatusText.setAttribute("aria-live", "polite");
    audioStatusText.setAttribute("aria-atomic", "true");
  } else {
    audioStatusText.removeAttribute("aria-live");
    audioStatusText.removeAttribute("aria-atomic");
  }
  audioStatusText.textContent = statusText;
}

function setAudioBadgeState(
  badge,
  isAudioOn,
  statusText = isAudioOn ? "Audio On" : "",
  shouldAnnounce = false,
) {
  if (!badge) {
    return;
  }
  badge.hidden = !isAudioOn;
  badge.textContent = isAudioOn ? "Audio On" : "";
  syncTileAudioStatusText(badge.closest(".tile"), statusText, shouldAnnounce);
}

function switchFrameVideo(frame, videoId, { forceReload = false } = {}) {
  if (!frame || !videoId) {
    return;
  }
  const currentVideoId = frame.dataset.currentVideoId ?? "";
  if (!forceReload && currentVideoId === videoId) {
    return;
  }
  frame.dataset.expectedVideoId = videoId;
  frame.dataset.switchRequestedAt = String(Date.now());

  const hasEmbedPlayer = frame.src.includes("youtube.com/embed/");
  if (!forceReload && hasEmbedPlayer && currentVideoId) {
    frame.dataset.pendingVideoId = videoId;
    frame.dataset.retryVideoId = "";
    sendPlayerCommand(frame, "loadVideoById", [videoId]);
  } else {
    frame.dataset.pendingVideoId = "";
    frame.dataset.playerReady = "false";
    frame.src = buildEmbedUrl(videoId);
  }
  frame.dataset.currentVideoId = videoId;
  applyCaptionPolicyForFrame(frame);
  updatePlayerThumbnail(frame, videoId);
}

function maximizeAndStabilizeAudio(frame, expectedIndex, token) {
  if (!frame) {
    return;
  }

  if (feedsPaused || activeIndex !== expectedIndex || audioActivationToken !== token) {
    return;
  }
  sendPlayerCommand(frame, "setVolume", [getTargetVolumeForChannelIndex(expectedIndex)]);
  sendPlayerCommand(frame, "unMute");
  sendPlayerCommand(frame, "playVideo");
}

function setAudioState(nextActiveIndex) {
  const activationToken = ++audioActivationToken;
  const tiles = [...document.querySelectorAll(".tile")];
  tiles.forEach((tile, index) => {
    const frame = tile.querySelector(".playerFrame");
    const badge = tile.querySelector(".audioBadge");
    const channelKey = tile.dataset.channelKey;
    const channel = channels[index];
    applyCaptionPolicyForFrame(frame);
    if (index === nextActiveIndex) {
      if (channel?.variants?.length && variantTimers[channelKey]) {
        clearTimeout(variantTimers[channelKey]);
        variantTimers[channelKey] = null;
        variantNextSwitchAt[channelKey] = null;
      }
      maximizeAndStabilizeAudio(frame, nextActiveIndex, activationToken);
      tile.classList.add("active");
      setAudioBadgeState(badge, true, "Audio On", true);
    } else {
      if (
        channel?.variants?.length &&
        !feedsPaused &&
        !variantTimers[channelKey]
      ) {
        scheduleVariantSwitch(channelKey);
      }
      sendPlayerCommand(frame, "mute");
      tile.classList.remove("active");
      setAudioBadgeState(badge, false, "Muted");
    }
  });
}

function formatNextRotationText() {
  if (rotationStartAt === null || activeIndex < 0) {
    return "Click a tile header to start audio rotation (10-minute interval).";
  }
  const nextAt = new Date(rotationStartAt + ROTATE_INTERVAL_MS);
  return `Audio: ${getDisplayChannelName(activeIndex)}. Next rotation at ${nextAt.toLocaleTimeString()}.`;
}

function updateRotationCountdown() {
  if (feedsPaused) {
    rotationCountdown.textContent = "Next audio rotation in paused";
    return;
  }
  if (rotationStartAt === null || activeIndex < 0) {
    rotationCountdown.textContent = "Next audio rotation in --:--";
    return;
  }
  const remainingMs = Math.max(0, rotationStartAt + ROTATE_INTERVAL_MS - Date.now());
  const totalSeconds = Math.ceil(remainingMs / 1000);
  const mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const ss = String(totalSeconds % 60).padStart(2, "0");
  rotationCountdown.textContent = `Next audio rotation in ${mm}:${ss}`;
}

function updateVariantCountdowns() {
  channels.forEach((channel) => {
    if (!channel.variants?.length) {
      return;
    }
    const tile = document.querySelector(`.tile[data-channel-key="${channel.key}"]`);
    if (!tile) {
      return;
    }
    const countdownEl = tile.querySelector(".variantCountdown");
    if (!countdownEl) {
      return;
    }
    const nextAt = variantNextSwitchAt[channel.key];
    if (feedsPaused) {
      countdownEl.textContent = "paused";
      return;
    }
    if (getChannelIndexByKey(channel.key) === activeIndex) {
      if (rotationStartAt === null) {
        countdownEl.textContent = "--:--";
        return;
      }
      const remainingMs = Math.max(
        0,
        rotationStartAt + ROTATE_INTERVAL_MS - Date.now(),
      );
      const totalSeconds = Math.ceil(remainingMs / 1000);
      const mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
      const ss = String(totalSeconds % 60).padStart(2, "0");
      countdownEl.textContent = `${mm}:${ss}`;
      return;
    }
    if (!nextAt) {
      countdownEl.textContent = "--:--";
      return;
    }
    const remainingMs = Math.max(0, nextAt - Date.now());
    const totalSeconds = Math.ceil(remainingMs / 1000);
    const mm = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const ss = String(totalSeconds % 60).padStart(2, "0");
    countdownEl.textContent = `${mm}:${ss}`;
    updateTileHeaderCompression(tile);
  });
}

function startRotationCountdownTicker() {
  if (rotationCountdownTimer) {
    clearInterval(rotationCountdownTimer);
  }
  rotationCountdownTimer = setInterval(() => {
    updateRotationCountdown();
    updateVariantCountdowns();
    updateAllRegionClocks();
    updateAllTileHeaderCompression();
  }, 1000);
  updateRotationCountdown();
  updateVariantCountdowns();
  updateAllRegionClocks();
  updateAllTileHeaderCompression();
}

function applyActiveChannel(index, initiatedByUser) {
  if (feedsPaused) {
    return;
  }
  const targetChannel = channels[index];
  if (!targetChannel) {
    return;
  }

  activeIndex = index;
  if (!initiatedByUser && targetChannel.variants?.length) {
    advanceVariantOnAutoRotation(targetChannel.key);
  }
  rotationStartAt = Date.now();
  setAudioState(activeIndex);
  const activeFrame = document.querySelector(
    `.tile[data-channel-key="${targetChannel.key}"] .playerFrame`,
  );
  const expectedActiveIndex = activeIndex;
  const activationToken = audioActivationToken;
  setTimeout(() => {
    maximizeAndStabilizeAudio(activeFrame, expectedActiveIndex, activationToken);
  }, 1200);
  statusText.textContent = formatNextRotationText();

  if (rotationTimer) {
    clearTimeout(rotationTimer);
  }
  rotationTimer = setTimeout(() => {
    applyActiveChannel((activeIndex + 1) % channels.length, false);
  }, ROTATE_INTERVAL_MS);
  updateRotationCountdown();

  if (initiatedByUser) {
    const nextAt = new Date(rotationStartAt + ROTATE_INTERVAL_MS);
    statusText.textContent = `Audio switched to ${getDisplayChannelName(index)}. Next rotation at ${nextAt.toLocaleTimeString()}.`;
  }
}

function switchToNextAudioNow() {
  if (feedsPaused) {
    return;
  }
  if (!channels.length) {
    return;
  }
  if (activeIndex < 0) {
    applyActiveChannel(0, true);
    return;
  }
  applyActiveChannel((activeIndex + 1) % channels.length, true);
}

function renderVariantTile(channelKey) {
  const channelIndex = getChannelIndexByKey(channelKey);
  const channel = channels[channelIndex];
  if (!channel?.variants?.length) {
    return;
  }
  const tile = document.querySelector(`.tile[data-channel-key="${channelKey}"]`);
  if (!tile) {
    return;
  }
  const frame = tile.querySelector(".playerFrame");
  if (!frame) {
    return;
  }
  const variant = getCurrentVariant(channelKey);
  if (!variant) {
    return;
  }
  syncTilePresentation(tile, channel, variant, { syncVideo: true });
  setTimeout(() => {
    applyCaptionPolicyForFrame(frame);
  }, 1800);

  if (channelIndex === activeIndex) {
    setTimeout(() => {
      maximizeAndStabilizeAudio(frame, channelIndex, audioActivationToken);
    }, 900);
  } else {
    sendPlayerCommand(frame, "mute");
    setTimeout(() => {
      if (channelIndex !== activeIndex) {
        sendPlayerCommand(frame, "mute");
      }
    }, 900);
  }
}

function scheduleVariantSwitch(channelKey) {
  if (feedsPaused) {
    return;
  }
  if (getChannelIndexByKey(channelKey) === activeIndex) {
    if (variantTimers[channelKey]) {
      clearTimeout(variantTimers[channelKey]);
      variantTimers[channelKey] = null;
    }
    variantNextSwitchAt[channelKey] = null;
    return;
  }
  if (variantTimers[channelKey]) {
    clearTimeout(variantTimers[channelKey]);
  }
  const intervalMs = getVariantSwitchIntervalMs(channelKey);
  variantNextSwitchAt[channelKey] = Date.now() + intervalMs;
  variantTimers[channelKey] = setTimeout(() => {
    switchVariant(channelKey, false);
  }, intervalMs);
}

function switchVariant(channelKey, triggeredByUser) {
  if (feedsPaused) {
    return;
  }
  const channel = channels[getChannelIndexByKey(channelKey)];
  if (!channel?.variants?.length) {
    return;
  }
  const current = variantIndices[channelKey] ?? 0;
  variantIndices[channelKey] = (current + 1) % channel.variants.length;
  renderVariantTile(channelKey);
  scheduleVariantSwitch(channelKey);
  if (triggeredByUser) {
    statusText.textContent = `Switched to ${getCurrentVariant(channelKey).name}.`;
  }
}

function advanceVariantOnAutoRotation(channelKey) {
  const channel = channels[getChannelIndexByKey(channelKey)];
  if (!channel?.variants?.length) {
    return;
  }
  const nextAudioIndex = audioVariantPointers[channelKey] ?? 0;
  variantIndices[channelKey] = nextAudioIndex;
  audioVariantPointers[channelKey] = (nextAudioIndex + 1) % channel.variants.length;
  renderVariantTile(channelKey);
  scheduleVariantSwitch(channelKey);
}

function bindInlineSwitch(sourceInlineSwitch, channelKey) {
  sourceInlineSwitch.addEventListener("click", (event) => {
    event.stopPropagation();
    switchVariant(channelKey, true);
  });
  sourceInlineSwitch.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      event.stopPropagation();
      switchVariant(channelKey, true);
    }
  });
}

function stopAudioRotation() {
  if (rotationTimer) {
    clearTimeout(rotationTimer);
    rotationTimer = null;
  }
  activeIndex = -1;
  rotationStartAt = null;
}

function stopVariantSwitches() {
  channels.forEach((channel) => {
    if (!channel.variants?.length) {
      return;
    }
    if (variantTimers[channel.key]) {
      clearTimeout(variantTimers[channel.key]);
      variantTimers[channel.key] = null;
    }
    variantNextSwitchAt[channel.key] = null;
  });
}

function reloadAllFeedsFresh() {
  channels.forEach((channel) => {
    const tile = document.querySelector(`.tile[data-channel-key="${channel.key}"]`);
    if (!tile) {
      return;
    }
    const frame = tile.querySelector(".playerFrame");
    const badge = tile.querySelector(".audioBadge");
    syncTilePresentation(tile, channel, null, { syncVideo: true, forceReload: true });
    setTimeout(() => {
      applyCaptionPolicyForFrame(frame);
    }, 1800);
    setAudioBadgeState(badge, false, "Muted");
    tile.classList.remove("active");
  });
}

function pauseAllFeeds() {
  if (feedsPaused) {
    return;
  }
  feedsPaused = true;
  stopAudioRotation();
  stopVariantSwitches();
  document.querySelectorAll(".tile").forEach((tile) => {
    const frame = tile.querySelector(".playerFrame");
    const badge = tile.querySelector(".audioBadge");
    frame.src = "about:blank";
    setAudioBadgeState(badge, false, "Paused");
    tile.classList.remove("active");
  });
  pauseFeedsBtn.textContent = "Resume all feeds (R)";
  statusText.textContent = "All feeds paused.";
  updateRotationCountdown();
  updateVariantCountdowns();
}

function resumeAllFeedsFresh() {
  if (!feedsPaused) {
    return;
  }
  feedsPaused = false;
  stopAudioRotation();
  reloadAllFeedsFresh();
  document.querySelectorAll(".tile").forEach((tile) => {
    syncTileAudioStatusText(tile, "Muted");
  });
  channels.forEach((channel) => {
    if (channel.variants?.length) {
      scheduleVariantSwitch(channel.key);
    }
  });
  pauseFeedsBtn.textContent = "Pause all feeds (Esc)";
  statusText.textContent =
    "All feeds reloaded fresh. Click a tile header to start audio rotation.";
  updateRotationCountdown();
  updateVariantCountdowns();
}

function togglePauseFeeds() {
  if (feedsPaused) {
    resumeAllFeedsFresh();
    return;
  }
  pauseAllFeeds();
}

function muteAllAudio() {
  if (feedsPaused) {
    return;
  }
  stopAudioRotation();
  document.querySelectorAll(".tile").forEach((tile) => {
    const frame = tile.querySelector(".playerFrame");
    const badge = tile.querySelector(".audioBadge");
    sendPlayerCommand(frame, "mute");
    setAudioBadgeState(badge, false, "Muted");
    tile.classList.remove("active");
  });
  channels.forEach((channel) => {
    if (channel.variants?.length) {
      scheduleVariantSwitch(channel.key);
    }
  });
  statusText.textContent = "All feeds muted.";
  updateRotationCountdown();
  updateVariantCountdowns();
}

function isTypingTarget(target) {
  if (!target) {
    return false;
  }
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

function handleGlobalHotkeys(event) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }
  if (isTypingTarget(event.target)) {
    return;
  }

  if (event.code === "Space") {
    if (feedsPaused || activeIndex < 0) {
      return;
    }
    const activeChannel = channels[activeIndex];
    if (!activeChannel?.variants?.length) {
      return;
    }
    event.preventDefault();
    switchVariant(activeChannel.key, true);
    return;
  }

  if (event.code === "Enter") {
    event.preventDefault();
    switchToNextAudioNow();
    return;
  }

  if (event.code === "Escape") {
    event.preventDefault();
    pauseAllFeeds();
    return;
  }

  if (event.code === "KeyR") {
    if (feedsPaused) {
      event.preventDefault();
      resumeAllFeedsFresh();
    }
    return;
  }

  if (event.code === "KeyM") {
    event.preventDefault();
    muteAllAudio();
    return;
  }

  const mainDigitMatch = event.code.match(/^Digit([1-6])$/);
  const numpadDigitMatch = event.code.match(/^Numpad([1-6])$/);
  const digit = mainDigitMatch?.[1] ?? numpadDigitMatch?.[1];
  if (!digit) {
    return;
  }

  const channelIndex = Number(digit) - 1;
  if (channelIndex < 0 || channelIndex >= channels.length) {
    return;
  }
  event.preventDefault();
  applyActiveChannel(channelIndex, true);
}

function buildTile(channel, index) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.dataset.channelKey = channel.key;
  const headerBtn = node.querySelector(".tileHeader");
  const regionClock = node.querySelector(".regionClock");
  const variantCountdown = node.querySelector(".variantCountdown");
  const sourceInlineSwitch = node.querySelector(".sourceInlineSwitch");
  const frame = node.querySelector(".playerFrame");
  const playerWrap = node.querySelector(".playerWrap");
  const badge = node.querySelector(".audioBadge");
  frame.dataset.channelKey = channel.key;
  frame.addEventListener("load", () => {
    frame.contentWindow?.postMessage(
      JSON.stringify({ event: "listening", id: channel.key }),
      "https://www.youtube.com",
    );
    applyCaptionPolicyForFrame(frame);
  });
  if (playerWrapResizeObserver && playerWrap) {
    playerWrapResizeObserver.observe(playerWrap);
  }

  if (channel.variants?.length) {
    variantIndices[channel.key] = 0;
    audioVariantPointers[channel.key] = 0;
    const variant = getCurrentVariant(channel.key);
    syncTilePresentation(node, channel, variant);
    variantCountdown.hidden = false;
    variantCountdown.textContent = "--:--";
    if (channel.switchLabel) {
      sourceInlineSwitch.hidden = false;
      sourceInlineSwitch.textContent = channel.switchLabel;
      bindInlineSwitch(sourceInlineSwitch, channel.key);
    } else {
      sourceInlineSwitch.hidden = true;
    }
  } else {
    syncTilePresentation(node, channel, channel);
  }
  setAudioBadgeState(badge, false, "Muted");
  if (regionClock) {
    regionClock.hidden = true;
  }

  headerBtn.addEventListener("click", () => {
    applyActiveChannel(index, true);
  });

  return node;
}

function init() {
  if (window.location.protocol === "file:") {
    protocolWarning.hidden = false;
    statusText.textContent =
      "Run via http://localhost first, then click a tile to start audio rotation.";
  }
  window.addEventListener("message", handleYouTubePlayerMessage);

  channels.forEach((channel, index) => {
    const tile = buildTile(channel, index);
    grid.appendChild(tile);
    syncTilePresentation(tile, channel, null, { syncVideo: true, forceReload: true });
    updatePlayerFrameFit(tile.querySelector(".playerWrap"));
    if (channel.variants?.length) {
      scheduleVariantSwitch(channel.key);
    }
  });
  updateAllTileHeaderCompression();
  setTimeout(() => {
    applyCaptionPolicyAll();
  }, 2200);
  setTimeout(() => {
    applyCaptionPolicyAll();
  }, 4500);

  startRotationCountdownTicker();
  nextAudioBtn.addEventListener("click", () => {
    switchToNextAudioNow();
  });
  muteAllBtn.addEventListener("click", () => {
    muteAllAudio();
  });
  pauseFeedsBtn.addEventListener("click", () => {
    togglePauseFeeds();
  });
  document.addEventListener("keydown", handleGlobalHotkeys, true);
  window.addEventListener("resize", () => {
    updateAllTileHeaderCompression();
    if (!playerWrapResizeObserver) {
      updateAllPlayerFrameFits();
    }
  });
  window.addEventListener("beforeunload", () => {
    playerWrapResizeObserver?.disconnect();
  });

  if (window.location.protocol !== "file:") {
    statusText.textContent =
      "All streams are loading muted with CC off except Yahoo Finance (when available). Click a tile header to start audio rotation.";
  }
}

init();
