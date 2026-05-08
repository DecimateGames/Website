import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Github,
  Globe2,
  Instagram,
  Languages,
  Mail,
  Play,
  Send,
  ShoppingBag,
  Twitter,
  X,
} from "lucide-react";
import {
  FaItchIo,
  FaPlaystation,
  FaSteam,
  FaWindows,
  FaXbox,
} from "react-icons/fa";
import { SiEpicgames, SiGogdotcom, SiSteamdeck } from "react-icons/si";
import { SiDiscord, SiReddit, SiTiktok, SiYoutube } from "react-icons/si";
import "./styles.css";

const LANGUAGE_KEY = "decimategames.language.v1";
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY || "";
const SLIDE_DURATION_MS = 8000;

const LANGUAGES = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "zh", label: "Mandarin Chinese", dir: "ltr" },
  { code: "hi", label: "Hindi", dir: "ltr" },
  { code: "es", label: "Spanish", dir: "ltr" },
  { code: "fr", label: "French", dir: "ltr" },
  { code: "ar", label: "Arabic", dir: "rtl" },
  { code: "bn", label: "Bengali", dir: "ltr" },
  { code: "pt", label: "Portuguese", dir: "ltr" },
  { code: "ru", label: "Russian", dir: "ltr" },
  { code: "ur", label: "Urdu", dir: "rtl" },
  { code: "ja", label: "Japanese", dir: "ltr" },
  { code: "de", label: "German", dir: "ltr" },
  { code: "ko", label: "Korean", dir: "ltr" },
  { code: "tr", label: "Turkish", dir: "ltr" },
  { code: "it", label: "Italian", dir: "ltr" },
];

