

const hudCrosshair = document.getElementById("hudCrosshair");
const crossCoords = document.getElementById("crossCoords");

document.addEventListener("mousemove", (e) => {
    if (hudCrosshair) {
        hudCrosshair.style.left = e.clientX + "px";
        hudCrosshair.style.top = e.clientY + "px";
    }
    if (crossCoords) {
        const xStr = String(Math.round(e.clientX)).padStart(3, "0");
        const yStr = String(Math.round(e.clientY)).padStart(3, "0");
        crossCoords.textContent = `X:${xStr} Y:${yStr}`;
    }
});


function updateClock() {
    const now = new Date();
    const clockEl = document.getElementById("hudClock");
    if (clockEl) clockEl.textContent = now.toTimeString().split(" ")[0];
}
setInterval(updateClock, 1000);
updateClock();

let currentThemeRGB = "0, 240, 255";
let currentAccentRGB = "255, 183, 3";

const protocolBtn = document.getElementById("protocolToggleBtn");
if (protocolBtn) {
    protocolBtn.addEventListener("click", () => {
        const isCombat = document.body.getAttribute("data-protocol") === "combat";
        if (isCombat) {
            document.body.setAttribute("data-protocol", "cyan");
            currentThemeRGB = "0, 240, 255";
            currentAccentRGB = "255, 183, 3";
            protocolBtn.classList.remove("combat-active");
            protocolBtn.textContent = "[ MOD: HOLOGRAM ]";
            activateCore("> PROTOKOL DEĞİŞTİRİLDİ: Standart Mavi Hologram Arayüzü Aktif.", "Standart mavi hologram arayüzü aktif edildi.");
        } else {
            document.body.setAttribute("data-protocol", "combat");
            currentThemeRGB = "255, 42, 42";
            currentAccentRGB = "255, 209, 102";
            protocolBtn.classList.add("combat-active");
            protocolBtn.textContent = "[ MOD: MARK LXXXV ]";
            activateCore("> UYARI: Mark 85 Kırmızı-Altın Savaş Protokolü Devrede!", "Mark seksen beş savaş protokolü aktif edildi.");
        }
    });
}

const xrayBtn = document.getElementById("xrayToggleBtn");
if (xrayBtn) {
    xrayBtn.addEventListener("click", () => {
        document.body.classList.toggle("xray-mode");
        const isActive = document.body.classList.contains("xray-mode");
        xrayBtn.classList.toggle("active", isActive);
        xrayBtn.textContent = isActive ? "[ RÖNTGEN: AÇIK ]" : "[ RÖNTGEN ]";
    });
}

const bioScanner = document.getElementById("biometricScanner");
const bioStatusText = document.getElementById("bioStatusText");
if (bioScanner) {
    bioScanner.addEventListener("click", () => {
        if (bioScanner.classList.contains("scanning")) return;
        bioScanner.classList.add("scanning");
        bioStatusText.textContent = "TARANIYOR... LÜTFEN BEKLEYİN";
        activateCore("> BİYOMETRİK TARAMA BAŞLATILDI: Retina ve dijital imza analiz ediliyor...", "Biyometrik kimlik taraması başlatıldı.");

        setTimeout(() => {
            bioScanner.classList.remove("scanning");
            bioStatusText.textContent = "✅ ERİŞİM ONAYLANDI: CEREN DURAN";
            activateCore(
                "> BİYOMETRİK DOĞRULAMA TAMAMLANDI: Erişim İzni Verildi — Geliştirici Ceren Duran (OSTİM Teknik Üni.)",
                "Kimlik doğrulandı. Hoş geldiniz Ceren Duran. Tam yetki sağlandı."
            );
        }, 2400);
    });
}

const leftStreamEl = document.getElementById("leftTelemetryStream");
const rightStreamEl = document.getElementById("rightTelemetryStream");

