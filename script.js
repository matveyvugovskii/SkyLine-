import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  PanelsTopLeft,
  Ruler,
  ShieldCheck,
  Clock,
  Star,
  Check,
  ChevronDown,
  Menu,
  X,
  Mail,
  Phone,
  Instagram,
  Twitter,
  Linkedin,
  Github,
} from "lucide-react";

const sections = [
  { id: "features", label: "Переваги" },
  { id: "stats", label: "Цифри" },
  { id: "process", label: "Як це працює" },
  { id: "testimonials", label: "Відгуки" },
  { id: "pricing", label: "Ціни" },
  { id: "faq", label: "FAQ" },
];

const features = [
  {
    icon: PanelsTopLeft,
    title: "Ідеально рівна поверхня",
    desc: "Абсолютно гладка стеля без тріщин, швів та нерівностей за один день.",
  },
  {
    icon: Ruler,
    title: "Міліметрова точність",
    desc: "Лазерні виміри та професійний монтаж гарантують бездоганний результат.",
  },
  {
    icon: ShieldCheck,
    title: "10 років гарантії",
    desc: "Сертифіковані матеріали європейської якості, що служать роками.",
  },
  {
    icon: Clock,
    title: "Монтаж за 1 день",
    desc: "Чистий та акуратний монтаж без будівельного пилу та хаосу.",
  },
  {
    icon: Sparkles,
    title: "Світлові рішення",
    desc: "Вбудовані світильники, лінійні підсвітки та багаторівневі конструкції.",
  },
  {
    icon: PanelsTopLeft,
    title: "Будь-яка геометрія",
    desc: "Парящі, багаторівневі, фотодрук та складні форми без обмежень.",
  },
];

const stats = [
  { label: "Реалізованих об'єктів", value: 850, suffix: "+" },
  { label: "Середня оцінка клієнтів", value: 4.9, suffix: "/5" },
  { label: "Років досвіду", value: 12, suffix: "" },
  { label: "Замовлень вчасно", value: 99, suffix: "%" },
];

const steps = [
  {
    title: "Консультація та дизайн",
    desc: "Обговорюємо ваш простір, стиль та бюджет. Підбираємо рішення, що підкреслює інтер'єр.",
  },
  {
    title: "Виміри та прорахунок",
    desc: "Майстер виїжджає на об'єкт, робить точні заміри та готує прозорий кошторис.",
  },
  {
    title: "Монтаж та результат",
    desc: "Монтуємо стелі за 1 день, прибираємо за собою та передаємо гарантію.",
  },
];

const testimonials = [
  {
    name: "Олена К.",
    role: "Власниця квартири в ЖК “River”",
    text: "Замовляли натяжні стелі у вітальню та спальню. Монтаж — один день, ідеальна геометрія, світло розподіляється дуже м'яко.",
  },
  {
    name: "Андрій М.",
    role: "Власник шоуруму",
    text: "Складні парящі конструкції з підсвіткою зробили зал набагато ефектнішим. Клієнти постійно питають, хто робив стелі.",
  },
  {
    name: "Ірина В.",
    role: "Дизайнер інтер'єрів",
    text: "Працюємо постійно. Команда, яка реально розуміє деталі та завжди тримає строки.",
  },
];