const TRANSLATIONS = {
  en: {
    language: "Language",
    ourGames: "Our Games",
    trailer: "Trailer",
    contactUs: "Contact us",
    contact: "Contact",
    sendRequestTitle: "Send a request",
    contactIntro:
      "Choose a topic and send the studio a message. For direct email, use the addresses below.",
    topic: "Topic",
    selectTopic: "Select topic",
    yourEmail: "Your email",
    message: "Message",
    messagePlaceholder: "Write your message...",
    sendRequest: "Send Request",
    recaptcha: "reCAPTCHA site key ready: set VITE_RECAPTCHA_SITE_KEY",
    formNote:
      "Your email client should open with the request filled in. Connect this form to a backend before production reCAPTCHA verification.",
    copyright: "Decimate Games 2026 copyright ©",
    topics: ["General", "Support", "Press", "Publishing", "Creator request"],
    statuses: {
      new: "New",
      "coming-soon": "Coming Soon",
      "in-development": "In Development",
      released: "Released",
    },
  },
  zh: {
    language: "语言",
    ourGames: "我们的游戏",
    trailer: "预告片",
    contactUs: "联系我们",
    contact: "联系",
    sendRequestTitle: "发送请求",
    contactIntro: "选择主题并向工作室发送消息。如需直接联系，请使用以下邮箱。",
    topic: "主题",
    selectTopic: "选择主题",
    yourEmail: "你的邮箱",
    message: "消息",
    messagePlaceholder: "写下你的消息...",
    sendRequest: "发送请求",
    recaptcha: "reCAPTCHA 站点密钥已就绪：设置 VITE_RECAPTCHA_SITE_KEY",
    formNote: "你的邮件客户端应会打开并填好请求。上线前请连接后端以验证 reCAPTCHA。",
    copyright: "Decimate Games 2026 版权所有 ©",
    topics: ["一般", "支持", "媒体", "发行", "创作者请求"],
    statuses: { new: "新品", "coming-soon": "即将推出", "in-development": "开发中", released: "已发布" },
  },
  hi: {
    language: "भाषा",
    ourGames: "हमारे गेम",
    trailer: "ट्रेलर",
    contactUs: "संपर्क करें",
    contact: "संपर्क",
    sendRequestTitle: "अनुरोध भेजें",
    contactIntro: "एक विषय चुनें और स्टूडियो को संदेश भेजें। सीधे ईमेल के लिए नीचे दिए पते इस्तेमाल करें।",
    topic: "विषय",
    selectTopic: "विषय चुनें",
    yourEmail: "आपका ईमेल",
    message: "संदेश",
    messagePlaceholder: "अपना संदेश लिखें...",
    sendRequest: "अनुरोध भेजें",
    recaptcha: "reCAPTCHA साइट कुंजी तैयार है: VITE_RECAPTCHA_SITE_KEY सेट करें",
    formNote: "आपका ईमेल क्लाइंट भरे हुए अनुरोध के साथ खुलना चाहिए। उत्पादन से पहले इसे बैकएंड से जोड़ें।",
    copyright: "Decimate Games 2026 कॉपीराइट ©",
    topics: ["सामान्य", "सहायता", "प्रेस", "प्रकाशन", "क्रिएटर अनुरोध"],
    statuses: { new: "नया", "coming-soon": "जल्द आ रहा है", "in-development": "विकास में", released: "रिलीज़" },
  },
  es: {
    language: "Idioma",
    ourGames: "Nuestros juegos",
    trailer: "Tráiler",
    contactUs: "Contáctanos",
    contact: "Contacto",
    sendRequestTitle: "Enviar solicitud",
    contactIntro: "Elige un tema y envía un mensaje al estudio. Para correo directo, usa las direcciones de abajo.",
    topic: "Tema",
    selectTopic: "Seleccionar tema",
    yourEmail: "Tu correo",
    message: "Mensaje",
    messagePlaceholder: "Escribe tu mensaje...",
    sendRequest: "Enviar solicitud",
    recaptcha: "Clave de sitio reCAPTCHA lista: configura VITE_RECAPTCHA_SITE_KEY",
    formNote: "Tu cliente de correo debería abrirse con la solicitud completada. Conecta un backend antes de producción.",
    copyright: "Decimate Games 2026 derechos de autor ©",
    topics: ["General", "Soporte", "Prensa", "Publicación", "Solicitud de creador"],
    statuses: { new: "Nuevo", "coming-soon": "Próximamente", "in-development": "En desarrollo", released: "Lanzado" },
  },
  fr: {
    language: "Langue",
    ourGames: "Nos jeux",
    trailer: "Bande-annonce",
    contactUs: "Nous contacter",
    contact: "Contact",
    sendRequestTitle: "Envoyer une demande",
    contactIntro: "Choisissez un sujet et envoyez un message au studio. Pour un email direct, utilisez les adresses ci-dessous.",
    topic: "Sujet",
    selectTopic: "Choisir un sujet",
    yourEmail: "Votre email",
    message: "Message",
    messagePlaceholder: "Écrivez votre message...",
    sendRequest: "Envoyer la demande",
    recaptcha: "Clé de site reCAPTCHA prête : définissez VITE_RECAPTCHA_SITE_KEY",
    formNote: "Votre client email devrait s'ouvrir avec la demande remplie. Connectez un backend avant la production.",
    copyright: "Decimate Games 2026 copyright ©",
    topics: ["Général", "Support", "Presse", "Édition", "Demande créateur"],
    statuses: { new: "Nouveau", "coming-soon": "Bientôt", "in-development": "En développement", released: "Sorti" },
  },
  ar: {
    language: "اللغة",
    ourGames: "ألعابنا",
    trailer: "العرض",
    contactUs: "اتصل بنا",
    contact: "اتصال",
    sendRequestTitle: "إرسال طلب",
    contactIntro: "اختر موضوعا وأرسل رسالة إلى الاستوديو. للتواصل المباشر استخدم عناوين البريد أدناه.",
    topic: "الموضوع",
    selectTopic: "اختر الموضوع",
    yourEmail: "بريدك الإلكتروني",
    message: "الرسالة",
    messagePlaceholder: "اكتب رسالتك...",
    sendRequest: "إرسال الطلب",
    recaptcha: "مفتاح reCAPTCHA جاهز: عيّن VITE_RECAPTCHA_SITE_KEY",
    formNote: "يجب أن يفتح عميل البريد مع الطلب جاهزا. اربط النموذج بخادم قبل الإنتاج.",
    copyright: "Decimate Games 2026 حقوق النشر ©",
    topics: ["عام", "الدعم", "الصحافة", "النشر", "طلب صانع محتوى"],
    statuses: { new: "جديد", "coming-soon": "قريبا", "in-development": "قيد التطوير", released: "صدر" },
  },
  bn: {
    language: "ভাষা",
    ourGames: "আমাদের গেম",
    trailer: "ট্রেলার",
    contactUs: "যোগাযোগ করুন",
    contact: "যোগাযোগ",
    sendRequestTitle: "অনুরোধ পাঠান",
    contactIntro: "একটি বিষয় বেছে নিয়ে স্টুডিওতে বার্তা পাঠান। সরাসরি ইমেইলের জন্য নিচের ঠিকানাগুলো ব্যবহার করুন।",
    topic: "বিষয়",
    selectTopic: "বিষয় নির্বাচন করুন",
    yourEmail: "আপনার ইমেইল",
    message: "বার্তা",
    messagePlaceholder: "আপনার বার্তা লিখুন...",
    sendRequest: "অনুরোধ পাঠান",
    recaptcha: "reCAPTCHA সাইট কী প্রস্তুত: VITE_RECAPTCHA_SITE_KEY সেট করুন",
    formNote: "আপনার ইমেইল ক্লায়েন্ট পূরণ করা অনুরোধসহ খুলবে। প্রোডাকশনের আগে ব্যাকএন্ড যুক্ত করুন।",
    copyright: "Decimate Games 2026 কপিরাইট ©",
    topics: ["সাধারণ", "সহায়তা", "প্রেস", "প্রকাশনা", "ক্রিয়েটর অনুরোধ"],
    statuses: { new: "নতুন", "coming-soon": "শীঘ্রই আসছে", "in-development": "উন্নয়নে", released: "প্রকাশিত" },
  },
  pt: {
    language: "Idioma",
    ourGames: "Nossos jogos",
    trailer: "Trailer",
    contactUs: "Fale conosco",
    contact: "Contato",
    sendRequestTitle: "Enviar solicitação",
    contactIntro: "Escolha um tópico e envie uma mensagem ao estúdio. Para email direto, use os endereços abaixo.",
    topic: "Tópico",
    selectTopic: "Selecionar tópico",
    yourEmail: "Seu email",
    message: "Mensagem",
    messagePlaceholder: "Escreva sua mensagem...",
    sendRequest: "Enviar solicitação",
    recaptcha: "Chave reCAPTCHA pronta: defina VITE_RECAPTCHA_SITE_KEY",
    formNote: "Seu cliente de email deve abrir com a solicitação preenchida. Conecte a um backend antes da produção.",
    copyright: "Decimate Games 2026 direitos autorais ©",
    topics: ["Geral", "Suporte", "Imprensa", "Publicação", "Pedido de criador"],
    statuses: { new: "Novo", "coming-soon": "Em breve", "in-development": "Em desenvolvimento", released: "Lançado" },
  },
  ru: {
    language: "Язык",
    ourGames: "Наши игры",
    trailer: "Трейлер",
    contactUs: "Связаться",
    contact: "Контакт",
    sendRequestTitle: "Отправить запрос",
    contactIntro: "Выберите тему и отправьте сообщение студии. Для прямой почты используйте адреса ниже.",
    topic: "Тема",
    selectTopic: "Выберите тему",
    yourEmail: "Ваш email",
    message: "Сообщение",
    messagePlaceholder: "Напишите сообщение...",
    sendRequest: "Отправить запрос",
    recaptcha: "Ключ reCAPTCHA готов: задайте VITE_RECAPTCHA_SITE_KEY",
    formNote: "Почтовый клиент должен открыться с заполненным запросом. Перед продакшеном подключите backend.",
    copyright: "Decimate Games 2026 авторские права ©",
    topics: ["Общее", "Поддержка", "Пресса", "Издание", "Запрос автора"],
    statuses: { new: "Новинка", "coming-soon": "Скоро", "in-development": "В разработке", released: "Вышла" },
  },
  ur: {
    language: "زبان",
    ourGames: "ہمارے گیمز",
    trailer: "ٹریلر",
    contactUs: "رابطہ کریں",
    contact: "رابطہ",
    sendRequestTitle: "درخواست بھیجیں",
    contactIntro: "موضوع منتخب کریں اور اسٹوڈیو کو پیغام بھیجیں۔ براہ راست ای میل کے لیے نیچے پتے استعمال کریں۔",
    topic: "موضوع",
    selectTopic: "موضوع منتخب کریں",
    yourEmail: "آپ کا ای میل",
    message: "پیغام",
    messagePlaceholder: "اپنا پیغام لکھیں...",
    sendRequest: "درخواست بھیجیں",
    recaptcha: "reCAPTCHA سائٹ کلید تیار ہے: VITE_RECAPTCHA_SITE_KEY سیٹ کریں",
    formNote: "آپ کا ای میل کلائنٹ بھری ہوئی درخواست کے ساتھ کھلنا چاہیے۔ پروڈکشن سے پہلے بیک اینڈ جوڑیں۔",
    copyright: "Decimate Games 2026 کاپی رائٹ ©",
    topics: ["عام", "سپورٹ", "پریس", "اشاعت", "کریئٹر درخواست"],
    statuses: { new: "نیا", "coming-soon": "جلد آرہا ہے", "in-development": "زیر ترقی", released: "ریلیز" },
  },
  ja: {
    language: "言語",
    ourGames: "ゲーム一覧",
    trailer: "トレーラー",
    contactUs: "お問い合わせ",
    contact: "連絡",
    sendRequestTitle: "リクエスト送信",
    contactIntro: "トピックを選んでスタジオへメッセージを送信してください。直接メールする場合は以下のアドレスをご利用ください。",
    topic: "トピック",
    selectTopic: "トピックを選択",
    yourEmail: "メールアドレス",
    message: "メッセージ",
    messagePlaceholder: "メッセージを書く...",
    sendRequest: "リクエスト送信",
    recaptcha: "reCAPTCHA サイトキー準備済み: VITE_RECAPTCHA_SITE_KEY を設定",
    formNote: "メールクライアントが入力済みリクエストで開きます。本番前にバックエンドへ接続してください。",
    copyright: "Decimate Games 2026 copyright ©",
    topics: ["一般", "サポート", "プレス", "パブリッシング", "クリエイター依頼"],
    statuses: { new: "新作", "coming-soon": "近日公開", "in-development": "開発中", released: "配信中" },
  },
  de: {
    language: "Sprache",
    ourGames: "Unsere Spiele",
    trailer: "Trailer",
    contactUs: "Kontakt",
    contact: "Kontakt",
    sendRequestTitle: "Anfrage senden",
    contactIntro: "Wähle ein Thema und sende dem Studio eine Nachricht. Für direkte E-Mails nutze die Adressen unten.",
    topic: "Thema",
    selectTopic: "Thema wählen",
    yourEmail: "Deine E-Mail",
    message: "Nachricht",
    messagePlaceholder: "Schreibe deine Nachricht...",
    sendRequest: "Anfrage senden",
    recaptcha: "reCAPTCHA-Site-Key bereit: VITE_RECAPTCHA_SITE_KEY setzen",
    formNote: "Dein E-Mail-Client sollte sich mit der ausgefüllten Anfrage öffnen. Vor Produktion Backend verbinden.",
    copyright: "Decimate Games 2026 Urheberrecht ©",
    topics: ["Allgemein", "Support", "Presse", "Publishing", "Creator-Anfrage"],
    statuses: { new: "Neu", "coming-soon": "Demnächst", "in-development": "In Entwicklung", released: "Veröffentlicht" },
  },
  ko: {
    language: "언어",
    ourGames: "게임",
    trailer: "트레일러",
    contactUs: "문의하기",
    contact: "문의",
    sendRequestTitle: "요청 보내기",
    contactIntro: "주제를 선택하고 스튜디오에 메시지를 보내세요. 직접 이메일은 아래 주소를 사용하세요.",
    topic: "주제",
    selectTopic: "주제 선택",
    yourEmail: "이메일",
    message: "메시지",
    messagePlaceholder: "메시지를 작성하세요...",
    sendRequest: "요청 보내기",
    recaptcha: "reCAPTCHA 사이트 키 준비됨: VITE_RECAPTCHA_SITE_KEY 설정",
    formNote: "이메일 클라이언트가 작성된 요청과 함께 열립니다. 프로덕션 전 백엔드에 연결하세요.",
    copyright: "Decimate Games 2026 저작권 ©",
    topics: ["일반", "지원", "프레스", "퍼블리싱", "크리에이터 요청"],
    statuses: { new: "신작", "coming-soon": "출시 예정", "in-development": "개발 중", released: "출시됨" },
  },
  tr: {
    language: "Dil",
    ourGames: "Oyunlarımız",
    trailer: "Fragman",
    contactUs: "Bize ulaşın",
    contact: "İletişim",
    sendRequestTitle: "İstek gönder",
    contactIntro: "Bir konu seçip stüdyoya mesaj gönderin. Doğrudan e-posta için aşağıdaki adresleri kullanın.",
    topic: "Konu",
    selectTopic: "Konu seç",
    yourEmail: "E-postan",
    message: "Mesaj",
    messagePlaceholder: "Mesajını yaz...",
    sendRequest: "İstek gönder",
    recaptcha: "reCAPTCHA site anahtarı hazır: VITE_RECAPTCHA_SITE_KEY ayarla",
    formNote: "E-posta istemcin doldurulmuş istekle açılmalı. Üretimden önce backend bağlayın.",
    copyright: "Decimate Games 2026 telif hakkı ©",
    topics: ["Genel", "Destek", "Basın", "Yayıncılık", "İçerik üretici isteği"],
    statuses: { new: "Yeni", "coming-soon": "Yakında", "in-development": "Geliştiriliyor", released: "Yayınlandı" },
  },
  it: {
    language: "Lingua",
    ourGames: "I nostri giochi",
    trailer: "Trailer",
    contactUs: "Contattaci",
    contact: "Contatto",
    sendRequestTitle: "Invia richiesta",
    contactIntro: "Scegli un argomento e invia un messaggio allo studio. Per email diretta, usa gli indirizzi sotto.",
    topic: "Argomento",
    selectTopic: "Seleziona argomento",
    yourEmail: "La tua email",
    message: "Messaggio",
    messagePlaceholder: "Scrivi il tuo messaggio...",
    sendRequest: "Invia richiesta",
    recaptcha: "Chiave sito reCAPTCHA pronta: imposta VITE_RECAPTCHA_SITE_KEY",
    formNote: "Il client email dovrebbe aprirsi con la richiesta compilata. Collega un backend prima della produzione.",
    copyright: "Decimate Games 2026 copyright ©",
    topics: ["Generale", "Supporto", "Stampa", "Publishing", "Richiesta creator"],
    statuses: { new: "Nuovo", "coming-soon": "In arrivo", "in-development": "In sviluppo", released: "Pubblicato" },
  },
};