function updateLiveTelemetry() {
    const hex1 = Math.floor(Math.random() * 0xffffff).toString(16).toUpperCase().padStart(6, "0");
    const hex2 = Math.floor(Math.random() * 0xffffff).toString(16).toUpperCase().padStart(6, "0");
    const cpu = (Math.random() * 18 + 12).toFixed(1);
    const freq = (Math.random() * 4 + 96).toFixed(2);

    if (leftStreamEl) leftStreamEl.textContent = `MEM_ADDR: 0x${hex1}\nNEURAL_SYNC: 99.8%\nCPU_LOAD: ${cpu}% [OPTIMAL]`;
    if (rightStreamEl) rightStreamEl.textContent = `CORE_FREQ: ${freq} Hz\nVECTOR_ID: 0x${hex2}\nORBITAL_SAT: 3 ACTIVE`;
}
setInterval(updateLiveTelemetry, 900);
updateLiveTelemetry();

const core = document.getElementById("cagriCore");
const output = document.getElementById("consoleOutput");
const statusText = document.getElementById("coreStatusText");

function playJarvisTone() {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioCtx();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(980, audioCtx.currentTime + 0.14);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.18);
    } catch (e) {}
}
const hudMessages = {
    kimlik: {
        text: "> KİMLİK ANALİZİ: Ceren Duran | Aslen Gümüşhaneli, Ankara'da yaşıyor. OSTİM Teknik Üniversitesi Bilgisayar Programcılığı 1. Sınıf. B2 İngilizce & KOSGEB Girişimcilik Sertifikalı.",
        speech: "Kimlik analizi başlatıldı. Ceren Duran, aslen Gümüşhanelidir ve Ankara'da yaşamaktadır. Ostim Teknik Üniversitesi Bilgisayar Programcılığı birinci sınıf öğrencisidir. B iki seviyesinde İngilizce ve Kosgeb girişimcilik sertifikasına sahiptir."
    },
    vizyon: {
        text: "> PROJE C.A.G.R.İ VİZYONU: Abisi Çağrı'nın isminden ilham alan bu proje, DGS ile Bilgisayar Mühendisliği'ne geçiş sonrası sıfırdan özgün bir yapay zeka olarak inşa edilecektir.",
        speech: "Proje Çağrı vizyonu devrede. İsmini Ceren'in çok sevdiği abisi Çağrı'dan alan bu yapay zeka sistemi, D G S ile Bilgisayar Mühendisliğine geçişin ardından tamamen sıfırdan kodlanacaktır."
    },
    arsiv: {
        text: "> VERİTABANI: Kitaplar: Kurtuluş Projesi, Artemis, Küçük Prens, Maymunlar Gezegeni, Marvel | Filmler: Interstellar, Prestij, Dark Knight, Nightcrawler, Kill Bill | Diziler: Loki, Jackal, Band of Brothers, Dexter | Müzik: Klasik, Country, Pop.",
        speech: "Kültür ve sanat veritabanı yüklendi. Kurtuluş Projesi, Artemis ve Marvel çizgi romanlarının yanı sıra İnterstellar, Prestij, Loki ve Dekstır sistemde kayıtlıdır. Ayrıca klasik, kantri ve pop müzik dinlemeyi çok sever."
    },
    tarama: {
        text: "> TAM SİSTEM TARAMASI TAMAMLANDI: Tüm modüller aktif. Yapay zeka çekirdeği C.A.G.R.İ optimum performansta çalışıyor.",
        speech: "Sistem çevrimiçi. Merhaba, ben Çağrı. Ceren Duran'ın yapay zeka arayüzüne hoş geldiniz. Tüm modüller aktif ve optimum performansta çalışıyor."
    }
};