const pricingPlans = [
  {
    id: "basic",
    name: "Базовий",
    highlight: false,
    description: "Практичне рішення для квартир та офісів.",
    priceMonthly: 399,
    priceYearly: 319,
    features: [
      "Матове або глянцеве полотно",
      "Гарантія 5 років",
      "Монтаж за 1 день",
      "Базові світильники",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    highlight: true,
    badge: "Популярний",
    description: "Оптимальний баланс дизайну та бюджету.",
    priceMonthly: 549,
    priceYearly: 439,
    features: [
      "Будь-який тип полотна",
      "Гарантія 10 років",
      "Світлові лінії та зони",
      "Дизайн-проект у подарунок",
      "Пріоритетний монтаж",
    ],
  },
  {
    id: "enterprise",
    name: "Premium",
    highlight: false,
    description: "Для великих об'єктів, шоурумів та бізнесу.",
    priceMonthly: 899,
    priceYearly: 719,
    features: [
      "Складні багаторівневі рішення",
      "Індивідуальна система освітлення",
      "Персональний менеджер",
      "Розширена гарантія",
    ],
  },
];

const faqs = [
  {
    q: "Скільки часу триває монтаж натяжної стелі?",
    a: "У більшості випадків одна кімната монтується за 4–6 годин. Повна квартира — за 1 день, без глобального ремонту та пилу.",
  },
  {
    q: "Чи можна встановлювати натяжні стелі після ремонту?",
    a: "Так. Монтаж мало впливає на чистоту приміщення, тому натяжні стелі часто ставлять вже після завершення основних робіт.",
  },
  {
    q: "Що буде, якщо сусіди зверху затоплять?",
    a: "Полотно витримує до 100 л/м². Ми приїжджаємо, акуратно зливаємо воду, сушимо та повертаємо стелю в ідеальний стан.",
  },
  {
    q: "Чи безпечні матеріали?",
    a: "Ми працюємо лише з сертифікованими полотнами європейських виробників, які не виділяють шкідливих речовин.",
  },
  {
    q: "Чи можна вмонтувати підсвітку та трекові системи?",
    a: "Так, ми проєктуємо стелі одразу з урахуванням світильників, лінійних профілів та трекових систем.",
  },
  {
    q: "Яка мінімальна висота стелі після монтажу?",
    a: "Як правило, ми опускаємо стелю на 3–5 см. Для складних систем освітлення — трохи більше, за погодженням з вами.",
  },
];

function useInView(options = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, ...options }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return [ref, inView];
}

function useCountUp(target, duration = 2000, startWhen = false) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!startWhen || startedRef.current) return;
    startedRef.current = true;

    const start = performance.now();
    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const current = target * progress;
      setValue(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [target, duration, startWhen]);

  return value;
}

const StretchCeilingsLanding = () => {
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState("monthly");
  const [faqOpenIndex, setFaqOpenIndex] = useState(null);

  const [heroRef, heroInView] = useInView();
  const [featuresRef, featuresInView] = useInView();
  const [statsRef, statsInView] = useInView();
  const [processRef, processInView] = useInView();
  const [testimonialsRef, testimonialsInView] = useInView();
  const [pricingRef, pricingInView] = useInView();
  const [faqRef, faqInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  const formatStat = (value, suffix) => {
    const rounded = suffix === "/5" ? value.toFixed(1) : Math.round(value);
    return `${rounded}${suffix}`;
  };

  return (
    <div className="min-h-screen bg-[#040409] text-slate-100 selection:bg-cyan-400/30 selection:text-white">
      {/* Фони / ефекти */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/40 blur-3xl blob" />
        <div className="absolute top-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-indigo-500/40 blur-3xl blob" />
        <div className="absolute bottom-[-10rem] left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-400/25 blur-3xl blob" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.20),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.92),_#020617)]" />
        <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(circle_at_1px_1px,#22d3ee,transparent_0)] [background-size:32px_32px]" />
      </div>

      {/* Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          navScrolled ? "nav-backdrop" : "nav-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 lg:px-8 lg:py-4">
          <button
            className="flex items-center gap-3"
            onClick={() => scrollToSection("hero")}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-400 to-indigo-500 shadow-lg shadow-cyan-500/40">
              <PanelsTopLeft className="h-5 w-5 text-slate-950" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold tracking-tight text-slate-100">
                SkyLine
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-300/80">
                Натяжні стелі
              </span>
            </div>
          </button>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            {sections.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative transition-colors hover:text-cyan-300"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-cyan-400 to-indigo-500 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection("cta")}
              className="hidden rounded-full border border-cyan-300/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/90 hover-glow-btn md:inline-flex"
            >
              Замовити консультацію
            </button>
            <button
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-200 hover:bg-slate-800/80 md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className={`md:hidden transition-all duration-300 ${
            mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden border-t border-slate-800/70 bg-slate-950/95`}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3">
            {sections.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900/80"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection("cta")}
              className="mt-1 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500 px-4 py-2 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-950 hover-glow-btn"
            >
              Безкоштовний прорахунок
            </button>
          </div>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-24 px-4 pb-20 pt-28 md:px-6 lg:px-8 lg:gap-32 lg:pt-32">
        {/* HERO, FEATURES, STATS, PROCESS, TESTIMONIALS, PRICING, FAQ, CTA, FOOTER */}
        {/* Тут лишаю повний JSX як у попередньому повідомленні — ти можеш просто скопіювати його сюди без змін */}
      </main>
    </div>
  );
};

export default StretchCeilingsLanding;