const starterGames = [
  {
    id: "shipping-nightmares",
    title: "Shipping Nightmares",
    status: "In Development",
    genre: "Co-op horror",
    release: "TBA",
    cover: "/shipping-nightmares-card.png",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "A co-op horror game where you and your team scavenge for supplies while surviving relentless horrors in the shadows.",
    platforms: ["Windows PC"],
    stores: [
      { label: "Steam", url: "https://store.steampowered.com/" },
      { label: "EpicGames", url: "https://store.epicgames.com/" },
    ],
  },
  {
    id: "untitled-project",
    title: "Untitled Project",
    status: "Coming Soon",
    genre: "Unannounced",
    release: "TBA",
    cover: "/default-placeholder-image.png",
    trailer: "https://www.youtube.com/embed/ysz5S6PUM-U",
    description: "We’re cooking something up. Stay tuned !",
    platforms: ["Windows PC"],
    stores: [
      { label: "Steam", url: "https://store.steampowered.com/" },
      { label: "EpicGames", url: "https://store.epicgames.com/" },
    ],
  },
];

function loadGames() {
  return starterGames;
}

function getShortDescription(description) {
  const firstSentence = description.split(".")[0]?.trim();
  return firstSentence ? `${firstSentence}.` : description;
}

function getStoreIcon(label) {
  const value = label.toLowerCase();
  if (value.includes("steam")) return FaSteam;
  if (value.includes("epic")) return SiEpicgames;
  if (value.includes("gog")) return SiGogdotcom;
  if (value.includes("itch")) return FaItchIo;
  return ShoppingBag;
}