const spaceRadarData = {
    tauceti: {
        text: "> UZAY RADARI [TAU CETI]: Dünya'ya 11.9 ışık yılı uzaklıktaki yıldız sistemi. Andy Weir'ın Kurtuluş Projesi romanındaki yıldızlararası görevin hedef noktası.",
        speech: "Tau Ceti yıldız sistemi tarandı. Dünya'ya on bir virgül dokuz ışık yılı uzaklıktadır ve Kurtuluş Projesi romanındaki yıldızlararası görevin merkezidir."
    },
    gargantua: {
        text: "> UZAY RADARI [GARGANTUA]: Interstellar filmindeki süper kütleli kara delik. Çevresindeki yoğun kütleçekim zaman genişlemesine yol açmaktadır.",
        speech: "Gargantua kara deliği analiz edildi. Yüksek kütleçekim alanı nedeniyle olay ufkuna yaklaşıldıkça zaman akışı yavaşlamaktadır."
    },
    artemis: {
        text: "> UZAY RADARI [ARTEMIS ÜSSÜ]: Ay yüzeyindeki ilk kalıcı insan kolonisi konsepti. Düşük yerçekimi mühendisliği ve uzay ekonomisi simülasyonu.",
        speech: "Ay şehri Artemis koordinatları doğrulandı. Ay yüzeyinde kurulan ilk kalıcı koloni ve uzay mühendisliği üssüdür."
    }
};

document.querySelectorAll(".space-target-card").forEach(card => {
    card.addEventListener("click", () => {
        document.querySelectorAll(".space-target-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        const key = card.getAttribute("data-space");
        if (spaceRadarData[key]) {
            activateCore(spaceRadarData[key].text, spaceRadarData[key].speech);
        }
    });
});

const prototypeSteps = {
    step1: {
        code: "AKTİF PROTOKOL ANALİZİ // MARK I",
        title: "01. OSTİM Teknik Üniversitesi — Bilgisayar Programcılığı (1. Sınıf)",
        desc: "Yazılım mühendisliği yolculuğunun ilk basamağı. Algoritma kurma, problem çözme mantığı ve modern programlama dillerinin temelleri bu aşamada inşa ediliyor.",
        speech: "Mark bir aşaması. Ostim Teknik Üniversitesi Bilgisayar Programcılığı birinci sınıfta algoritma ve yazılım temelleri inşa edilmektedir."
    },
    step2: {
        code: "AKTİF PROTOKOL ANALİZİ // MARK II",
        title: "02. Web Geliştirme, KOSGEB Girişimcilik & B2 İngilizce",
        desc: "HTML5, CSS3 ve JavaScript ile etkileşimli arayüzler tasarlarken; B2 İngilizce ve KOSGEB Girişimcilik Sertifikası ile projeleri ticari ve global vizyonla birleştirme aşaması.",
        speech: "Mark iki aşaması. Web teknolojileri, B iki İngilizce yetkinliği ve Kosgeb girişimcilik sertifikası ile projeler geliştirilmektedir."
    },
    step3: {
        code: "AKTİF PROTOKOL ANALİZİ // MARK III",
        title: "03. DGS İle Bilgisayar Mühendisliği Geçiş Hedefi",
        desc: "Ön lisans mezuniyetinin hemen ardından Dikey Geçiş Sınavı ile Bilgisayar Mühendisliği'ne geçerek ileri matematik, veri yapıları ve yapay zeka algoritmalarında uzmanlaşma hedefi.",
        speech: "Mark üç aşaması. D G S ile Bilgisayar Mühendisliğine geçiş yapılarak yapay zeka ve makine öğrenmesi mimarilerinde uzmanlaşılacaktır."
    },
    step4: {
        code: "AKTİF PROTOKOL ANALİZİ // MARK LXXXV",
        title: "04. Proje C.A.G.R.İ — Sıfırdan Özgün Yapay Zeka",
        desc: "Büyük nihai hedef: Abisi Çağrı'nın adını taşıyan, hazır kalıpların ötesinde tamamen kendi mimarisiyle düşünen, öğrenen ve sesli iletişim kuran özgün yapay zeka asistanını kodlamak.",
        speech: "Mark seksen beş nihai vizyonu. Abisi Çağrı'nın adını taşıyan, tamamen sıfırdan kodlanmış özgün yapay zeka sistemi hayata geçirilecektir."
    }
};

let learnedMemory = JSON.parse(localStorage.getItem("cagriNeuralMemory") || "{}");

function updateMemoryUI() {
    const count = Object.keys(learnedMemory).length;
    const label = document.getElementById("memoryCountLabel");
    if (label) label.textContent = `🧠 Öğrenilen Ek Bilgi Sayısı: ${count}`;
}
updateMemoryUI();

const clearMemBtn = document.getElementById("clearMemoryBtn");
if (clearMemBtn) {
    clearMemBtn.addEventListener("click", () => {
        learnedMemory = {};
        localStorage.removeItem("cagriNeuralMemory");
        updateMemoryUI();
        activateCore("> SİSTEM HAFIZASI SIFIRLANDI: Öğretilen ek veriler temizlendi.", "Sistem hafızası sıfırlandı.");
    });
}

let pulseWave = 0;
let isSpeaking = false;
let speakTick = 0;
let speechQueue = [];
window.activeUtterance = null;

function getBestTurkishVoice() {
    const voices = window.speechSynthesis.getVoices();
    const trVoices = voices.filter(v => v.lang.toLowerCase().includes("tr"));
    return trVoices.find(v => v.name.toLowerCase().includes("tolga") || v.name.toLowerCase().includes("google")) || trVoices[0] || null;
}

if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = getBestTurkishVoice;
}

