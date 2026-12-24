import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Github,
  Globe2,
  Instagram,
  Languages,
  Mail,
  Play,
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
import {
  SiDiscord,
  SiReddit,
  SiTiktok,
  SiYoutube,
  SiFacebook,
  SiX,
  SiInstagram,
} from "react-icons/si";
import "./styles.css";

const LANGUAGE_KEY = "decimategames.language.v1";
const SLIDE_DURATION_MS = 10000;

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
    contactIntro: "Reach the studio directly by email using the addresses below.",
    copyright: "Decimate Games 2026 copyright ©",
    statuses: {
      new: "New",
      unannounced: "Unannounced",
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
    contactIntro: "请通过以下邮箱直接联系工作室。",
    copyright: "Decimate Games 2026 版权所有 ©",
    statuses: {
      new: "新品",
      unannounced: "未公布",
      "coming-soon": "即将推出",
      "in-development": "开发中",
      released: "已发布",
    },
  },
  hi: {
    language: "भाषा",
    ourGames: "हमारे गेम",
    trailer: "ट्रेलर",
    contactUs: "संपर्क करें",
    contact: "संपर्क",
    contactIntro: "नीचे दिए गए पतों का उपयोग करके सीधे ईमेल द्वारा स्टूडियो से संपर्क करें।",
    copyright: "Decimate Games 2026 कॉपीराइट ©",
    statuses: {
      new: "नया",
      unannounced: "अघोषित",
      "coming-soon": "जल्द आ रहा है",
      "in-development": "विकास में",
      released: "रिलीज़",
    },
  },
  es: {
    language: "Idioma",
    ourGames: "Nuestros juegos",
    trailer: "Tráiler",
    contactUs: "Contáctanos",
    contact: "Contacto",
    contactIntro: "Contacta directamente con el estudio por correo usando las direcciones de abajo.",
    copyright: "Decimate Games 2026 derechos de autor ©",
    statuses: {
      new: "Nuevo",
      unannounced: "Sin anunciar",
      "coming-soon": "Próximamente",
      "in-development": "En desarrollo",
      released: "Lanzado",
    },
  },
  fr: {
    language: "Langue",
    ourGames: "Nos jeux",
    trailer: "Bande-annonce",
    contactUs: "Nous contacter",
    contact: "Contact",
    contactIntro: "Contactez directement le studio par email aux adresses ci-dessous.",
    copyright: "Decimate Games 2026 copyright ©",
    statuses: {
      new: "Nouveau",
      unannounced: "Non annoncé",
      "coming-soon": "Bientôt",
      "in-development": "En développement",
      released: "Sorti",
    },
  },
  ar: {
    language: "اللغة",
    ourGames: "ألعابنا",
    trailer: "العرض",
    contactUs: "اتصل بنا",
    contact: "اتصال",
    contactIntro: "تواصل مع الاستوديو مباشرة عبر البريد الإلكتروني باستخدام العناوين أدناه.",
    copyright: "Decimate Games 2026 حقوق النشر ©",
    statuses: {
      new: "جديد",
      unannounced: "غير معلن",
      "coming-soon": "قريبا",
      "in-development": "قيد التطوير",
      released: "صدر",
    },
  },
  bn: {
    language: "ভাষা",
    ourGames: "আমাদের গেম",
    trailer: "ট্রেলার",
    contactUs: "যোগাযোগ করুন",
    contact: "যোগাযোগ",
    contactIntro: "নিচের ঠিকানাগুলো ব্যবহার করে সরাসরি ইমেইলে স্টুডিওর সাথে যোগাযোগ করুন।",
    copyright: "Decimate Games 2026 কপিরাইট ©",
    statuses: {
      new: "নতুন",
      unannounced: "অঘোষিত",
      "coming-soon": "শীঘ্রই আসছে",
      "in-development": "উন্নয়নে",
      released: "প্রকাশিত",
    },
  },
  pt: {
    language: "Idioma",
    ourGames: "Nossos jogos",
    trailer: "Trailer",
    contactUs: "Fale conosco",
    contact: "Contato",
    contactIntro: "Fale diretamente com o estúdio por email usando os endereços abaixo.",
    copyright: "Decimate Games 2026 direitos autorais ©",
    statuses: {
      new: "Novo",
      unannounced: "Não anunciado",
      "coming-soon": "Em breve",
      "in-development": "Em desenvolvimento",
      released: "Lançado",
    },
  },
  ru: {
    language: "Язык",
    ourGames: "Наши игры",
    trailer: "Трейлер",
    contactUs: "Связаться",
    contact: "Контакт",
    contactIntro: "Свяжитесь со студией напрямую по электронной почте, используя адреса ниже.",
    copyright: "Decimate Games 2026 авторские права ©",
    statuses: {
      new: "Новинка",
      unannounced: "Не анонсировано",
      "coming-soon": "Скоро",
      "in-development": "В разработке",
      released: "Вышла",
    },
  },
  ur: {
    language: "زبان",
    ourGames: "ہمارے گیمز",
    trailer: "ٹریلر",
    contactUs: "رابطہ کریں",
    contact: "رابطہ",
    contactIntro: "نیچے دیے گئے پتوں کا استعمال کرتے ہوئے براہ راست ای میل کے ذریعے اسٹوڈیو سے رابطہ کریں۔",
    copyright: "Decimate Games 2026 کاپی رائٹ ©",
    statuses: {
      new: "نیا",
      unannounced: "غیر اعلان شدہ",
      "coming-soon": "جلد آرہا ہے",
      "in-development": "زیر ترقی",
      released: "ریلیز",
    },
  },
  ja: {
    language: "言語",
    ourGames: "ゲーム一覧",
    trailer: "トレーラー",
    contactUs: "お問い合わせ",
    contact: "連絡",
    contactIntro: "以下のアドレスからメールでスタジオへ直接ご連絡ください。",
    copyright: "Decimate Games 2026 copyright ©",
    statuses: {
      new: "新作",
      unannounced: "未発表",
      "coming-soon": "近日公開",
      "in-development": "開発中",
      released: "配信中",
    },
  },
  de: {
    language: "Sprache",
    ourGames: "Unsere Spiele",
    trailer: "Trailer",
    contactUs: "Kontakt",
    contact: "Kontakt",
    contactIntro: "Kontaktiere das Studio direkt per E-Mail über die Adressen unten.",
    copyright: "Decimate Games 2026 Urheberrecht ©",
    statuses: {
      new: "Neu",
      unannounced: "Nicht angekündigt",
      "coming-soon": "Demnächst",
      "in-development": "In Entwicklung",
      released: "Veröffentlicht",
    },
  },
  ko: {
    language: "언어",
    ourGames: "게임",
    trailer: "트레일러",
    contactUs: "문의하기",
    contact: "문의",
    contactIntro: "아래 주소로 이메일을 통해 스튜디오에 직접 연락하세요.",
    copyright: "Decimate Games 2026 저작권 ©",
    statuses: {
      new: "신작",
      unannounced: "미공개",
      "coming-soon": "출시 예정",
      "in-development": "개발 중",
      released: "출시됨",
    },
  },
  tr: {
    language: "Dil",
    ourGames: "Oyunlarımız",
    trailer: "Fragman",
    contactUs: "Bize ulaşın",
    contact: "İletişim",
    contactIntro: "Aşağıdaki adresleri kullanarak stüdyoya doğrudan e-posta ile ulaşın.",
    copyright: "Decimate Games 2026 telif hakkı ©",
    statuses: {
      new: "Yeni",
      unannounced: "Duyurulmadı",
      "coming-soon": "Yakında",
      "in-development": "Geliştiriliyor",
      released: "Yayınlandı",
    },
  },
  it: {
    language: "Lingua",
    ourGames: "I nostri giochi",
    trailer: "Trailer",
    contactUs: "Contattaci",
    contact: "Contatto",
    contactIntro: "Contatta direttamente lo studio via email usando gli indirizzi qui sotto.",
    copyright: "Decimate Games 2026 copyright ©",
    statuses: {
      new: "Nuovo",
      unannounced: "Non annunciato",
      "coming-soon": "In arrivo",
      "in-development": "In sviluppo",
      released: "Pubblicato",
    },
  },
};

