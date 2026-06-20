const APOLOGY_TEXT = `أنا آسف من قلبي على أي وجع سببتُه.

الصفحة دي اتعملت عشان تقول إنك غالية جدًا، وإن وجودك فرق، وإنني بحاول أصلّح وأكون أحسن.

لو تدي لي فرصة تانية، هحافظ على اللي بينا بصبر أكتر، وصدق أكتر، وحب أكبر.`;

const PASSWORD = "love";
const ASSET_DIR = "./imgs";

const audioSource = `${ASSET_DIR}/Hamaki_Yally_Zaalan_حماقي_ياللي_زعلانMP3_160K.mp3`;

const mediaItems = [
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-42-04.jpg`,
        title: "صورة 1",
        description: "لحظة دافئة وجميلة من الذكريات.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-42-25.jpg`,
        title: "صورة 2",
        description: "تفصيلة صغيرة لكن لها أثر كبير.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-42-40.jpg`,
        title: "صورة 3",
        description: "لقطة هادئة بطابع رومانسي.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-42-47.jpg`,
        title: "صورة 4",
        description: "ذكريّة خفيفة قريبة من القلب.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-42-54.jpg`,
        title: "صورة 5",
        description: "ملامح جميلة تحفظها الذاكرة.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-02.jpg`,
        title: "صورة 6",
        description: "تفاصيل بسيطة لكنها محببة جدًا.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-08.jpg`,
        title: "صورة 7",
        description: "مشهد لطيف يفضل عالقًا في القلب.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-14.jpg`,
        title: "صورة 8",
        description: "ابتسامة أو لحظة هدوء أو حنين.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-26.jpg`,
        title: "صورة 9",
        description: "ذكرى جميلة تستحق أن تُعرض.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-33.jpg`,
        title: "صورة 10",
        description: "جزء من الحكاية لا ننساه.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-41.jpg`,
        title: "صورة 11",
        description: "لقطة دافئة بلون الحب.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-49.jpg`,
        title: "صورة 12",
        description: "شيء صغير لكنه مميز جدًا.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-43-56.jpg`,
        title: "صورة 13",
        description: "تفصيل جميل من داخل الذاكرة.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-44-03.jpg`,
        title: "صورة 14",
        description: "صورة تحمل دفء وحنين.",
    },
    {
        type: "image",
        src: `${ASSET_DIR}/photo_2026-06-20_20-44-12.jpg`,
        title: "صورة 15",
        description: "اللحظات الحلوة دائمًا تفضل معنا.",
    },
    {
        type: "video",
        src: `${ASSET_DIR}/video_2026-06-20_20-41-11.mp4`,
        title: "فيديو 1",
        description: "مشهد متحرك من أجمل اللحظات.",
    },
    {
        type: "video",
        src: `${ASSET_DIR}/video_2026-06-20_20-46-15.mp4`,
        title: "فيديو 2",
        description: "لقطة فيديو ثانية تكمل المعرض.",
    },
];

const fallbackArt = (title, subtitle, hue) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" role="img" aria-label="${title}">
        <defs>
            <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stop-color="hsl(${hue} 70% 14%)"/>
                <stop offset="55%" stop-color="hsl(${hue} 55% 22%)"/>
                <stop offset="100%" stop-color="hsl(${hue + 18} 60% 12%)"/>
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="38%" r="50%">
                <stop offset="0%" stop-color="rgba(255,255,255,0.65)"/>
                <stop offset="60%" stop-color="rgba(255,255,255,0.12)"/>
                <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
            </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#bg)"/>
        <circle cx="260" cy="200" r="170" fill="url(#glow)"/>
        <circle cx="900" cy="160" r="120" fill="rgba(255,123,183,0.16)"/>
        <circle cx="720" cy="560" r="220" fill="rgba(255,219,233,0.08)"/>
        <path d="M0 610C150 540 260 680 400 628S650 510 800 572s230 104 400 28v200H0z" fill="rgba(255,255,255,0.06)"/>
        <text x="80" y="660" fill="white" font-family="Segoe UI, sans-serif" font-size="58" font-weight="700">${title}</text>
        <text x="80" y="720" fill="rgba(255,255,255,0.72)" font-family="Segoe UI, sans-serif" font-size="28">${subtitle}</text>
    </svg>