function processSpeechQueue() {
    if (speechQueue.length === 0) {
        isSpeaking = false;
        statusText.textContent = "[ ANALİZ İÇİN TIKLA ]";
        core.classList.remove("core-active");
        return;
    }

    const sentence = speechQueue.shift();
    const utterance = new SpeechSynthesisUtterance(sentence);
    window.activeUtterance = utterance;
    utterance.lang = "tr-TR";

    const chosenVoice = getBestTurkishVoice();
    if (chosenVoice) utterance.voice = chosenVoice;

    utterance.pitch = 0.86;
    utterance.rate = 0.90;

    utterance.onstart = () => {
        isSpeaking = true;
        statusText.textContent = "[ SESLİ YANIT VERİLİYOR... ]";
        core.classList.add("core-active");
    };

    utterance.onend = () => { setTimeout(processSpeechQueue, 90); };
    utterance.onerror = () => { setTimeout(processSpeechQueue, 90); };

    window.speechSynthesis.speak(utterance);
}

function speakCagri(fullText) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    playJarvisTone();
    speechQueue = fullText.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0);
    setTimeout(() => { processSpeechQueue(); }, 120);
}

function activateCore(textMsg, speechMsg) {
    output.textContent = textMsg;
    pulseWave = 1;
    speakCagri(speechMsg);
}

core.addEventListener("click", () => {
    activateCore(hudMessages.tarama.text, hudMessages.tarama.speech);
});

document.querySelectorAll(".hud-btn[data-cmd]").forEach(btn => {
    btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-cmd");
        if (hudMessages[key]) activateCore(hudMessages[key].text, hudMessages[key].speech);
    });
});

document.querySelectorAll(".t-node").forEach(node => {
    node.addEventListener("click", () => {
        document.querySelectorAll(".t-node").forEach(n => n.classList.remove("active"));
        node.classList.add("active");
        const stepKey = node.getAttribute("data-step");
        const data = prototypeSteps[stepKey];
        if (data) {
            const box = document.getElementById("prototypeDetailBox");
            box.innerHTML = `<span class="t-label">${data.code}</span><h3>${data.title}</h3><p>${data.desc}</p>`;
            activateCore(`> ${data.code}: ${data.title}`, data.speech);
        }
    });
});