const starterGames = [
  {
    id: "shipping-nightmares",
    title: "Shipping Nightmares",
    status: "Coming Soon",
    genre: "Co-op horror",
    release: "Coming Soon",
    cover: "/shipping-nightmares-card.png",
    railCover: "/shipping-nightmares-rail.png",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    description:
      "A co-op horror game about raiding a cursed cargo ship for valuable loot and its black box, then making it back to your offshore outpost alive.",
    tags: ["Co-op", "Horror", "Survival"],
    platforms: ["Windows PC"],
    stores: [
      { label: "Steam", url: "https://store.steampowered.com/app/3480910/Shipping_Nightmares/" },
    ],
  },
  {
    id: "untitled-project",
    title: "Untitled Project",
    status: "Unannounced",
    genre: "Unannounced",
    release: "TBA",
    cover: "/default-placeholder-image.png",
    railCover: "/default-placeholder-image.png",
    trailer: "https://www.youtube.com/embed/ysz5S6PUM-U",
    description: "We’re cooking something up. Stay tuned !",
    tags: ["Unannounced"],
    platforms: ["Windows PC"],
    stores: [
      { label: "Steam", url: "https://store.steampowered.com/" },
    ],
  },
];

const EXTRA_TRANSLATIONS = {
  en: {
    gamesNav: "Games",
    releaseLabel: "Release",
    platformsLabel: "Platforms",
    mediaKit: "Media Kit",
    allRightsReserved: "© 2026 Decimate Games. All rights reserved.",
    viewGame: "View {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "A co-op horror game about raiding a cursed cargo ship for valuable loot and its black box, then making it back to your offshore outpost alive.",
        tags: ["Co-op", "Horror", "Survival"],
      },
      "untitled-project": {
        title: "Untitled Project",
        description: "We’re cooking something up. Stay tuned !",
        tags: ["Unannounced"],
      },
    },
  },
  zh: {
    gamesNav: "游戏",
    releaseLabel: "发布日期",
    platformsLabel: "平台",
    mediaKit: "媒体资料包",
    allRightsReserved: "© 2026 Decimate Games。保留所有权利。",
    viewGame: "查看 {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "一款合作恐怖游戏：突袭一艘被诅咒的货船以获取贵重战利品和黑匣子，然后活着返回你的离岸前哨站。",
        tags: ["合作", "恐怖", "生存"],
      },
      "untitled-project": {
        title: "未命名项目",
        description: "我们正在酝酿新作品。敬请期待！",
        tags: ["未公布"],
      },
    },
  },
  hi: {
    gamesNav: "गेम",
    releaseLabel: "रिलीज़",
    platformsLabel: "प्लैटफ़ॉर्म",
    mediaKit: "मीडिया किट",
    allRightsReserved: "© 2026 Decimate Games. सर्वाधिकार सुरक्षित।",
    viewGame: "{title} देखें",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "एक को-ऑप हॉरर गेम जिसमें आप एक शापित कार्गो जहाज से कीमती लूट और उसका ब्लैक बॉक्स लेने जाते हैं, और फिर जीवित रहते हुए अपने अपतटीय चौकी पर लौटते हैं।",
        tags: ["को-ऑप", "हॉरर", "सर्वाइवल"],
      },
      "untitled-project": {
        title: "अनाम परियोजना",
        description: "हम कुछ नया बना रहे हैं। जुड़े रहें!",
        tags: ["अघोषित"],
      },
    },
  },
  es: {
    gamesNav: "Juegos",
    releaseLabel: "Lanzamiento",
    platformsLabel: "Plataformas",
    mediaKit: "Kit de prensa",
    allRightsReserved: "© 2026 Decimate Games. Todos los derechos reservados.",
    viewGame: "Ver {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "Un juego de terror cooperativo sobre asaltar un carguero maldito para conseguir botín valioso y su caja negra, y luego volver con vida a tu puesto avanzado en alta mar.",
        tags: ["Cooperativo", "Terror", "Supervivencia"],
      },
      "untitled-project": {
        title: "Proyecto sin título",
        description: "Estamos preparando algo nuevo. ¡Mantente atento!",
        tags: ["Sin anunciar"],
      },
    },
  },
  fr: {
    gamesNav: "Jeux",
    releaseLabel: "Sortie",
    platformsLabel: "Plateformes",
    mediaKit: "Kit média",
    allRightsReserved: "© 2026 Decimate Games. Tous droits réservés.",
    viewGame: "Voir {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "Un jeu d’horreur coopératif où vous pillez un cargo maudit pour récupérer un butin précieux et sa boîte noire, avant de revenir vivant à votre avant-poste en mer.",
        tags: ["Coop", "Horreur", "Survie"],
      },
      "untitled-project": {
        title: "Projet sans titre",
        description: "Nous préparons quelque chose. Restez à l’écoute !",
        tags: ["Non annoncé"],
      },
    },
  },
  ar: {
    gamesNav: "الألعاب",
    releaseLabel: "الإصدار",
    platformsLabel: "المنصات",
    mediaKit: "حزمة الوسائط",
    allRightsReserved: "© 2026 Decimate Games. جميع الحقوق محفوظة.",
    viewGame: "عرض {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "لعبة رعب تعاونية حول مداهمة سفينة شحن ملعونة للحصول على غنائم ثمينة وصندوقها الأسود، ثم العودة إلى موقعك البحري على قيد الحياة.",
        tags: ["تعاوني", "رعب", "نجاة"],
      },
      "untitled-project": {
        title: "مشروع بلا عنوان",
        description: "نحن نعمل على شيء جديد. ترقبوا!",
        tags: ["غير معلن"],
      },
    },
  },
  bn: {
    gamesNav: "গেম",
    releaseLabel: "রিলিজ",
    platformsLabel: "প্ল্যাটফর্ম",
    mediaKit: "মিডিয়া কিট",
    allRightsReserved: "© 2026 Decimate Games. সর্বস্বত্ব সংরক্ষিত।",
    viewGame: "{title} দেখুন",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "একটি কো-অপ হরর গেম যেখানে আপনি একটি অভিশপ্ত কার্গো জাহাজ থেকে মূল্যবান লুট ও ব্ল্যাক বক্স সংগ্রহ করে জীবিত অবস্থায় আপনার অফশোর আউটপোস্টে ফিরে আসেন।",
        tags: ["কো-অপ", "হরর", "সারভাইভাল"],
      },
      "untitled-project": {
        title: "শিরোনামহীন প্রকল্প",
        description: "আমরা নতুন কিছু তৈরি করছি। অপেক্ষায় থাকুন!",
        tags: ["অঘোষিত"],
      },
    },
  },
  pt: {
    gamesNav: "Jogos",
    releaseLabel: "Lançamento",
    platformsLabel: "Plataformas",
    mediaKit: "Kit de mídia",
    allRightsReserved: "© 2026 Decimate Games. Todos os direitos reservados.",
    viewGame: "Ver {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "Um jogo de terror cooperativo sobre invadir um navio de carga amaldiçoado em busca de saque valioso e sua caixa preta, e depois voltar vivo ao seu posto avançado no mar.",
        tags: ["Co-op", "Terror", "Sobrevivência"],
      },
      "untitled-project": {
        title: "Projeto sem título",
        description: "Estamos preparando algo novo. Fique ligado!",
        tags: ["Não anunciado"],
      },
    },
  },
  ru: {
    gamesNav: "Игры",
    releaseLabel: "Выход",
    platformsLabel: "Платформы",
    mediaKit: "Медиакит",
    allRightsReserved: "© 2026 Decimate Games. Все права защищены.",
    viewGame: "Открыть {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "Кооперативная хоррор-игра о налёте на проклятое грузовое судно ради ценной добычи и чёрного ящика, после чего нужно живым вернуться на морской аванпост.",
        tags: ["Кооператив", "Хоррор", "Выживание"],
      },
      "untitled-project": {
        title: "Проект без названия",
        description: "Мы готовим кое-что новое. Следите за новостями!",
        tags: ["Не анонсировано"],
      },
    },
  },
  ur: {
    gamesNav: "گیمز",
    releaseLabel: "ریلیز",
    platformsLabel: "پلیٹ فارمز",
    mediaKit: "میڈیا کٹ",
    allRightsReserved: "© 2026 Decimate Games. جملہ حقوق محفوظ ہیں۔",
    viewGame: "{title} دیکھیں",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "ایک کو-آپ ہارر گیم جس میں آپ ایک ملعون کارگو جہاز سے قیمتی مال اور اس کا بلیک باکس حاصل کرتے ہیں، پھر زندہ بچ کر اپنے آف شور چوکی پر واپس آتے ہیں۔",
        tags: ["کو-آپ", "ہارر", "سروائیول"],
      },
      "untitled-project": {
        title: "بے نام پراجیکٹ",
        description: "ہم کچھ نیا بنا رہے ہیں۔ انتظار کریں!",
        tags: ["غیر اعلان شدہ"],
      },
    },
  },
  ja: {
    gamesNav: "ゲーム",
    releaseLabel: "リリース",
    platformsLabel: "プラットフォーム",
    mediaKit: "メディアキット",
    allRightsReserved: "© 2026 Decimate Games. All rights reserved.",
    viewGame: "{title}を見る",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "呪われた貨物船から貴重な戦利品とブラックボックスを奪い、生きて洋上拠点へ帰還する協力型ホラーゲームです。",
        tags: ["協力", "ホラー", "サバイバル"],
      },
      "untitled-project": {
        title: "無題のプロジェクト",
        description: "新しい作品を準備中です。続報をお待ちください！",
        tags: ["未発表"],
      },
    },
  },
  de: {
    gamesNav: "Spiele",
    releaseLabel: "Veröffentlichung",
    platformsLabel: "Plattformen",
    mediaKit: "Medienkit",
    allRightsReserved: "© 2026 Decimate Games. Alle Rechte vorbehalten.",
    viewGame: "{title} ansehen",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "Ein Koop-Horrorspiel, bei dem du ein verfluchtes Frachtschiff plünderst, um wertvolle Beute und die Blackbox zu sichern, und es lebend zurück zu deinem Offshore-Außenposten schaffst.",
        tags: ["Koop", "Horror", "Überleben"],
      },
      "untitled-project": {
        title: "Unbenanntes Projekt",
        description: "Wir arbeiten an etwas Neuem. Bleibt dran!",
        tags: ["Nicht angekündigt"],
      },
    },
  },
  ko: {
    gamesNav: "게임",
    releaseLabel: "출시",
    platformsLabel: "플랫폼",
    mediaKit: "미디어 키트",
    allRightsReserved: "© 2026 Decimate Games. 모든 권리 보유.",
    viewGame: "{title} 보기",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "저주받은 화물선을 습격해 귀중한 전리품과 블랙박스를 확보한 뒤, 해상 전초기지로 살아 돌아오는 협동 호러 게임입니다.",
        tags: ["협동", "호러", "생존"],
      },
      "untitled-project": {
        title: "제목 없는 프로젝트",
        description: "새로운 것을 준비 중입니다. 기대해 주세요!",
        tags: ["미공개"],
      },
    },
  },
  tr: {
    gamesNav: "Oyunlar",
    releaseLabel: "Çıkış",
    platformsLabel: "Platformlar",
    mediaKit: "Medya kiti",
    allRightsReserved: "© 2026 Decimate Games. Tüm hakları saklıdır.",
    viewGame: "{title} oyununu görüntüle",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "Lanetli bir kargo gemisini değerli ganimet ve kara kutusu için basıp ardından denizdeki karakoluna sağ dönmeyi konu alan kooperatif bir korku oyunu.",
        tags: ["Kooperatif", "Korku", "Hayatta kalma"],
      },
      "untitled-project": {
        title: "Adsız Proje",
        description: "Yeni bir şey hazırlıyoruz. Takipte kalın!",
        tags: ["Duyurulmadı"],
      },
    },
  },
  it: {
    gamesNav: "Giochi",
    releaseLabel: "Uscita",
    platformsLabel: "Piattaforme",
    mediaKit: "Media kit",
    allRightsReserved: "© 2026 Decimate Games. Tutti i diritti riservati.",
    viewGame: "Vedi {title}",
    gameCopy: {
      "shipping-nightmares": {
        title: "Shipping Nightmares",
        description:
          "Un horror cooperativo in cui saccheggi una nave cargo maledetta per bottino prezioso e la sua scatola nera, per poi tornare vivo al tuo avamposto offshore.",
        tags: ["Co-op", "Horror", "Sopravvivenza"],
      },
      "untitled-project": {
        title: "Progetto senza titolo",
        description: "Stiamo preparando qualcosa di nuovo. Restate sintonizzati!",
        tags: ["Non annunciato"],
      },
    },
  },
};