function getPlatformIcon(platform) {
  const value = platform.toLowerCase();
  if (value.includes("steam deck")) return SiSteamdeck;
  if (value.includes("windows") || value.includes("pc")) return FaWindows;
  if (value.includes("xbox")) return FaXbox;
  if (value.includes("playstation")) return FaPlaystation;
  return ShoppingBag;
}

function getStatusKey(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function App() {
  const [games] = useState(loadGames);
  const visibleGames = games.length ? games : starterGames;
  const [route, setRoute] = useState(window.location.hash || "#home");
  const [trailer, setTrailer] = useState(null);
  const [language, setLanguage] = useState(
    localStorage.getItem(LANGUAGE_KEY) || "en"
  );
  const activeLanguage = LANGUAGES.find((item) => item.code === language) || LANGUAGES[0];
  const t = TRANSLATIONS[activeLanguage.code] || TRANSLATIONS.en;

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || "#home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_KEY, activeLanguage.code);
    document.documentElement.lang = activeLanguage.code;
    document.documentElement.dir = activeLanguage.dir;
  }, [activeLanguage.code, activeLanguage.dir]);

  return (
    <>
      <Header language={activeLanguage.code} setLanguage={setLanguage} t={t} />
      {route === "#contact" ? (
        <ContactPage t={t} />
      ) : route === "#media" ? (
        <MediaPage t={t} />
      ) : (
        <main>
          <Storefront games={visibleGames} setTrailer={setTrailer} t={t} />
          <GamesSection games={visibleGames} setTrailer={setTrailer} t={t} />
        </main>
      )}
      <ContactFab t={t} />
      <Footer t={t} />
      {trailer && <TrailerModal game={trailer} onClose={() => setTrailer(null)} />}
    </>
  );
}

