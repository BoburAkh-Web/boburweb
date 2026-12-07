import type { Lang } from "./translations";

export type VisitorContent = {
  checkinEyebrow: string;
  checkinTitle: string;
  checkinBody: string;
  namePlaceholder: string;
  checkinButton: string;
  checkingIn: string;
  success: (name: string) => string;
  error: string;
  privacy: string;
  ownerLink: string;
  authTitle: string;
  authBody: string;
  continueGoogle: string;
  continueLovable: string;
  authError: string;
  dashboardTitle: string;
  dashboardBody: string;
  totalNames: string;
  recentNames: string;
  empty: string;
  backHome: string;
  signOut: string;
  languageLabel: string;
  onlyOwner: string;
};

const en: VisitorContent = {
  checkinEyebrow: "Say hello",
  checkinTitle: "Let me know you visited",
  checkinBody: "Leave just your name — no email or account needed.",
  namePlaceholder: "Your name",
  checkinButton: "Leave my name",
  checkingIn: "Saving…",
  success: (name) => `Thanks, ${name}! Your visit has been noted.`,
  error: "Please enter a name between 2 and 60 characters and try again.",
  privacy: "Only your name and the site language are saved. Your visit still counts if you skip this.",
  ownerLink: "Visitor list",
  authTitle: "Your private visitor list",
  authBody: "Sign in with Bobur’s owner account to see the names visitors chose to share.",
  continueGoogle: "Continue with Google",
  continueLovable: "Continue with Lovable",
  authError: "Sign-in didn’t complete. Please try again.",
  dashboardTitle: "Visitor check-ins",
  dashboardBody: "These names were shared voluntarily. Total visits, pages and traffic sources are in your Lovable Analytics tab.",
  totalNames: "names shared",
  recentNames: "Recent check-ins",
  empty: "No visitor names yet. They’ll appear here after someone uses the check-in form.",
  backHome: "Back to portfolio",
  signOut: "Sign out",
  languageLabel: "Site language",
  onlyOwner: "This page is private to Bobur’s owner account.",
};

const uz: VisitorContent = {
  checkinEyebrow: "Salom ayting",
  checkinTitle: "Tashrif buyurganingizni ayting",
  checkinBody: "Faqat ismingizni qoldiring — email yoki hisob kerak emas.",
  namePlaceholder: "Ismingiz",
  checkinButton: "Ismimni qoldirish",
  checkingIn: "Saqlanmoqda…",
  success: (name) => `Rahmat, ${name}! Tashrifingiz qayd etildi.`,
  error: "2–60 belgidan iborat ism kiriting va qayta urinib ko‘ring.",
  privacy: "Faqat ismingiz va sayt tili saqlanadi. Buni o‘tkazib yuborsangiz ham tashrifingiz hisoblanadi.",
  ownerLink: "Tashrifchilar ro‘yxati",
  authTitle: "Shaxsiy tashrifchilar ro‘yxatingiz",
  authBody: "Tashrifchilar ulashgan ismlarni ko‘rish uchun Bobur’ning egalik hisobi bilan kiring.",
  continueGoogle: "Google orqali davom etish",
  continueLovable: "Lovable orqali davom etish",
  authError: "Kirish yakunlanmadi. Qayta urinib ko‘ring.",
  dashboardTitle: "Tashrif qaydlari",
  dashboardBody: "Bu ismlar tashrifchilar tomonidan ixtiyoriy qoldirilgan. Umumiy tashriflar, sahifalar va trafik manbalari Lovable Analytics bo‘limida.",
  totalNames: "ism qoldirilgan",
  recentNames: "So‘nggi qaydlar",
  empty: "Hozircha tashrifchilar ismi yo‘q. Kimdir formani to‘ldirgandan keyin shu yerda ko‘rinadi.",
  backHome: "Portfolioga qaytish",
  signOut: "Chiqish",
  languageLabel: "Sayt tili",
  onlyOwner: "Bu sahifa faqat Bobur’ning egalik hisobi uchun.",
};

const ru: VisitorContent = {
  checkinEyebrow: "Поздоровайтесь",
  checkinTitle: "Дайте мне знать, что вы зашли",
  checkinBody: "Оставьте только своё имя — email и аккаунт не нужны.",
  namePlaceholder: "Ваше имя",
  checkinButton: "Оставить имя",
  checkingIn: "Сохраняем…",
  success: (name) => `Спасибо, ${name}! Ваш визит отмечен.`,
  error: "Введите имя длиной от 2 до 60 символов и попробуйте снова.",
  privacy: "Сохраняются только ваше имя и язык сайта. Визит всё равно учитывается, если вы пропустите форму.",
  ownerLink: "Список посетителей",
  authTitle: "Ваш приватный список посетителей",
  authBody: "Войдите в аккаунт владельца Бобура, чтобы увидеть имена, которыми поделились посетители.",
  continueGoogle: "Продолжить с Google",
  continueLovable: "Продолжить с Lovable",
  authError: "Не удалось завершить вход. Попробуйте ещё раз.",
  dashboardTitle: "Отметки посетителей",
  dashboardBody: "Эти имена посетители оставили добровольно. Общее число визитов, страницы и источники трафика находятся во вкладке Lovable Analytics.",
  totalNames: "имён оставлено",
  recentNames: "Последние отметки",
  empty: "Имён пока нет. Они появятся здесь после того, как кто-то заполнит форму.",
  backHome: "Вернуться к портфолио",
  signOut: "Выйти",
  languageLabel: "Язык сайта",
  onlyOwner: "Эта страница доступна только аккаунту владельца Бобура.",
};

export const visitorContent: Record<Lang, VisitorContent> = { en, uz, ru };
