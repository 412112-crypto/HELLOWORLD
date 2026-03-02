// 語言資料庫
const i18n = {
    zh: {
        title: "你好，世界",
        desc: "無論身在何處，願這份問候帶給你溫暖的一天。",
        label: "當前語言：繁體中文"
    },
    en: {
        title: "Hello World",
        desc: "No matter where you are, may this greeting bring warmth to your day.",
        label: "Current: English"
    },
    ja: {
        title: "こんにちは世界",
        desc: "どこにいても、この挨拶があなたの心に暖かさを届けますように。",
        label: "現在の言語：日本語"
    },
    fr: {
        title: "Bonjour le monde",
        desc: "Où que vous soyez, que ce salut apporte de la chaleur à votre journée.",
        label: "Langue: Français"
    }
};

let isTyping = false;

// 核心切換功能
function changeLang(lang) {
    if (isTyping) return; // 防止動畫重疊
    
    const data = i18n[lang];
    const titleEl = document.getElementById('greeting-title');
    const descEl = document.getElementById('greeting-desc');
    const labelEl = document.getElementById('current-lang-label');

    // 儲存偏好
    localStorage.setItem('preferredLang', lang);
    
    // 更新標籤
    labelEl.innerText = data.label;
    
    // 執行打字機特效
    typeWriter(titleEl, data.title, 100, () => {
        typeWriter(descEl, data.desc, 50);
    });
}

// 強大的打字機引擎
function typeWriter(element, text, speed, callback) {
    isTyping = true;
    element.innerText = "";
    let i = 0;
    
    function typing() {
        if (i < text.length) {
            element.innerText += text.charAt(i);
            i++;
            setTimeout(typing, speed);
        } else {
            isTyping = false;
            if (callback) callback();
        }
    }
    typing();
}

// 初始化：偵測瀏覽器語言或讀取紀錄
window.onload = () => {
    const savedLang = localStorage.getItem('preferredLang');
    const browserLang = navigator.language.split('-')[0];
    const defaultLang = savedLang || (i18n[browserLang] ? browserLang : 'en');
    
    changeLang(defaultLang);
};