function answerAboutCeren(rawQuestion) {
    const trimmed = rawQuestion.trim();
    if (!trimmed) return;
    const q = trimmed.toLowerCase();

    if (q.startsWith("öğren:") || q.startsWith("ogren:")) {
        const content = trimmed.substring(6).trim();
        const parts = content.split("=");
        if (parts.length === 2 && parts[0].trim() && parts[1].trim()) {
            const key = parts[0].trim().toLowerCase();
            const val = parts[1].trim();
            learnedMemory[key] = val;
            localStorage.setItem("cagriNeuralMemory", JSON.stringify(learnedMemory));
            updateMemoryUI();
            activateCore(
                `> YENİ BİLGİ ÖĞRENİLDİ: "${key}" → "${val}" (Kalıcı hafızaya kaydedildi)`,
                `Anlaşıldı. ${key} bilgisini ${val} olarak kalıcı hafızama kaydettim.`
            );
            return;
        }
    }

    for (const [memKey, memVal] of Object.entries(learnedMemory)) {
        if (q.includes(memKey)) {
            activateCore(`> HAFIZA KAYDI [${memKey.toUpperCase()}]: ${memVal}`, `Hafızamdaki kayda göre ${memKey}, ${memVal}.`);
            return;
        }
    }

    let replyText = "";
    let replySpeech = "";

    if (q.includes("neden çağrı") || q.includes("neden cagri") || q.includes("ismin") || q.includes("adın") || q.includes("abi")) {
        replyText = "> İSİM HİKAYESİ: Ceren, abisi Çağrı'nın ismini çok sevdiği için sıfırdan geliştireceği bu yapay zeka sistemine C.A.G.R.İ adını vermiştir.";
        replySpeech = "Ceren, abisi Çağrı'nın ismini çok sevdiği için sıfırdan geliştireceği bu yapay zeka sistemine Çağrı adını vermiştir.";
    } else if (q.includes("memleket") || q.includes("nereli") || q.includes("şehir") || q.includes("ankara") || q.includes("gümüşhane")) {
        replyText = "> KONUM & KÖKEN: Ceren aslen Gümüşhanelidir ve şu anda Ankara'da yaşamaktadır.";
        replySpeech = "Ceren aslen Gümüşhanelidir ve şu anda Ankara'da yaşamaktadır.";
    } else if (q.includes("renk") || q.includes("mavi")) {
        replyText = "> FAVORİ RENK: Ceren'in en sevdiği renk Mavi'dir. Bu arayüzün hologram tonları da onun favori renginden ilham almıştır.";
        replySpeech = "Ceren'in en sevdiği renk mavidir. Bu arayüzün hologram tonları da onun favori renginden ilham almıştır.";
       } else if (q.includes("müzik") || q.includes("şarkı") || q.includes("klasik") || q.includes("country") || q.includes("pop")) {
        replyText = "> MÜZİK ZEVKİ: Ceren müzik dinlemeyi çok sever; özellikle Klasik müzik, Country ve Pop türlerini dinlemekten keyif alır.";
        replySpeech = "Ceren müzik dinlemeyi çok sever. Özellikle klasik müzik, kantri ve pop türlerini dinlemekten büyük keyif alır.";
    } else if (q.includes("kimdir") || q.includes("kim") || q.includes("tanıt") || q.includes("hakkında")) {
        replyText = hudMessages.kimlik.text;
        replySpeech = hudMessages.kimlik.speech;
    } else if (q.includes("okul") || q.includes("üniversite") || q.includes("bölüm") || q.includes("eğitim") || q.includes("sınıf")) {
        replyText = "> EĞİTİM BİLGİSİ: OSTİM Teknik Üniversitesi, Bilgisayar Programcılığı 1. Sınıf. Mezuniyet sonrası hedef: DGS ile Bilgisayar Mühendisliği.";
        replySpeech = "Ceren, Ostim Teknik Üniversitesi Bilgisayar Programcılığı birinci sınıfta okumaktadır. Mezuniyet sonrası hedefi D G S ile Bilgisayar Mühendisliğine geçmektir.";
    } else if (q.includes("hedef") || q.includes("dgs") || q.includes("yapay zeka") || q.includes("jarvis")) {
        replyText = hudMessages.vizyon.text;
        replySpeech = hudMessages.vizyon.speech;
    } else if (q.includes("kitap") || q.includes("okuma") || q.includes("yazar") || q.includes("andy weir")) {
        replyText = "> KÜTÜPHANE KAYDI: Andy Weir'dan Kurtuluş Projesi ve Artemis, Küçük Prens, Maymunlar Gezegeni ve Marvel çizgi romanları.";
        replySpeech = "Ceren'in en sevdiği kitaplar Andy Weir'dan Kurtuluş Projesi ve Artemis, Küçük Prens, Maymunlar Gezegeni ve Marvel çizgi romanlarıdır.";
    } else if (q.includes("film") || q.includes("dizi") || q.includes("sinema") || q.includes("izle")) {
        replyText = "> SİNEMA ARŞİVİ: Filmler: Interstellar, Prestij, The Dark Knight, Nightcrawler, Kill Bill. Diziler: Loki, The Day of the Jackal, Band of Brothers, Dexter.";
        replySpeech = "Favori filmleri İnterstellar, Prestij, Dark Knight, Nightcrawler ve Kill Bill. Dizileri ise Loki, Cekıl, Band of Brothers ve Dekstır'dır.";
    } else if (q.includes("sertifika") || q.includes("kosgeb") || q.includes("girişim")) {
        replyText = "> SERTİFİKA KAYDI: Onaylı KOSGEB Girişimcilik Sertifikası mevcuttur.";
        replySpeech = "Ceren'in onaylı Kosgeb girişimcilik sertifikası bulunmaktadır.";
    } else if (q.includes("dil") || q.includes("ingilizce")) {
        replyText = "> DİL YETKİNLİĞİ: İngilizce B2 (Orta Üstü) seviyesindedir.";
        replySpeech = "Ceren B iki seviyesinde İngilizce bilmektedir.";
    } else {
        replyText = `> BİLGİ BULUNAMADI: "${trimmed}" — Bana öğretmek için "Öğren: ${trimmed} = cevabı" formatında yazabilirsiniz!`;
        replySpeech = "Bu bilgi veritabanımda bulunmuyor. Bana öğretmek isterseniz öğren komutuyla yeni bilgi ekleyebilirsiniz.";
    }

    activateCore(replyText, replySpeech);
}

