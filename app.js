const form = document.querySelector("#weather-form");
const cityInput = document.querySelector("#city-input");
const styleSelect = document.querySelector("#style-select");
const sensitivitySelect = document.querySelector("#sensitivity-select");
const saveFavoriteButton = document.querySelector("#save-favorite-button");
const favoriteCities = document.querySelector("#favorite-cities");
const statusMessage = document.querySelector("#status-message");
const weatherOverview = document.querySelector("#weather-overview");
const recommendationContent = document.querySelector("#recommendation-content");
const reasonList = document.querySelector("#reason-list");
const weeklyForecast = document.querySelector("#weekly-forecast");
const navItems = document.querySelectorAll(".nav-item");

const FAVORITES_STORAGE_KEY = "weather-fit-favorites";
const PREFERENCES_STORAGE_KEY = "weather-fit-preferences";

const WEATHER_CODE_LABELS = {
  0: "맑음",
  1: "대체로 맑음",
  2: "부분적으로 흐림",
  3: "흐림",
  45: "안개",
  48: "서리 안개",
  51: "약한 이슬비",
  53: "보통 이슬비",
  55: "강한 이슬비",
  56: "약한 어는 이슬비",
  57: "강한 어는 이슬비",
  61: "약한 비",
  63: "보통 비",
  65: "강한 비",
  66: "약한 어는 비",
  67: "강한 어는 비",
  71: "약한 눈",
  73: "보통 눈",
  75: "강한 눈",
  77: "진눈깨비",
  80: "약한 소나기",
  81: "보통 소나기",
  82: "강한 소나기",
  85: "약한 눈 소나기",
  86: "강한 눈 소나기",
  95: "뇌우",
  96: "약한 우박 동반 뇌우",
  99: "강한 우박 동반 뇌우",
};

const SENSITIVITY_PROFILES = {
  neutral: {
    label: "보통",
    offset: 0,
    description: "기본 체감 기준으로 추천합니다.",
  },
  cold: {
    label: "추위를 많이 탐",
    offset: -3,
    description: "실제 체감보다 조금 더 따뜻하게 입도록 보정합니다.",
  },
  heat: {
    label: "더위를 많이 탐",
    offset: 3,
    description: "실제 체감보다 조금 더 가볍게 입도록 보정합니다.",
  },
};