const RELEASE_VALUES = {
  en: { TBA: "TBA", "Coming Soon": "Coming Soon" },
  zh: { TBA: "待定", "Coming Soon": "即将推出" },
  hi: { TBA: "जल्द घोषित होगा", "Coming Soon": "जल्द आ रहा है" },
  es: { TBA: "Por anunciar", "Coming Soon": "Próximamente" },
  fr: { TBA: "À annoncer", "Coming Soon": "Bientôt" },
  ar: { TBA: "سيتم الإعلان عنه", "Coming Soon": "قريبا" },
  bn: { TBA: "ঘোষণা করা হবে", "Coming Soon": "শীঘ্রই আসছে" },
  pt: { TBA: "A anunciar", "Coming Soon": "Em breve" },
  ru: { TBA: "Будет объявлено", "Coming Soon": "Скоро" },
  ur: { TBA: "اعلان ہونا باقی ہے", "Coming Soon": "جلد آرہا ہے" },
  ja: { TBA: "未定", "Coming Soon": "近日公開" },
  de: { TBA: "Wird angekündigt", "Coming Soon": "Demnächst" },
  ko: { TBA: "추후 공개", "Coming Soon": "출시 예정" },
  tr: { TBA: "Duyurulacak", "Coming Soon": "Yakında" },
  it: { TBA: "Da annunciare", "Coming Soon": "In arrivo" },
};