const voiceForm = document.getElementById("cagriVoiceForm");
const textInput = document.getElementById("cagriTextInput");
if (voiceForm) {
    voiceForm.addEventListener("submit", (e) => {
        e.preventDefault();
        answerAboutCeren(textInput.value);
        textInput.value = "";
    });
}

const micBtn = document.getElementById("micBtn");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (micBtn && SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = "tr-TR";
    recognition.interimResults = false;

    micBtn.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        playJarvisTone();
        recognition.start();
    });

    recognition.onstart = () => {
        micBtn.classList.add("listening");
        micBtn.textContent = "🔴 DİNLİYORUM...";
        output.textContent = "> C.A.G.R.İ Sizi Dinliyor... Lütfen sorunuzu söyleyin.";
    };

    recognition.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        textInput.value = spokenText;
        answerAboutCeren(spokenText);
    };

    recognition.onend = () => {
        micBtn.classList.remove("listening");
        micBtn.textContent = "🎤 MİKROFON";
    };

    recognition.onerror = () => {
        micBtn.classList.remove("listening");
        micBtn.textContent = "🎤 MİKROFON";
        output.textContent = "> Mikrofon erişimi engellendi veya ses algılanamadı. Sorunuzu yazarak sorabilirsiniz.";
    };
}


const canvas = document.getElementById("hud-canvas");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

let mouseX = 0;
let mouseY = 0;
document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX - window.innerWidth / 2) * 0.00004;
    mouseY = (e.clientY - window.innerHeight / 2) * 0.00004;
});

const globePoints = [];
const numLat = 9;
const numLon = 14;
const globeRadius = 295;

for (let i = 1; i < numLat; i++) {
    const theta = (i / numLat) * Math.PI;
    for (let j = 0; j < numLon; j++) {
        const phi = (j / numLon) * Math.PI * 2;
        globePoints.push({
            x: globeRadius * Math.sin(theta) * Math.cos(phi),
            y: globeRadius * Math.cos(theta),
            z: globeRadius * Math.sin(theta) * Math.sin(phi)
        });
    }
}

let angleY = 0;
let angleX = 0.25;
let orbitAngle = 0;