const STYLE_TEMPLATES = {
  casual: {
    label: "캐주얼",
    hot: {
      top: "통기성 좋은 반팔 티셔츠 또는 얇은 셔츠",
      bottom: "하프 팬츠 또는 얇은 코튼 팬츠",
      outer: "아우터 없이 가볍게",
      shoes: "샌들, 메쉬 스니커즈",
    },
    warm: {
      top: "반팔 티셔츠, 피케 셔츠",
      bottom: "면바지 또는 데님",
      outer: "얇은 셔츠 자켓",
      shoes: "로우탑 스니커즈",
    },
    mild: {
      top: "긴팔 티셔츠, 가벼운 니트",
      bottom: "데님, 슬랙스",
      outer: "가디건 또는 바람막이",
      shoes: "스니커즈, 로퍼",
    },
    cool: {
      top: "긴팔 티셔츠, 니트",
      bottom: "두께감 있는 팬츠",
      outer: "자켓, 트렌치코트",
      shoes: "로퍼, 스니커즈",
    },
    chilly: {
      top: "니트, 맨투맨",
      bottom: "기모 없는 긴바지",
      outer: "코트, 경량 패딩",
      shoes: "가죽 스니커즈, 워커",
    },
    cold: {
      top: "보온 이너 + 니트",
      bottom: "두꺼운 팬츠",
      outer: "패딩, 울 코트",
      shoes: "부츠, 보온 스니커즈",
    },
  },
  office: {
    label: "오피스",
    hot: {
      top: "반팔 셔츠, 드레이프 블라우스",
      bottom: "가벼운 슬랙스 또는 통기성 스커트",
      outer: "실내 냉방 대비 얇은 가디건",
      shoes: "로퍼, 단정한 샌들",
    },
    warm: {
      top: "셔츠, 블라우스",
      bottom: "슬랙스, 미디 스커트",
      outer: "얇은 블레이저",
      shoes: "로퍼, 플랫",
    },
    mild: {
      top: "긴팔 셔츠, 가벼운 니트",
      bottom: "슬랙스",
      outer: "블레이저, 가디건",
      shoes: "로퍼, 메리제인",
    },
    cool: {
      top: "니트, 셔츠 레이어드",
      bottom: "슬랙스",
      outer: "트렌치, 울 블레이저",
      shoes: "로퍼, 앵클부츠",
    },
    chilly: {
      top: "보온 이너 + 니트",
      bottom: "울 슬랙스",
      outer: "코트",
      shoes: "앵클부츠, 로퍼",
    },
    cold: {
      top: "히트텍 계열 이너 + 니트",
      bottom: "두께감 있는 슬랙스",
      outer: "롱코트, 패딩 코트",
      shoes: "부츠",
    },
  },
  date: {
    label: "꾸민 느낌",
    hot: {
      top: "실루엣이 예쁜 슬리브리스 또는 반팔 셔츠",
      bottom: "린넨 팬츠, 가벼운 스커트",
      outer: "얇은 셔츠를 걸치는 정도",
      shoes: "스트랩 샌들, 깔끔한 스니커즈",
    },
    warm: {
      top: "핏 좋은 반팔 니트 또는 셔츠",
      bottom: "세미와이드 팬츠, 스커트",
      outer: "얇은 가디건",
      shoes: "로퍼, 단정한 스니커즈",
    },
    mild: {
      top: "긴팔 니트, 셔츠",
      bottom: "슬랙스, 미디 스커트",
      outer: "크롭 자켓, 가디건",
      shoes: "로퍼, 플랫",
    },
    cool: {
      top: "니트 또는 셔츠 레이어드",
      bottom: "슬랙스 또는 데님",
      outer: "트렌치, 레더 자켓",
      shoes: "부츠, 로퍼",
    },
    chilly: {
      top: "포근한 니트",
      bottom: "울 팬츠",
      outer: "코트",
      shoes: "부츠",
    },
    cold: {
      top: "보온 이너 + 도톰한 니트",
      bottom: "기모 팬츠",
      outer: "롱코트, 패딩",
      shoes: "보온 부츠",
    },
  },
  sporty: {
    label: "스포티",
    hot: {
      top: "기능성 반팔 또는 슬리브리스",
      bottom: "쇼츠, 조거 쇼츠",
      outer: "필요 없음",
      shoes: "러닝화, 샌들",
    },
    warm: {
      top: "기능성 티셔츠",
      bottom: "조거 팬츠, 나일론 팬츠",
      outer: "얇은 윈드브레이커",
      shoes: "러닝화",
    },
    mild: {
      top: "롱슬리브, 맨투맨",
      bottom: "조거 팬츠",
      outer: "바람막이",
      shoes: "러닝화, 트레이너",
    },
    cool: {
      top: "맨투맨, 기능성 이너",
      bottom: "조거 팬츠",
      outer: "후드 집업, 바람막이",
      shoes: "트레이닝 슈즈",
    },
    chilly: {
      top: "보온 이너 + 스웻셔츠",
      bottom: "기모 전 단계 조거",
      outer: "플리스, 경량 패딩",
      shoes: "트레이너",
    },
    cold: {
      top: "보온 이너 + 후드",
      bottom: "기모 조거",
      outer: "패딩",
      shoes: "방한 운동화",
    },
  },
};

function formatNumber(value) {
  return `${Math.round(value)}°C`;
}

function formatSignedNumber(value) {
  return value > 0 ? `+${value}°C` : `${value}°C`;
}

function formatDateLabel(dateText) {
  const date = new Date(dateText);
  return new Intl.DateTimeFormat("ko-KR", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
  }).format(date);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.style.color = isError ? "#a6381c" : "";
}