const PLATFORM_VALUES = {
  en: { "Windows PC": "Windows PC" },
  zh: { "Windows PC": "Windows PC" },
  hi: { "Windows PC": "Windows PC" },
  es: { "Windows PC": "Windows PC" },
  fr: { "Windows PC": "PC Windows" },
  ar: { "Windows PC": "حاسوب Windows" },
  bn: { "Windows PC": "Windows PC" },
  pt: { "Windows PC": "PC Windows" },
  ru: { "Windows PC": "ПК Windows" },
  ur: { "Windows PC": "Windows PC" },
  ja: { "Windows PC": "Windows PC" },
  de: { "Windows PC": "Windows-PC" },
  ko: { "Windows PC": "Windows PC" },
  tr: { "Windows PC": "Windows PC" },
  it: { "Windows PC": "PC Windows" },
};

const GAME_TITLE_TRANSLATIONS = {
  en: {
    "shipping-nightmares": "Shipping Nightmares",
    "untitled-project": "Untitled Project",
  },
  zh: { "untitled-project": "未命名项目" },
  hi: { "untitled-project": "अनाम परियोजना" },
  es: { "untitled-project": "Proyecto sin título" },
  fr: { "untitled-project": "Projet sans titre" },
  ar: { "untitled-project": "مشروع بلا عنوان" },
  bn: { "untitled-project": "শিরোনামহীন প্রকল্প" },
  pt: { "untitled-project": "Projeto sem título" },
  ru: { "untitled-project": "Проект без названия" },
  ur: { "untitled-project": "بے نام پراجیکٹ" },
  ja: { "untitled-project": "無題のプロジェクト" },
  de: { "untitled-project": "Unbenanntes Projekt" },
  ko: { "untitled-project": "제목 없는 프로젝트" },
  tr: { "untitled-project": "Adsız Proje" },
  it: { "untitled-project": "Progetto senza titolo" },
};

