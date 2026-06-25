"use client";

import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import {
  ArrowUpLeft,
  Braces,
  Check,
  CircleCheck,
  Code2,
  Copy,
  Database,
  Gauge,
  Github,
  GitBranch,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contact = {
  email: "abdulahhisham@gmail.com",
  phone: "01095908407",
  github: "https://github.com/Abdullah-Hisham",
  location: "Egypt",
};

const navItems = [
  { label: "عنّي", href: "#about" },
  { label: "الخدمات", href: "#services" },
  { label: "المشاريع", href: "#projects" },
  { label: "تواصل", href: "#contact" },
];

const techTicker = [
  "Node.js",
  "NestJS",
  "TypeScript",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Linux",
  "Git",
  "Microservices",
  "Message Queues",
  "REST APIs",
  "System Design",
];

const services = [
  {
    title: "Backend Development",
    text: "خدمات API واضحة، وحدات NestJS منظمة، ومنطق أعمال قابل للاختبار.",
    icon: Server,
  },
  {
    title: "System Design",
    text: "تقسيم مسؤوليات، حدود خدمات، ومسارات بيانات تساعد المنتج على النمو.",
    icon: Workflow,
  },
  {
    title: "Databases",
    text: "تصميم PostgreSQL عملي مع Redis للتخزين المؤقت والطوابير السريعة.",
    icon: Database,
  },
  {
    title: "Performance",
    text: "تحسين الاستجابة، تقليل العمل المتكرر، وفصل المهام الثقيلة للخلفية.",
    icon: Gauge,
  },
];

const projects = [
  {
    number: "01",
    title: "Joudify",
    href: "https://joudify.net/",
    type: "Team Project",
    sticker: "مشروع فريق",
    description:
      "ساهمت ضمن فريق العمل في تطوير أجزاء من البنية الخلفية وتحسين بعض الخدمات والعمليات البرمجية داخل المنصة.",
    role:
      "مساهمة Backend ضمن فريق تطوير. هذا مشروع جماعي وليس تنفيذًا فرديًا أو مشروعًا منفردًا.",
    technologies: ["Backend Services", "API Workflows", "Platform Operations"],
    features: ["تحسين خدمات قائمة", "دعم عمليات برمجية", "تنسيق مع فريق العمل"],
    accent: "var(--blue-paper)",
  },
  {
    number: "02",
    title: "ScholarSync LMS",
    type: "Learning Platform",
    sticker: "LMS",
    description:
      "منصة تعليمية متكاملة لإدارة الطلاب والدورات والمدفوعات والإشعارات.",
    role:
      "تصميم وتنفيذ خدمات Backend واضحة الحدود مع صلاحيات ومعالجة خلفية.",
    technologies: ["NestJS", "PostgreSQL", "Redis"],
    features: ["Authentication", "RBAC", "Queue Processing", "Background Jobs"],
    accent: "var(--yellow-paper)",
  },
  {
    number: "03",
    title: "NotifyFlow",
    type: "Events Core",
    sticker: "Events",
    description: "منصة مركزية لإدارة الإشعارات والأحداث وفصل منطق التنبيه.",
    role:
      "بناء خدمات Event Driven قابلة للتوسع الأفقي مع Background Processing.",
    technologies: ["NestJS", "Redis"],
    features: [
      "Event Driven Architecture",
      "Notification Management",
      "Background Processing",
      "Horizontal Scaling",
    ],
    accent: "var(--pink-paper)",
  },
];

const techGroups = [
  {
    title: "Backend",
    icon: Server,
    items: ["Node.js", "NestJS", "TypeScript", "REST APIs"],
  },
  {
    title: "Databases",
    icon: Database,
    items: ["PostgreSQL", "Redis"],
  },
  {
    title: "DevOps",
    icon: GitBranch,
    items: ["Docker", "Linux", "Git"],
  },
  {
    title: "Architecture",
    icon: Braces,
    items: ["System Design", "Microservices", "Message Queues", "Scalable"],
  },
];

const mindset = [
  {
    title: "Performance First",
    text: "الأداء جزء من التصميم منذ البداية، وليس طبقة تلميع متأخرة.",
    icon: Zap,
  },
  {
    title: "Clean Boundaries",
    text: "كل خدمة لها مسؤولية واضحة حتى لا يتحول النظام إلى كتلة يصعب تطويرها.",
    icon: Code2,
  },
  {
    title: "Operate Safely",
    text: "أفكر في الأخطاء والطوابير والتعافي كجزء طبيعي من بناء المنتج.",
    icon: ShieldCheck,
  },
];

function MotionSection({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={shouldReduceMotion ? false : { opacity: 0.94, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-10 grid gap-5 border-b-2 border-border pb-6 md:grid-cols-[0.65fr_1fr] md:items-end">
      <div>
        <p className="mb-2 text-sm font-bold text-primary">{eyebrow}</p>
        <h2 className="max-w-xl text-4xl font-black leading-tight text-foreground sm:text-6xl">
          {title}
        </h2>
      </div>
      <p className="max-w-2xl text-base font-medium leading-8 text-muted-foreground md:justify-self-end">
        {children}
      </p>
    </div>
  );
}

function DoodleStar({ className = "" }: { className?: string }) {
  return (
    <motion.span
      aria-hidden
      animate={{ rotate: [-4, 5, -4], y: [0, -5, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className={`sticker-star ${className}`}
    >
      ✦
    </motion.span>
  );
}

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-8 items-center border-2 border-border bg-secondary px-3 py-1 text-xs font-black text-secondary-foreground shadow-[2px_2px_0_0_var(--offset-shadow)]">
      {children}
    </span>
  );
}

function ProjectPreview({
  title,
  accent,
  type,
}: {
  title: string;
  accent: string;
  type: string;
}) {
  return (
    <div className="relative border-2 border-border bg-card p-3 shadow-[6px_6px_0_0_var(--offset-shadow)]">
      <div
        className="mb-3 flex h-28 items-end justify-between border-2 border-border p-3"
        style={{ background: accent }}
      >
        <div>
          <p className="text-xs font-black uppercase text-foreground">{type}</p>
          <p className="mt-1 text-2xl font-black leading-none text-foreground">
            {title}
          </p>
        </div>
        <ArrowUpLeft aria-hidden className="size-6 text-foreground" />
      </div>
      <div className="grid gap-2">
        <span className="h-3 w-11/12 border-2 border-border bg-background" />
        <span className="h-3 w-8/12 border-2 border-border bg-background" />
        <span className="h-3 w-10/12 border-2 border-border bg-background" />
      </div>
    </div>
  );
}

function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const subject = encodeURIComponent(
    name ? `رسالة Portfolio من ${name}` : "رسالة من Portfolio",
  );
  const body = encodeURIComponent(
    [`الاسم: ${name || "-"}`, `البريد: ${email || "-"}`, "", message].join("\n"),
  );

  window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
}

export function PortfolioPage() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copyContact(label: string, value: string) {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    window.setTimeout(() => setCopied(null), 1600);
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-50 border-b-2 border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <a
            href="#top"
            className="flex h-11 items-center gap-2 border-2 border-border bg-card px-3 text-sm font-black shadow-[3px_3px_0_0_var(--offset-shadow)] transition-transform hover:-translate-y-0.5"
          >
            <Sparkles aria-hidden className="size-4 text-primary" />
            <span>عبدالله</span>
          </a>

          <nav
            aria-label="التنقل الرئيسي"
            className="hidden border-2 border-border bg-card shadow-[3px_3px_0_0_var(--offset-shadow)] md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-l-2 border-border px-4 py-2 text-sm font-black transition-colors last:border-l-0 hover:bg-[var(--yellow-paper)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <a href="#contact">
                تواصل معي
                <Mail aria-hidden className="size-4" />
              </a>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section id="top" className="relative border-b-2 border-border">
        <DoodleStar className="left-6 top-24 hidden bg-[var(--pink-paper)] sm:flex" />
        <DoodleStar className="bottom-24 right-8 hidden bg-[var(--blue-paper)] lg:flex" />

        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-20">
          <motion.div
            initial={{ opacity: 0.96, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <p className="mb-5 inline-flex border-2 border-border bg-card px-4 py-2 text-sm font-black shadow-[4px_4px_0_0_var(--offset-shadow)]">
              Backend Systems · APIs · مصر
            </p>
            <h1 className="max-w-4xl text-6xl font-black leading-[0.92] tracking-normal text-foreground sm:text-8xl lg:text-9xl">
              عبدالله
              <br />
              هشام
            </h1>
            <p className="mt-5 max-w-2xl text-3xl font-black leading-tight text-foreground sm:text-5xl">
              أبني{" "}
              <span className="paper-highlight">Backend</span>
              <br />
              قابل للتوسع.
            </p>
            <p className="mt-5 max-w-2xl text-lg font-medium leading-9 text-muted-foreground">
              أنظمة خلفية سريعة، APIs نظيفة، وقواعد بيانات مصممة بعقلية تشغيل
              حقيقية.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#projects">
                  المشاريع
                  <ArrowUpLeft aria-hidden className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">
                  تواصل معي
                  <MessageSquare aria-hidden className="size-4" />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0.95, rotate: -1.5, y: 18 }}
            animate={{ opacity: 1, rotate: -1.5, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mx-auto w-full max-w-xl border-4 border-border bg-card p-4 shadow-[12px_12px_0_0_var(--offset-shadow)]"
          >
            <div className="mb-4 flex items-center justify-between border-b-2 border-border pb-3">
              <div>
                <p className="text-sm font-black text-primary">SYSTEM SKETCH</p>
                <p className="text-xs font-bold text-muted-foreground">
                  خريطة عمل Backend مختصرة
                </p>
              </div>
              <Terminal aria-hidden className="size-6 text-primary" />
            </div>

            <div className="grid gap-3">
              {[
                ["Request", "REST API + Validation"],
                ["Service", "NestJS Business Logic"],
                ["Queue", "Background Jobs"],
                ["Data", "PostgreSQL + Redis"],
              ].map(([label, value], index) => (
                <motion.div
                  key={label}
                  animate={{ x: [0, index % 2 === 0 ? -3 : 3, 0] }}
                  transition={{
                    duration: 4 + index,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="grid grid-cols-[88px_1fr] items-center gap-3 border-2 border-border bg-background p-3"
                >
                  <span className="border-2 border-border bg-[var(--yellow-paper)] px-3 py-2 text-center text-sm font-black text-foreground">
                    {label}
                  </span>
                  <span className="font-black text-foreground">{value}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {["Low Latency", "Scale Ready", "Clean Code"].map((item) => (
                <div
                  key={item}
                  className="border-2 border-border bg-secondary p-3 text-center text-xs font-black"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="border-t-2 border-border bg-foreground py-4 text-background">
          <div className="marquee-track flex w-max gap-8 whitespace-nowrap text-lg font-black">
            {[...techTicker, ...techTicker].map((tech, index) => (
              <span key={`${tech}-${index}`} className="flex items-center gap-8">
                {tech}
                <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <MotionSection id="about" className="border-b-2 border-border">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <div>
            <p className="mb-3 text-sm font-black text-primary">01 / عنّي</p>
            <h2 className="text-4xl font-black leading-tight sm:text-6xl">
              Backend بهدوء مهندس.
            </h2>
          </div>
          <div className="grid gap-5 text-lg font-medium leading-9 text-muted-foreground">
            <p>
              أركز على بناء خدمات خلفية تعيش طويلًا: تصميم واضح، أداء محسوب،
              وقواعد بيانات لا تتحول إلى عبء بعد أول نمو حقيقي.
            </p>
            <p>
              أتعامل مع المنتج كمنظومة تشغيل كاملة؛ من الـ API وحتى الطوابير
              والمعالجة الخلفية وحدود المسؤوليات.
            </p>
          </div>
        </div>
      </MotionSection>

      <MotionSection id="services" className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle eyebrow="02 / الخدمات" title="أشياء أبنيها بوضوح">
            نفس جرأة التصميم، لكن في الكود أفضّل الهدوء: قرارات قليلة، أسماء
            دقيقة، وبنية لا تحتاج شرحًا طويلًا.
          </SectionTitle>

          <div className="grid border-2 border-border bg-card md:grid-cols-[0.55fr_1fr]">
            <div className="border-b-2 border-border p-6 md:border-b-0 md:border-l-2">
              <p className="text-6xl font-black text-primary">30-60</p>
              <p className="mt-2 text-xl font-black">ثانية لفهم ما أقدمه</p>
              <p className="mt-4 font-medium leading-8 text-muted-foreground">
                الصفحة مصممة ليعرف الزائر بسرعة من أنا، ماذا أبني، وما الذي
                يجعلني مناسبًا لفريق يحتاج Backend قوي.
              </p>
            </div>
            <div className="grid md:grid-cols-2">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="group border-b-2 border-border p-5 transition-transform hover:-translate-y-1 hover:bg-[var(--blue-paper)] md:border-l-2 [&:nth-last-child(-n+2)]:md:border-b-0"
                  >
                    <span className="mb-5 flex size-11 items-center justify-center border-2 border-border bg-[var(--yellow-paper)] text-foreground shadow-[3px_3px_0_0_var(--offset-shadow)]">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="text-2xl font-black">{service.title}</h3>
                    <p className="mt-3 font-medium leading-7 text-muted-foreground group-hover:text-foreground">
                      {service.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection id="projects" className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle eyebrow="03 / المشاريع" title="مشاريع مختارة">
            ثلاثة أمثلة فقط، لأن الهدف ليس ملء الصفحة؛ الهدف توضيح نوع الأنظمة
            التي أستطيع العمل عليها.
          </SectionTitle>

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <motion.article
                key={project.title}
                whileHover={{ y: -6, rotate: project.number === "02" ? 1 : -1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative border-4 border-border bg-card p-4 shadow-[9px_9px_0_0_var(--offset-shadow)]"
              >
                <span className="absolute -top-4 left-5 rotate-3 border-2 border-border bg-[var(--pink-paper)] px-3 py-1 text-xs font-black shadow-[3px_3px_0_0_var(--offset-shadow)]">
                  {project.sticker}
                </span>
                <ProjectPreview
                  title={project.title}
                  type={project.type}
                  accent={project.accent}
                />
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-black text-primary">
                      {project.number}
                    </p>
                    <h3 className="mt-1 text-3xl font-black leading-tight">
                      {project.title}
                    </h3>
                  </div>
                  {project.href ? (
                    <Button asChild variant="outline" size="sm">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`زيارة مشروع ${project.title}`}
                      >
                        زيارة
                        <ArrowUpLeft aria-hidden className="size-4" />
                      </a>
                    </Button>
                  ) : null}
                </div>

                <p className="mt-4 font-medium leading-8 text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-3 border-y-2 border-border py-3 text-sm font-black leading-7">
                  {project.role}
                </p>

                <div className="mt-4">
                  <p className="mb-3 text-sm font-black text-primary">
                    التقنيات
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </div>
                </div>

                <ul className="mt-4 grid gap-2 text-sm font-bold text-muted-foreground">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CircleCheck
                        aria-hidden
                        className="size-4 shrink-0 text-primary"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="stack" className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle eyebrow="04 / Tech Stack" title="أدوات بدون استعراض">
            لا توجد نسب ولا أشرطة مهارة. كل مجموعة هنا تمثل مساحة عمل واضحة
            داخل النظام.
          </SectionTitle>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {techGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <article
                  key={group.title}
                  className="border-4 border-border bg-card p-5 shadow-[7px_7px_0_0_var(--offset-shadow)]"
                  style={{
                    transform: `rotate(${index % 2 === 0 ? "-1deg" : "1deg"})`,
                  }}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-2xl font-black">{group.title}</h3>
                    <span className="flex size-10 items-center justify-center border-2 border-border bg-[var(--blue-paper)]">
                      <Icon aria-hidden className="size-5" />
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="mindset" className="border-b-2 border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <SectionTitle eyebrow="05 / Mindset" title="ملاحظات هندسية صغيرة">
            لمسات أقرب للملاحظات الورقية من المرجع، لكن المحتوى عملي ومباشر.
          </SectionTitle>

          <div className="grid gap-5 lg:grid-cols-3">
            {mindset.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  animate={{ rotate: [0, index === 1 ? -1.2 : 1.2, 0] }}
                  transition={{
                    duration: 5 + index,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="border-4 border-border bg-card p-6 shadow-[8px_8px_0_0_var(--offset-shadow)]"
                >
                  <span className="mb-5 flex size-12 items-center justify-center border-2 border-border bg-[var(--yellow-paper)]">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="text-2xl font-black">{item.title}</h3>
                  <p className="mt-3 font-medium leading-8 text-muted-foreground">
                    {item.text}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection id="contact">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
          <div className="border-4 border-border bg-card p-6 shadow-[10px_10px_0_0_var(--offset-shadow)]">
            <p className="mb-3 text-sm font-black text-primary">06 / التواصل</p>
            <h2 className="text-4xl font-black leading-tight sm:text-6xl">
              جاهز نبني نظامًا أنظف؟
            </h2>
            <p className="mt-4 font-medium leading-8 text-muted-foreground">
              راسلني لو لديك منصة تحتاج Backend واضح، سريع، وقابل للتوسع بدون
              تعقيد زائد.
            </p>

            <div className="mt-8 grid gap-3">
              {[
                {
                  label: "email",
                  value: contact.email,
                  href: `mailto:${contact.email}`,
                  icon: Mail,
                },
                {
                  label: "phone",
                  value: contact.phone,
                  href: `tel:${contact.phone}`,
                  icon: Phone,
                },
                {
                  label: "github",
                  value: "github.com/Abdullah-Hisham",
                  href: contact.github,
                  icon: Github,
                },
                {
                  label: "location",
                  value: contact.location,
                  href: null,
                  icon: MapPin,
                },
              ].map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <Icon aria-hidden className="size-5 text-primary" />
                    <span dir={item.label === "email" ? "ltr" : undefined}>
                      {item.value}
                    </span>
                  </>
                );

                return (
                  <div
                    key={item.label}
                    className="grid grid-cols-[1fr_auto] items-center gap-2"
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.label === "github" ? "_blank" : undefined}
                        rel={
                          item.label === "github" ? "noreferrer" : undefined
                        }
                        className="flex min-h-12 items-center gap-3 border-2 border-border bg-background px-3 text-sm font-black transition-transform hover:-translate-y-0.5"
                      >
                        {content}
                      </a>
                    ) : (
                      <p className="flex min-h-12 items-center gap-3 border-2 border-border bg-background px-3 text-sm font-black">
                        {content}
                      </p>
                    )}
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label={`نسخ ${item.label}`}
                      onClick={() => copyContact(item.label, item.value)}
                    >
                      {copied === item.label ? (
                        <Check aria-hidden className="size-4" />
                      ) : (
                        <Copy aria-hidden className="size-4" />
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="border-4 border-border bg-card p-6 shadow-[10px_10px_0_0_var(--offset-shadow)]"
          >
            <div className="mb-6 border-b-2 border-border pb-4">
              <p className="text-2xl font-black">رسالة مباشرة</p>
              <p className="mt-1 text-sm font-bold text-muted-foreground">
                سيتم فتح تطبيق البريد بعد الإرسال.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-black">
                الاسم
                <Input name="name" placeholder="اسمك" autoComplete="name" />
              </label>
              <label className="grid gap-2 text-sm font-black">
                البريد الإلكتروني
                <Input
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  dir="ltr"
                />
              </label>
            </div>
            <label className="mt-4 grid gap-2 text-sm font-black">
              الرسالة
              <Textarea
                name="message"
                required
                placeholder="اكتب باختصار نوع المشروع أو المشكلة الهندسية..."
              />
            </label>
            <Button type="submit" size="lg" className="mt-5 w-full sm:w-auto">
              إرسال الرسالة
              <Send aria-hidden className="size-4" />
            </Button>
          </form>
        </div>
      </MotionSection>

      <footer className="border-t-2 border-border bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm font-black sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>عبدالله هشام · Backend Engineer</p>
          <p dir="ltr">Portfolio 2026</p>
        </div>
      </footer>
    </main>
  );
}