function readStorage(key, fallback) {
  try {
    const rawValue = localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getTemperatureBand(apparentTemp) {
  if (apparentTemp >= 28) return "hot";
  if (apparentTemp >= 23) return "warm";
  if (apparentTemp >= 17) return "mild";
  if (apparentTemp >= 12) return "cool";
  if (apparentTemp >= 6) return "chilly";
  return "cold";
}

function getBandLabel(band) {
  return {
    hot: "한여름 체감",
    warm: "초여름 체감",
    mild: "선선한 날씨",
    cool: "얇은 아우터가 필요한 날씨",
    chilly: "겉옷이 꼭 필요한 날씨",
    cold: "보온이 중요한 날씨",
  }[band];
}

function getSensitivityAdjustedTemperature(temperature, sensitivity) {
  return temperature + SENSITIVITY_PROFILES[sensitivity].offset;
}

function buildReasons(weather, effectiveTemperature, sensitivity) {
  const reasons = [];
  const profile = SENSITIVITY_PROFILES[sensitivity];

  reasons.push(`개인 체감 기준 ${formatNumber(effectiveTemperature)}로 옷 두께를 계산했습니다.`);

  if (sensitivity !== "neutral") {
    reasons.push(`${profile.label} 성향을 반영해 체감온도를 ${formatSignedNumber(profile.offset)} 보정했습니다.`);
  }

  if (weather.precipitationProbability >= 60 || weather.precipitation >= 1) {
    reasons.push("비 가능성이 높아 방수 신발이나 우산이 잘 어울립니다.");
  } else if (weather.precipitationProbability >= 30) {
    reasons.push("약한 비 가능성이 있어 접이식 우산을 챙기면 안전합니다.");
  }

  if (weather.windSpeed >= 25) {
    reasons.push("바람이 강해서 얇은 옷 한 벌보다는 여미기 쉬운 아우터가 좋습니다.");
  }

  if (weather.uvIndex >= 6) {
    reasons.push("자외선 지수가 높아 모자나 선글라스 같은 차단 아이템이 도움이 됩니다.");
  }

  if (weather.temperatureRange >= 10) {
    reasons.push("일교차가 커서 벗고 입기 쉬운 레이어드 구성이 효율적입니다.");
  }

  return reasons;
}

function buildExtras(weather) {
  const extras = [];

  if (weather.precipitationProbability >= 30 || weather.precipitation >= 1) {
    extras.push("우산");
  }

  if (weather.windSpeed >= 20) {
    extras.push("바람막이 또는 여밀 수 있는 아우터");
  }

  if (weather.uvIndex >= 6) {
    extras.push("선크림, 모자");
  }

  if (weather.apparentTemperature <= 8) {
    extras.push("목도리 또는 보온 이너");
  }

  if (extras.length === 0) {
    extras.push("가벼운 가방 하나면 충분");
  }

  return extras.join(", ");
}

function createRecommendation(weather, style, sensitivity) {
  const effectiveTemperature = getSensitivityAdjustedTemperature(
    weather.apparentTemperature,
    sensitivity
  );
  const band = getTemperatureBand(effectiveTemperature);
  const styleTemplate = STYLE_TEMPLATES[style];
  const selection = styleTemplate[band];
  const reasons = buildReasons(weather, effectiveTemperature, sensitivity);
  const extras = buildExtras(weather);

  return {
    styleLabel: styleTemplate.label,
    band,
    bandLabel: getBandLabel(band),
    selection,
    reasons,
    extras,
    effectiveTemperature,
    headline: `${styleTemplate.label} 무드에 맞춘 ${getBandLabel(band)} 코디`,
  };
}

function renderWeather(weather, recommendation, sensitivity) {
  weatherOverview.classList.remove("empty-state");
  weatherOverview.innerHTML = `
    <div class="location-title">
      <h3>${escapeHTML(weather.name)}</h3>
      <span>${escapeHTML(weather.country)}</span>
    </div>
    <div class="temperature-block">
      <span class="metric-label">${WEATHER_CODE_LABELS[weather.weatherCode] || "날씨 정보 확인 중"}</span>
      <strong class="temperature-main">${formatNumber(weather.temperature)}</strong>
      <span>체감 ${formatNumber(weather.apparentTemperature)} / 최고 ${formatNumber(weather.maxTemperature)} / 최저 ${formatNumber(weather.minTemperature)}</span>
    </div>
    <div class="metric-grid">
      <div class="metric-card">
        <span class="metric-label">강수 확률</span>
        <strong class="metric-value">${Math.round(weather.precipitationProbability)}%</strong>
      </div>
      <div class="metric-card">
        <span class="metric-label">풍속</span>
        <strong class="metric-value">${Math.round(weather.windSpeed)} km/h</strong>
      </div>
      <div class="metric-card">
        <span class="metric-label">자외선 지수</span>
        <strong class="metric-value">${weather.uvIndex.toFixed(1)}</strong>
      </div>
      <div class="metric-card">
        <span class="metric-label">일교차</span>
        <strong class="metric-value">${Math.round(weather.temperatureRange)}°C</strong>
      </div>
      <div class="metric-card">
        <span class="metric-label">개인 체감</span>
        <strong class="metric-value">${formatNumber(recommendation.effectiveTemperature)}</strong>
      </div>
      <div class="metric-card">
        <span class="metric-label">개인 성향</span>
        <strong class="metric-value">${SENSITIVITY_PROFILES[sensitivity].label}</strong>
      </div>
    </div>
  `;
}

function renderRecommendation(recommendation) {
  recommendationContent.classList.remove("empty-state");
  recommendationContent.innerHTML = `
    <div class="highlight-line">${recommendation.headline}</div>
    <div class="outfit-card">
      <h3>상의</h3>
      <p>${recommendation.selection.top}</p>
    </div>
    <div class="outfit-card">
      <h3>하의</h3>
      <p>${recommendation.selection.bottom}</p>
    </div>
    <div class="outfit-card">
      <h3>아우터</h3>
      <p>${recommendation.selection.outer}</p>
    </div>
    <div class="outfit-card">
      <h3>신발</h3>
      <p>${recommendation.selection.shoes}</p>
    </div>
    <div class="outfit-card">
      <h3>챙기면 좋은 아이템</h3>
      <p>${recommendation.extras}</p>
    </div>
  `;
}

function renderReasons(recommendation, sensitivity) {
  reasonList.classList.remove("empty-state");
  reasonList.innerHTML = `
    <div class="tip-list">
      ${recommendation.reasons.map((reason) => `<div class="tip-chip">${reason}</div>`).join("")}
    </div>
    <div class="reason-card">
      <h3>스타일 기준</h3>
      <p>${recommendation.styleLabel} 무드를 유지하면서도 현재 날씨 스트레스를 줄이도록 코디를 조합했습니다.</p>
    </div>
    <div class="reason-card">
      <h3>개인 설정</h3>
      <p>${SENSITIVITY_PROFILES[sensitivity].description}</p>
    </div>
    <div class="reason-card">
      <h3>체감 밴드</h3>
      <p>${recommendation.bandLabel} 범주로 분류해 옷 두께와 레이어링을 선택했습니다.</p>
    </div>
  `;
}

function renderWeeklyForecast(weeklyItems, style, sensitivity) {
  weeklyForecast.classList.remove("empty-state");

  weeklyForecast.innerHTML = weeklyItems
    .map((item) => {
      const recommendation = createRecommendation(item, style, sensitivity);
      return `
        <article class="forecast-card">
          <div class="forecast-day">${formatDateLabel(item.date)}</div>
          <h3>${WEATHER_CODE_LABELS[item.weatherCode] || "날씨 확인"}</h3>
          <div class="forecast-temp">${formatNumber(item.maxTemperature)} / ${formatNumber(item.minTemperature)}</div>
          <div class="forecast-style">${recommendation.bandLabel}</div>
          <p class="forecast-meta">${recommendation.selection.top}</p>
          <p class="forecast-meta">비 ${Math.round(item.precipitationProbability)}% · 바람 ${Math.round(item.windSpeed)} km/h</p>
        </article>
      `;
    })
    .join("");
}

function getFavorites() {
  return readStorage(FAVORITES_STORAGE_KEY, []);
}

function saveFavorites(favorites) {
  writeStorage(FAVORITES_STORAGE_KEY, favorites);
}

function renderFavorites() {
  const favorites = getFavorites();

  if (favorites.length === 0) {
    favoriteCities.classList.add("empty-state");
    favoriteCities.innerHTML = "아직 저장된 즐겨찾기 도시가 없습니다.";
    return;
  }

  favoriteCities.classList.remove("empty-state");
  favoriteCities.innerHTML = favorites
    .map(
      (city) => `
        <button type="button" class="favorite-chip" data-city="${escapeHTML(city)}">
          ${escapeHTML(city)}
        </button>
      `
    )
    .join("");
}

function savePreferences(preferences) {
  writeStorage(PREFERENCES_STORAGE_KEY, preferences);
}

function loadPreferences() {
  return readStorage(PREFERENCES_STORAGE_KEY, null);
}

function populateFromPreferences() {
  const preferences = loadPreferences();
  if (!preferences) {
    return;
  }

  if (preferences.city) {
    cityInput.value = preferences.city;
  }

  if (preferences.style && STYLE_TEMPLATES[preferences.style]) {
    styleSelect.value = preferences.style;
  }

  if (preferences.sensitivity && SENSITIVITY_PROFILES[preferences.sensitivity]) {
    sensitivitySelect.value = preferences.sensitivity;
  }
}

function addFavoriteCity() {
  const city = cityInput.value.trim();

  if (!city) {
    setStatus("즐겨찾기로 저장할 도시 이름을 먼저 입력해주세요.", true);
    return;
  }

  const currentFavorites = getFavorites();
  const normalized = city.toLowerCase();
  const filtered = currentFavorites.filter((item) => item.toLowerCase() !== normalized);
  const nextFavorites = [city, ...filtered].slice(0, 8);

  saveFavorites(nextFavorites);
  renderFavorites();
  setStatus(`${city}을(를) 즐겨찾기에 저장했습니다.`);
}

function createWeeklyItems(weatherData) {
  return weatherData.daily.time.map((date, index) => ({
    date,
    apparentTemperature:
      (weatherData.daily.temperature_2m_max[index] + weatherData.daily.temperature_2m_min[index]) / 2,
    precipitation: weatherData.daily.precipitation_sum[index] ?? 0,
    precipitationProbability: weatherData.daily.precipitation_probability_max[index] ?? 0,
    weatherCode: weatherData.daily.weather_code[index],
    windSpeed: weatherData.daily.wind_speed_10m_max[index] ?? 0,
    maxTemperature: weatherData.daily.temperature_2m_max[index],
    minTemperature: weatherData.daily.temperature_2m_min[index],
    uvIndex: weatherData.daily.uv_index_max[index] ?? 0,
    temperatureRange:
      weatherData.daily.temperature_2m_max[index] - weatherData.daily.temperature_2m_min[index],
  }));
}

async function fetchCoordinates(city) {
  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
  url.searchParams.set("name", city);
  url.searchParams.set("count", "1");
  url.searchParams.set("language", "ko");
  url.searchParams.set("format", "json");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("도시 정보를 불러오지 못했습니다.");
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("검색한 도시를 찾지 못했습니다. 다른 이름으로 시도해주세요.");
  }

  return data.results[0];
}

async function fetchWeather(lat, lon) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", lat);
  url.searchParams.set("longitude", lon);
  url.searchParams.set(
    "current",
    "temperature_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m"
  );
  url.searchParams.set(
    "daily",
    [
      "temperature_2m_max",
      "temperature_2m_min",
      "uv_index_max",
      "precipitation_probability_max",
      "weather_code",
      "wind_speed_10m_max",
      "precipitation_sum",
    ].join(",")
  );
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", "7");

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("날씨 데이터를 불러오지 못했습니다.");
  }

  return response.json();
}