function loadGames() {
  return starterGames;
}

function getGameCopy(game, t) {
  const localizedTitle =
    GAME_TITLE_TRANSLATIONS[t.languageCode]?.[game.id] ||
    GAME_TITLE_TRANSLATIONS.en[game.id] ||
    t.gameCopy?.[game.id]?.title;

  return {
    ...game,
    ...(t.gameCopy?.[game.id] || {}),
    title: localizedTitle || game.title,
    tags: t.gameCopy?.[game.id]?.tags || game.tags,
  };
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

function MarqueeText({ children, clipClassName, textClassName, direction = "ltr" }) {
  const clipRef = useRef(null);
  const textRef = useRef(null);
  const [shift, setShift] = useState(0);

  useLayoutEffect(() => {
    function measure() {
      const clip = clipRef.current;
      const text = textRef.current;
      if (!clip || !text) return;

      const overflow = Math.max(0, text.scrollWidth - clip.clientWidth);
      setShift(direction === "rtl" ? overflow : -overflow);
    }

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [children, direction]);

  const moving = Math.abs(shift) > 4;

  return (
    <div
      className={`${clipClassName} ${direction === "rtl" ? "marquee-rtl" : "marquee-ltr"}`}
      ref={clipRef}
    >
      <p
        className={`${textClassName || ""} ${moving ? "marquee-moving" : ""}`.trim()}
        ref={textRef}
        style={{ "--marquee-shift": `${shift}px` }}
      >
        {children}
      </p>
    </div>
  );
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
  const t = {
    ...TRANSLATIONS.en,
    ...(TRANSLATIONS[activeLanguage.code] || {}),
    ...EXTRA_TRANSLATIONS.en,
    ...(EXTRA_TRANSLATIONS[activeLanguage.code] || {}),
    languageCode: activeLanguage.code,
    isRtl: activeLanguage.dir === "rtl",
    releaseValues: RELEASE_VALUES[activeLanguage.code] || RELEASE_VALUES.en,
    platformValues: PLATFORM_VALUES[activeLanguage.code] || PLATFORM_VALUES.en,
  };
  const gameRouteMatch = route.match(/^#game\/(.+)$/);
  const selectedGame = gameRouteMatch
    ? visibleGames.find((game) => game.id === decodeURIComponent(gameRouteMatch[1]))
    : null;

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || "#home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = activeLanguage.code;
    document.documentElement.dir = activeLanguage.dir;
  }, [activeLanguage.code, activeLanguage.dir]);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_KEY, activeLanguage.code);
  }, [activeLanguage.code]);

  useEffect(() => {
    if (route === "#games" || route === "#home") {
      window.setTimeout(() => {
        document.querySelector(route)?.scrollIntoView({ behavior: "smooth" });
      }, 0);
    }
  }, [route]);

  return (
    <>
      <Header language={activeLanguage.code} setLanguage={setLanguage} t={t} />
      {route === "#contact" ? (
        <ContactPage t={t} />
      ) : selectedGame ? (
        <GameDetailPage game={selectedGame} setTrailer={setTrailer} t={t} />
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
        <a href="#games">{t.gamesNav}</a>
        <a href="#contact">{t.contact}</a>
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
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % playableGames.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [normalizedActiveIndex, playableGames.length]);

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
              <img src={game.railCover || game.cover} alt="" />
              <span>{getGameCopy(game, t).title}</span>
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
  const copy = getGameCopy(game, t);
  const shortDescription = getShortDescription(copy.description);

  return (
    <div className={featured ? "game-overlay featured" : "game-overlay"}>
      <div>
        <h2>{copy.title}</h2>
        <p className={featured ? "game-description-full" : undefined}>
          {featured ? copy.description : shortDescription}
        </p>
      </div>
      <div className="overlay-actions">
        <button className="trailer-button" onClick={() => setTrailer({ ...game, title: copy.title })}>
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
        {games.map((game) => {
          const copy = getGameCopy(game, t);

          return (
            <article className="game-card" key={game.id}>
              <a
                className="game-card-link"
                href={`#game/${encodeURIComponent(game.id)}`}
                aria-label={t.viewGame.replace("{title}", copy.title)}
              >
                <GameArtwork game={game} t={t} />
              </a>
              <div className="game-card-content">
                <div className="game-card-copy">
                  <h2>{copy.title}</h2>
                  <p className="game-card-description">{copy.description}</p>
                </div>
                <div className="game-card-actions">
                  <button
                    className="trailer-button"
                    type="button"
                    onClick={() => setTrailer({ ...game, title: copy.title })}
                  >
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
            </article>
          );
        })}
      </div>
    </section>
  );
}

function GameDetailPage({ game, setTrailer, t }) {
  const copy = getGameCopy(game, t);

  return (
    <main className={t.isRtl ? "game-detail-page is-rtl-detail" : "game-detail-page"}>
      <section className="game-detail-layout">
        <article className="game-detail-post">
          <div className="game-detail-media">
            <img src={game.cover} alt="" />
            <div className="detail-tags">
              {(copy.tags || [game.genre]).map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="game-detail-copy">
            <h1>{copy.title}</h1>
            <p>{copy.description}</p>
            <div className="detail-info-row">
              <div className="detail-meta">
                <strong>{t.releaseLabel}</strong>
                <span>{t.releaseValues?.[game.release] || game.release}</span>
              </div>
              <div className="detail-meta">
                <strong>{t.platformsLabel}</strong>
                <span>
                  {game.platforms
                    .map((platform) => t.platformValues?.[platform] || platform)
                    .join(", ")}
                </span>
              </div>
            </div>
            <div className="detail-actions">
              <button
                className="trailer-button"
                onClick={() => setTrailer({ ...game, title: copy.title })}
              >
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
                {t.mediaKit}
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}

function ContactPage({ t }) {
  return (
    <main className="contact-page">
      <section className="contact-layout">
        <div className="contact-card">
          <h1>{t.contactUs}</h1>
          <p className="contact-intro">{t.contactIntro}</p>
          <div className="email-list">
            <a href="mailto:contact@decimategames.com">
              <Mail size={18} aria-hidden="true" />
              <span>contact@decimategames.com</span>
            </a>
          </div>
        </div>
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
    { icon: SiYoutube, label: "YouTube", href: "https://www.youtube.com/@Decimate_Games" },
    { icon: SiDiscord, label: "Discord", href: "https://discord.com/invite/RBHPkSgvyA" },
    { icon: SiX, label: "X", href: "https://x.com/decimate_games" },
    { icon: SiTiktok, label: "TikTok", href: "https://tiktok.com/@decimategames" },
    { icon: SiInstagram, label: "Instagram", href: "https://instagram.com/decimategames" },
    { icon: SiFacebook, label: "Facebook", href: "https://facebook.com/decimategames" },
    { icon: SiReddit, label: "Reddit", href: "https://reddit.com/r/DecimateGames" },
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
      <span>{t.allRightsReserved}</span>
    </footer>
  );
}

createRoot(document.getElementById("root")).render(<App />);