`;

const state = {
    activeIndex: 0,
    typingComplete: false,
    musicStarted: false,
};

const loginScreen = document.getElementById("loginScreen");
const mainScreen = document.getElementById("mainScreen");
const typewriterEl = document.getElementById("typewriter");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");
const petalsLayer = document.getElementById("petals");
const music = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const heroMotionText = document.getElementById("heroMotionText");
const showcaseMedia = document.getElementById("showcaseMedia");
const mediaStrip = document.getElementById("mediaStrip");

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function asset(path) {
    return encodeURI(path);
}

async function typewriter(target, text, speed = 28) {
    target.textContent = "";
    for (const char of text) {
        target.textContent += char;
        await wait(char === "\n" ? speed * 4 : speed);
    }
    state.typingComplete = true;
}

function createPetals(count = 28) {
    petalsLayer.innerHTML = "";

    for (let i = 0; i < count; i += 1) {
        const petal = document.createElement("span");
        petal.className = "petal";

        const size = 12 + Math.random() * 18;
        const left = Math.random() * 100;
        const fallDuration = 8 + Math.random() * 12;
        const swayDuration = 2.6 + Math.random() * 3.4;
        const delay = -Math.random() * fallDuration;
        const drift = `${(Math.random() * 2 - 1) * 18}vw`;
        const sway = `${(Math.random() * 2 - 1) * 24}px`;
        const spin = `${(Math.random() * 2 - 1) * 320}deg`;

        petal.style.setProperty("--size", `${size}px`);
        petal.style.setProperty("--left", `${left}vw`);
        petal.style.setProperty("--fall-duration", `${fallDuration}s`);
        petal.style.setProperty("--sway-duration", `${swayDuration}s`);
        petal.style.setProperty("--fall-delay", `${delay}s`);
        petal.style.setProperty("--sway-delay", `${delay * 0.4}s`);
        petal.style.setProperty("--drift", drift);
        petal.style.setProperty("--sway", sway);
        petal.style.setProperty("--spin", spin);

        petalsLayer.appendChild(petal);
    }
}

function buildMediaPreview(item) {
    // غلاف بعنصر media-thumb ليستخدم نفس تنسيقات الكرت أسفل الصفحة
    const wrapper = document.createElement("div");
    wrapper.className = "media-thumb";
    wrapper.style.height = "100%";

    if (item.type === "video") {
        const video = document.createElement("video");
        video.src = asset(item.src);
        video.controls = true;
        video.playsInline = true;
        video.loop = true;
        video.muted = true;
        video.preload = "metadata";
        video.poster = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackArt(item.title, item.description, 332))}`;
        video.addEventListener("error", () => {
            showcaseMedia.innerHTML = "";
            showcaseMedia.appendChild(buildFallbackCard(item));
        });
        wrapper.appendChild(video);
        return wrapper;
    }

    const image = document.createElement("img");
    image.src = asset(item.src);
    image.alt = item.title;
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
        showcaseMedia.innerHTML = "";
        showcaseMedia.appendChild(buildFallbackCard(item));
    });
    wrapper.appendChild(image);
    return wrapper;
}

function buildFallbackCard(item) {
    const wrapper = document.createElement("div");
    wrapper.className = "fallback-card";
    wrapper.style.cssText = `
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        text-align: center;
        padding: 24px;
        background: url("data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackArt(item.title, item.description, 332))}") center/cover no-repeat;
    `;

    const inner = document.createElement("div");
    inner.style.maxWidth = "420px";
    inner.innerHTML = `
        <p class="eyebrow">وسائط غير موجودة</p>
        <h3 style="margin-bottom: 8px;">${item.title}</h3>
        <p style="margin: 0; color: rgba(74,33,52,0.82); line-height: 1.7;">
            أضف الملف <code>${item.src}</code> بدل هذا العنصر.
        </p>
    `;
    wrapper.appendChild(inner);
    return wrapper;
}