async function handleSubmit(event) {
  event.preventDefault();

  const city = cityInput.value.trim();
  const style = styleSelect.value;
  const sensitivity = sensitivitySelect.value;

  if (!city) {
    setStatus("도시 이름을 입력해주세요.", true);
    return;
  }

  setStatus("날씨를 조회하고 오늘 코디와 주간 코디를 계산하는 중입니다...");

  try {
    const location = await fetchCoordinates(city);
    const weatherData = await fetchWeather(location.latitude, location.longitude);
    const weeklyItems = createWeeklyItems(weatherData);
    const today = weeklyItems[0];

    const weather = {
      name: location.name,
      country: location.country || "",
      temperature: weatherData.current.temperature_2m,
      apparentTemperature: weatherData.current.apparent_temperature,
      precipitation: weatherData.current.precipitation,
      weatherCode: weatherData.current.weather_code,
      windSpeed: weatherData.current.wind_speed_10m,
      maxTemperature: today.maxTemperature,
      minTemperature: today.minTemperature,
      uvIndex: today.uvIndex,
      precipitationProbability: today.precipitationProbability,
      temperatureRange: today.temperatureRange,
    };

    const recommendation = createRecommendation(weather, style, sensitivity);

    renderWeather(weather, recommendation, sensitivity);
    renderRecommendation(recommendation);
    renderReasons(recommendation, sensitivity);
    renderWeeklyForecast(weeklyItems, style, sensitivity);

    savePreferences({
      city,
      style,
      sensitivity,
    });

    setStatus(
      `${weather.name} 기준 오늘 코디와 7일 미리보기를 준비했습니다. 스타일: ${recommendation.styleLabel}`
    );
  } catch (error) {
    setStatus(error.message || "오류가 발생했습니다.", true);
  }
}

function submitWeatherForm() {
  if (typeof form.requestSubmit === "function") {
    form.requestSubmit();
    return;
  }

  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

function activateNavItem(clickedItem) {
  navItems.forEach((item) => item.classList.toggle("is-active", item === clickedItem));
}

form.addEventListener("submit", handleSubmit);

saveFavoriteButton.addEventListener("click", addFavoriteCity);

favoriteCities.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLElement) || !target.dataset.city) {
    return;
  }

  cityInput.value = target.dataset.city;
  submitWeatherForm();
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const targetId = item.dataset.target;
    const targetSection = targetId ? document.getElementById(targetId) : null;

    activateNavItem(item);

    if (!targetSection) {
      return;
    }

    targetSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

populateFromPreferences();
renderFavorites();
submitWeatherForm();