function draw3DNeuralSphereAndSatellites(cx, cy) {
    angleY += 0.004 + mouseX;
    angleX += mouseY;
    orbitAngle += 0.022;

    const cosY = Math.cos(angleY), sinY = Math.sin(angleY);
    const cosX = Math.cos(angleX), sinX = Math.sin(angleX);

    const projected = [];

    globePoints.forEach(p => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = 520 / (520 + z2);
        projected.push({ x: cx + x1 * scale, y: cy + y2 * scale, z: z2, scale: scale });
    });

    ctx.save();
    ctx.strokeStyle = `rgba(${currentThemeRGB}, 0.14)`;
    ctx.lineWidth = 1;
    for (let i = 0; i < projected.length; i++) {
        if (projected[i].z > 130) continue;
        for (let j = i + 1; j < projected.length; j++) {
            if (projected[j].z > 130) continue;
            const dx = projected[i].x - projected[j].x;
            const dy = projected[i].y - projected[j].y;
            if (dx * dx + dy * dy < 5800) {
                ctx.beginPath();
                ctx.moveTo(projected[i].x, projected[i].y);
                ctx.lineTo(projected[j].x, projected[j].y);
                ctx.stroke();
            }
        }
    }

    ctx.fillStyle = `rgba(${currentThemeRGB}, 0.55)`;
    projected.forEach(pt => {
        if (pt.z < 130) {
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 2 * pt.scale, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    const satellites = [
        { rx: 350, ry: 115, tilt: -0.35, speed: 1, color: currentThemeRGB },
        { rx: 350, ry: 115, tilt: 0.35, speed: -1.3, color: currentAccentRGB },
        { rx: 380, ry: 95, tilt: 0, speed: 0.8, color: currentThemeRGB }
    ];

    satellites.forEach((sat, idx) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(sat.tilt);

        ctx.strokeStyle = `rgba(${sat.color}, 0.16)`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, sat.rx, sat.ry, 0, 0, Math.PI * 2);
        ctx.stroke();

        const a = orbitAngle * sat.speed + idx * 2;
        const sx = Math.cos(a) * sat.rx;
        const sy = Math.sin(a) * sat.ry;

        ctx.fillStyle = `rgb(${sat.color})`;
        ctx.shadowColor = `rgb(${sat.color})`;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });

    ctx.restore();
}

function getCoreCenter() {
    const rect = core.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function drawJarvisVoiceWaves(cx, cy) {
    if (!isSpeaking) return;
    speakTick += 0.18;

    ctx.save();
    const bars = 64;
    const baseRadius = 172;
    for (let i = 0; i < bars; i++) {
        const angle = (i / bars) * Math.PI * 2;
        const wave = Math.abs(Math.sin(speakTick * 1.4 + i * 0.45) * Math.cos(speakTick * 0.8 - i * 0.3));
        const barLen = 8 + wave * 34;

        const x1 = cx + Math.cos(angle) * baseRadius;
        const y1 = cy + Math.sin(angle) * baseRadius;
        const x2 = cx + Math.cos(angle) * (baseRadius + barLen);
        const y2 = cy + Math.sin(angle) * (baseRadius + barLen);

        ctx.strokeStyle = i % 2 === 0 ? `rgba(${currentThemeRGB}, 0.85)` : `rgba(${currentAccentRGB}, 0.85)`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }

    for (let r = 0; r < 3; r++) {
        const dynamicR = 185 + ((speakTick * 28 + r * 45) % 135);
        const alpha = Math.max(0, 1 - (dynamicR - 185) / 135);
        ctx.strokeStyle = `rgba(${currentThemeRGB}, ${alpha * 0.55})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, dynamicR, 0, Math.PI * 2);
        ctx.stroke();
    }
    ctx.restore();
}

function drawHudBg() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = `rgba(${currentThemeRGB}, 0.05)`;
    ctx.lineWidth = 1;
    const step = 55;
    for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    const center = getCoreCenter();
    draw3DNeuralSphereAndSatellites(center.x, center.y);
    drawJarvisVoiceWaves(center.x, center.y);

    if (pulseWave > 0) {
        pulseWave += 14;
        const alpha = Math.max(0, 1 - pulseWave / 650);
        ctx.strokeStyle = `rgba(${currentThemeRGB}, ${alpha})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(center.x, center.y, pulseWave, 0, Math.PI * 2);
        ctx.stroke();
        if (pulseWave > 650) pulseWave = 0;
    }

    requestAnimationFrame(drawHudBg);
}
drawHudBg();



const genreInfo = {
    klasik: {
        html: "Aktif Frekans: <strong>Klasik Müzik</strong> — Odaklanma ve algoritma geliştirme sırasında en büyük ilham kaynağı.",
        speech: "Klasik müzik frekansı aktif. Odaklanma ve yazılım geliştirme için ideal atmosfer sağlandı.",
        speed: "0.9s"
    },
    country: {
        html: "Aktif Frekans: <strong>Country Müzik</strong> — Yolculuk ruhu, akustik tınılar ve hikâye anlatıcılığı frekansı.",
        speech: "Kantri müzik frekansı aktif. Akustik tınılar devreye alındı.",
        speed: "0.65s"
    },
    pop: {
        html: "Aktif Frekans: <strong>Pop Müzik</strong> — Yüksek enerji, dinamik ritim ve motivasyon frekansı.",
        speech: "Pop müzik frekansı aktif. Yüksek enerji ve dinamik ritim modu devrede.",
        speed: "0.45s"
    }
};

document.querySelectorAll(".genre-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".genre-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const g = btn.getAttribute("data-genre");
        const data = genreInfo[g];
        if (data) {
            document.getElementById("musicGenreDesc").innerHTML = data.html;
            document.querySelectorAll(".eq-bars span").forEach(bar => {
                bar.style.animationDuration = data.speed;
            });
            activateCore(`> MÜZİK FREKANSI GÜNCELLENDİ: ${g.toUpperCase()} Modu Aktif.`, data.speech);
        }
    });
});