function setShowcase(index) {
    state.activeIndex = index;
    const item = mediaItems[index];
    showcaseMedia.innerHTML = "";
    const preview = buildMediaPreview(item);
    // إذا كان العنصر غلافًا (div.media-thumb) نزيل الحشو الإضافي ونلصقه مباشرة
    showcaseMedia.appendChild(preview);

    document.querySelectorAll(".media-card").forEach((card, cardIndex) => {
        card.classList.toggle("is-active", cardIndex === index);
    });
}

function buildGallery() {
    mediaStrip.innerHTML = "";

    mediaItems.forEach((item, index) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "media-card";
        card.setAttribute("aria-label", `اعرض ${item.title}`);

        const thumb = document.createElement("div");
        thumb.className = "media-thumb";

        if (item.type === "video") {
            const video = document.createElement("video");
            video.src = asset(item.src);
            video.muted = true;
            video.playsInline = true;
            video.loop = true;
            video.preload = "metadata";
            video.poster = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackArt(item.title, item.description, 332))}`;
            video.addEventListener("error", () => {
                thumb.innerHTML = "";
                thumb.style.backgroundImage = `url("data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackArt(item.title, item.description, 332))}")`;
                thumb.style.backgroundSize = "cover";
                thumb.style.backgroundPosition = "center";
            });
            thumb.appendChild(video);
        } else {
            const img = document.createElement("img");
            img.src = asset(item.src);
            img.alt = item.title;
            img.loading = "lazy";
            img.decoding = "async";
            img.addEventListener("error", () => {
                thumb.innerHTML = "";
                thumb.style.backgroundImage = `url("data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackArt(item.title, item.description, 332))}")`;
                thumb.style.backgroundSize = "cover";
                thumb.style.backgroundPosition = "center";
            });
            thumb.appendChild(img);
        }

        // تمت إزالة عنصر التراكب النصّي لعرض الصور ككروت بسيطة بدون نص فوقها

        card.appendChild(thumb);
        card.addEventListener("click", () => setShowcase(index));
        mediaStrip.appendChild(card);
    });
}

async function attemptMusicStart() {
    try {
        if (!music.src) {
            music.src = asset(audioSource);
        }
        await music.play();
        state.musicStarted = true;
        musicToggle.textContent = "إيقاف";
        musicToggle.setAttribute("aria-pressed", "true");
        return true;
    } catch {
        state.musicStarted = false;
        musicToggle.textContent = "تشغيل";
        musicToggle.setAttribute("aria-pressed", "false");
        return false;
    }
}

async function enterMain() {
    loginScreen.classList.remove("is-active");
    mainScreen.classList.add("is-active");
    mainScreen.removeAttribute("aria-hidden");
    await wait(180);
    buildGallery();
    setShowcase(0);
    await typewriter(
        heroMotionText,
        "هنا بتتكلم الصور بدل الكلام، وكل لقطة فيها حكاية من القلب."
    );
    await attemptMusicStart();
}

passwordForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const value = passwordInput.value.trim().toLowerCase();

    if (value !== PASSWORD) {
        passwordError.textContent = "كلمة المرور غير صحيحة. جرّب مرة تانية بهدوء.";
        passwordInput.focus();
        passwordInput.select();
        return;
    }

    passwordError.textContent = "";
    await enterMain();
});

musicToggle.addEventListener("click", async () => {
    if (music.paused) {
        await attemptMusicStart();
    } else {
        music.pause();
        state.musicStarted = false;
        musicToggle.textContent = "تشغيل";
        musicToggle.setAttribute("aria-pressed", "false");
    }
});

music.addEventListener("ended", () => {
    music.currentTime = 0;
    if (state.musicStarted) {
        music.play().catch(() => {});
    }
});

document.addEventListener("DOMContentLoaded", async () => {
    createPetals();
    await typewriter(typewriterEl, APOLOGY_TEXT);
    passwordInput.focus();
});

window.addEventListener("resize", () => {
    if (window.innerWidth < 500) {
        createPetals(20);
    } else {
        createPetals(28);
    }
});