function Header({ language, setLanguage, t }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-left">
        <a className="brand" href="#home" aria-label="Decimate Games home">
          <img className="brand-mark" src="/decimate-logo.png" alt="" />
          <span>Decimate Games</span>
        </a>
      </div>
      <nav className="main-nav" aria-label="Main menu">
        <a href="#media">Media</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-actions">
        <button
          className="top-action"
          type="button"
          aria-label={t.language}
          title={t.language}
          onClick={() => setOpen(!open)}
        >
          <Languages size={18} />
        </button>
        {open && (
          <div className="language-menu">
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                className={item.code === language ? "active" : ""}
                type="button"
                onClick={() => {
                  setLanguage(item.code);
                  setOpen(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

function ContactFab({ t }) {
  return (
    <a className="contact-fab" href="#contact" aria-label={t.contactUs} title={t.contactUs}>
      <Mail size={22} />
    </a>
  );
}

function Storefront({ games, setTrailer, t }) {
  const playableGames = games.length ? games : starterGames;
  const [activeIndex, setActiveIndex] = useState(0);
  const normalizedActiveIndex = activeIndex % playableGames.length;
  const activeGame = playableGames[normalizedActiveIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % playableGames.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [playableGames.length]);

  return (
    <section id="home" className="storefront">
      <div className="carousel-shell">
        <aside className="carousel-rail" aria-label="Featured games">
          {playableGames.map((game, index) => (
            <button
              key={game.id}
              className={index === normalizedActiveIndex ? "rail-item active" : "rail-item"}
              onClick={() => setActiveIndex(index)}
            >
              <img src={game.cover} alt="" />
              <span>{game.title}</span>
              {index === normalizedActiveIndex && (
                <span
                  className="rail-fill"
                  style={{ "--slide-duration": `${SLIDE_DURATION_MS}ms` }}
                />
              )}
            </button>
          ))}
        </aside>

        <article className="feature-card">
          <GameArtwork game={activeGame} large t={t} />
          <GameOverlay game={activeGame} setTrailer={setTrailer} featured t={t} />
        </article>
      </div>
    </section>
  );
}

function GameArtwork({ game, large = false, t }) {
  const statusKey = getStatusKey(game.status);
  const statusClass = `status-pill status-${statusKey}`;

  return (
    <>
      <div
        className={large ? "artwork feature-media" : "artwork"}
        style={{ backgroundImage: `url(${game.cover})` }}
      />
      <div className="artwork-shade" />
      <span className={statusClass}>{t.statuses[statusKey] || game.status}</span>
      <PlatformMarks platforms={game.platforms} />
    </>
  );
}

function GameOverlay({ game, setTrailer, featured = false, t }) {
  return (
    <div className={featured ? "game-overlay featured" : "game-overlay"}>
      <div>
        <h2>{game.title}</h2>
        <p>{getShortDescription(game.description)}</p>
      </div>
      <div className="overlay-actions">
        <button className="trailer-button" onClick={() => setTrailer(game)}>
          <Play size={17} /> {t.trailer}
        </button>
        <div className="store-actions">
          {game.stores.map((store) => {
            const StoreIcon = getStoreIcon(store.label);
            return (
              <a
                key={`${game.id}-${store.label}`}
                href={store.url}
                target="_blank"
                rel="noreferrer"
                aria-label={store.label}
                title={store.label}
              >
                <StoreIcon size={18} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PlatformMarks({ platforms }) {
  return (
    <div className="platform-marks">
      {platforms.map((platform) => {
        const PlatformIcon = getPlatformIcon(platform);
        return (
          <span key={platform} aria-label={platform} title={platform}>
            <PlatformIcon size={16} />
          </span>
        );
      })}
    </div>
  );
}

function GamesSection({ games, setTrailer, t }) {
  return (
    <section id="games" className="section">
      <div className="section-heading">
        <h2>{t.ourGames}</h2>
      </div>
      <div className="games-grid">
        {games.map((game) => (
          <article className="game-card" key={game.id}>
            <GameArtwork game={game} t={t} />
            <GameOverlay game={game} setTrailer={setTrailer} t={t} />
          </article>
        ))}
      </div>
    </section>
  );
}

function MediaPage({ t }) {
  const game = starterGames[0];

  return (
    <main className="media-page">
      <section className="media-layout">
        <div className="section-heading">
          <h1>Media</h1>
        </div>
        <article className="media-post">
          <img src="/shipping-nightmares-card.png" alt="" />
          <div>
            <h2>Shipping Nightmares</h2>
            <p>
              {game.description}
            </p>
            <div className="media-tags">
              <span>Co-op</span>
              <span>Horror</span>
            </div>
            <div className="media-info-row">
              <div className="media-meta">
                <strong>Platforms</strong>
                <span>{game.platforms.join(", ")}</span>
              </div>
            </div>
            <div className="media-actions">
              <button className="trailer-button" onClick={() => window.open(game.trailer, "_blank", "noreferrer")}>
                <Play size={17} /> {t.trailer}
              </button>
              {game.stores.map((store) => {
                const StoreIcon = getStoreIcon(store.label);
                return (
                  <a
                    key={store.label}
                    href={store.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={store.label}
                    title={store.label}
                  >
                    <StoreIcon size={18} />
                  </a>
                );
              })}
              <a className="press-kit-button" href="mailto:press@decimategames.com">
                Media Kit
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

function ContactPage({ t }) {
  const [sent, setSent] = useState(false);
  const topics = useMemo(() => t.topics, [t]);

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topic = data.get("topic");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent(`Decimate Games contact: ${topic}`);
    const body = encodeURIComponent(
      `Topic: ${topic}\nFrom: ${email}\n\n${message}`
    );
    window.location.href = `mailto:contact@decimategames.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main className="contact-page">
      <section className="contact-layout">
        <div className="contact-copy">
          <h1>{t.sendRequestTitle}</h1>
          <p>
            {t.contactIntro}
          </p>
          <div className="email-list">
            <a href="mailto:contact@decimategames.com">contact@decimategames.com</a>
            <a href="mailto:support@decimategames.com">support@decimategames.com</a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <label>
            {t.topic}
            <select name="topic" required defaultValue="">
              <option value="" disabled>
                {t.selectTopic}
              </option>
              {topics.map((topic) => (
                <option key={topic}>{topic}</option>
              ))}
            </select>
          </label>
          <label>
            {t.yourEmail}
            <input name="email" type="email" required placeholder="you@example.com" />
          </label>
          <label>
            {t.message}
            <textarea
              name="message"
              required
              rows="7"
              placeholder={t.messagePlaceholder}
            />
          </label>
          <div className="recaptcha-box">
            {RECAPTCHA_SITE_KEY ? (
              <div className="g-recaptcha" data-sitekey={RECAPTCHA_SITE_KEY} />
            ) : (
              <span>{t.recaptcha}</span>
            )}
          </div>
          <button className="primary-button" type="submit">
            <Send size={18} /> {t.sendRequest}
          </button>
          {sent && (
            <p className="form-note">
              {t.formNote}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

function TrailerModal({ game, onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" aria-label="Close trailer" onClick={onClose}>
          <X size={20} />
        </button>
        <iframe
          src={game.trailer}
          title={`${game.title} trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

function Footer({ t }) {
  const socials = [
    { icon: Twitter, label: "X", href: "https://x.com/decimate_games" },
    { icon: Instagram, label: "Instagram", href: "https://instagram.com/decimategames" },
    { icon: SiTiktok, label: "TikTok", href: "https://tiktok.com/@decimategames" },
    { icon: SiReddit, label: "Reddit", href: "https://reddit.com/r/DecimateGames" },
    { icon: SiYoutube, label: "YouTube", href: "https://www.youtube.com/@Decimate_Games" },
    { icon: SiYoutube, label: "Devlogs", href: "https://youtube.com/@decimatedevlogs" },
    { icon: SiDiscord, label: "Discord", href: "https://discord.com/invite/RBHPkSgvyA" },
  ];

  return (
    <footer className="site-footer">
      <div className="social-row">
        {socials.map(({ icon: Icon, label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
            <Icon size={17} />
          </a>
        ))}
      </div>
      <span>© 2026 Decimate Games. All rights reserved.</span>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);