function triggerStarkOverdrive() {
    if (document.body.classList.contains("overdrive-mode")) return;
    document.body.classList.add("overdrive-mode");
    orbitAngle += 0.5;
    activateCore(
        "> ⚡ GİZLİ PROTOKOL AKTİF [STARK OVERDRIVE]: Tüm çekirdek sistemleri maksimum güç kapasitesine ulaştı!",
        "Gizli protokol devreye alındı. Tüm sistemler maksimum güç kapasitesinde çalışıyor. Başarıya hazırsınız Ceren Duran."
    );
    setTimeout(() => {
        document.body.classList.remove("overdrive-mode");
    }, 5500);
}


let coreClickCount = 0;
let coreClickTimer = null;

if (core) {
    core.addEventListener("click", () => {
        coreClickCount++;
        clearTimeout(coreClickTimer);
        if (coreClickCount >= 3) {
            coreClickCount = 0;
            triggerStarkOverdrive();
        } else {
            coreClickTimer = setTimeout(() => { coreClickCount = 0; }, 700);
        }
    });
}


document.addEventListener("keydown", (e) => {
    if (document.activeElement.tagName === "INPUT") return;
    if (e.key.toLowerCase() === "s") triggerStarkOverdrive();
});

const manualOverdriveBtn = document.getElementById("manualOverdriveBtn");
if (manualOverdriveBtn) {
    manualOverdriveBtn.addEventListener("click", triggerStarkOverdrive);
}



const dailyBriefBtn = document.getElementById("dailyBriefBtn");

if (dailyBriefBtn) {
    dailyBriefBtn.addEventListener("click", () => {
        const now = new Date();
        const hour = now.getHours();
        const timeStr = now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

        let greeting = "İyi günler";
        if (hour >= 6 && hour < 12) greeting = "Günaydın";
        else if (hour >= 18 && hour < 23) greeting = "İyi akşamlar";
        else if (hour >= 23 || hour < 6) greeting = "İyi geceler";

        const briefText = `> GÜNLÜK BRİFİNG [ANKARA • ${timeStr}]: ${greeting} Ceren Duran. Tüm yapay zeka ve telemetri sistemleri stabil. Bugünün odağı: Algoritma geliştirme ve uzay bilimleri araştırması.`;
        const briefSpeech = `${greeting} Ceren Duran. Ankara yerel saati ${timeStr}. Tüm yapay zeka ve telemetri sistemleri stabil çalışıyor. Bugünün odağı algoritma geliştirme ve uzay bilimleri araştırması.`;

        activateCore(briefText, briefSpeech);
    });
}
