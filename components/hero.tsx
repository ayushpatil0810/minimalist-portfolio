"use client";

import Image from "next/image";
import Link from "next/link";
import { icons } from "@/config/icons";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { FileTextIcon, FoldersIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { DepthOutlineButton } from "@/components/ui/depth-outline-button";
import { ChromaticTextReveal } from "@/components/motion/chromatic-text-reveal";
import { SocialLinks } from "@/components/social-links";

const heroBuilds = ["AI systems.", "full-stack apps.", "backend systems."] as const;

const heroLanguages = [
  {
    name: "TypeScript",
    icon: icons["TypeScript"],
    iconClass: "w-3.5 h-3.5 rounded-[2px]",
  },
  {
    name: "Go",
    icon: icons["Go"],
    iconClass: "w-[18px] h-3.5",
  },
  {
    name: "Python",
    icon: icons["Python"],
    iconClass: "w-3.5 h-3.5",
  },
] as const;

/** Portrait tile with mouse-follow 3D tilt — weighted physical spring */
function TiltAvatar({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Weighted, critically-damped spring — feels like a physical object, no overshoot
  const springX = useSpring(x, { stiffness: 160, damping: 20 });
  const springY = useSpring(y, { stiffness: 160, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        reducedMotion
          ? {}
          : {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              perspective: 800,
            }
      }
      className="relative size-28 sm:size-32 md:size-36 [@media(max-height:500px)_and_(orientation:landscape)]:size-22 rounded-full overflow-hidden shrink-0 ring-1 ring-black/8 dark:ring-white/12 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.16),0_2px_6px_-1px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.7)]"
    >
      <Image
        src="https://avatars.githubusercontent.com/u/94798136?v=4"
        alt="Ayush Patil"
        width={144}
        height={144}
        sizes="(max-height: 500px) and (orientation: landscape) 88px, (min-width: 768px) 144px, (min-width: 640px) 128px, 112px"
        className="w-full h-full object-cover"
        preload
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/25 dark:ring-white/10"
        aria-hidden="true"
      />
    </motion.div>
  );
}

export function Hero() {
  const reducedMotion = Boolean(useReducedMotion());

  const enterTransition = (delay: number, duration = 0.45) =>
    reducedMotion
      ? { duration: 0.2, delay: 0 }
      : { type: "spring" as const, bounce: 0, duration, delay };

  return (
    <section className="relative mb-8 flex min-h-[clamp(25rem,68svh,39rem)] flex-col justify-center gap-6 pt-4 pb-8 sm:gap-7 md:mb-12 md:gap-8 md:pb-12 [@media(max-height:500px)_and_(orientation:landscape)]:min-h-0 [@media(max-height:500px)_and_(orientation:landscape)]:gap-4 [@media(max-height:500px)_and_(orientation:landscape)]:pt-0">
      {/* Support group: portrait + identity + 3D stack keycaps (one entrance per container) */}
      <motion.div
        initial={reducedMotion ? false : { y: 4 }}
        animate={{ y: 0 }}
        transition={enterTransition(0, 0.45)}
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8"
      >
        <TiltAvatar reducedMotion={reducedMotion} />

        <div className="flex flex-col gap-2">
          <span className="text-3xl md:text-4xl font-semibold leading-none tracking-[-0.03em] text-foreground">
            Ayush Patil
          </span>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] md:text-sm text-muted-foreground font-mono tracking-tight">
            <span>AI Engineer</span>
            <span
              className="text-muted-foreground/45 select-none"
              aria-hidden="true"
            >
              •
            </span>
            <span>Full Stack Developer</span>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground/85 tracking-tight">
            <Image
              src="/india-flag.png"
              alt=""
              width={18}
              height={12}
              className="w-[18px] h-[12px] rounded-[2px] shrink-0 object-cover"
              unoptimized
            />
            <span>India</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1.5">
            {heroLanguages.map(({ name, icon, iconClass }) => (
              <span
                key={name}
                className="inline-flex select-none items-center gap-1.5 pl-2.5 pr-3.5 py-1.5 rounded-lg text-[0.75rem] font-mono leading-none bg-white text-neutral-800 shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_1px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.75),inset_0_-1px_2px_rgba(0,0,0,0.04)] dark:bg-zinc-900 dark:text-zinc-100 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.4),0_6px_14px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_2px_rgba(0,0,0,0.5)]"
              >
                {icon && (
                  <Image
                    src={icon}
                    alt=""
                    width={18}
                    height={14}
                    className={`${iconClass} shrink-0 object-contain`}
                    unoptimized
                  />
                )}
                <span>{name}</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Lead + bio group */}
      <div className="flex flex-col gap-3 [@media(max-height:500px)_and_(orientation:landscape)]:gap-2">
        <motion.h1
          aria-label="I build AI systems, full-stack apps, and backend systems."
          initial={reducedMotion ? false : { y: 4 }}
          animate={{ y: 0 }}
          transition={enterTransition(0.07, 0.5)}
          className="text-[2rem] sm:text-[2.6rem] md:text-[3rem] font-semibold text-foreground wrap-anywhere"
        >
          <ChromaticTextReveal prefix="I build" words={heroBuilds} />
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { y: 4 }}
          animate={{ y: 0 }}
          transition={enterTransition(0.125, 0.45)}
          className="max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base"
        >
          Just a curious human who builds software.
        </motion.p>
      </div>

      {/* Support: CTA row + social links stacked along left axis */}
      <motion.div
        initial={reducedMotion ? false : { y: 4 }}
        animate={{ y: 0 }}
        transition={enterTransition(0.165, 0.45)}
        className="flex flex-col items-start gap-5 md:gap-7 [@media(max-height:500px)_and_(orientation:landscape)]:gap-4"
      >
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <DepthOutlineButton
            asChild
            size="md"
            variant="primary"
            className="h-auto min-h-10 px-2.5 py-1.5 font-medium active:scale-[0.97] sm:px-5"
          >
            <Link href="/resume" style={{ letterSpacing: "-0.01em" }}>
              <FileTextIcon size={16} className="shrink-0" />
              <span>View Resume</span>
            </Link>
          </DepthOutlineButton>

          <DepthOutlineButton
            asChild
            size="md"
            className="h-auto min-h-10 px-2.5 py-1.5 font-medium active:scale-[0.97] sm:px-5"
          >
            <Link href="/projects" style={{ letterSpacing: "-0.01em" }}>
              <FoldersIcon size={16} className="shrink-0" />
              <span>See Projects</span>
            </Link>
          </DepthOutlineButton>
        </div>

        <SocialLinks tooltipPlacement="bottom">
          <a
            href="#contact"
            className="inline-flex min-h-10 items-center rounded-md px-2 text-sm font-medium text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Contact
          </a>
        </SocialLinks>
      </motion.div>
    </section>
  );
}
