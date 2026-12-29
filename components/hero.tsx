import Image from "next/image";
import Link from "next/link";
import { EnvelopeSimpleIcon, FileTextIcon } from "@phosphor-icons/react/dist/ssr";
import { SocialLinks } from "@/components/social-links";
import styles from "./home.module.css";

export function Hero() {
  return (
    <section aria-labelledby="name" className={styles.intro}>
      <div className={styles.identity}>
        <Link href="/about" className={styles.portrait} aria-label="About Ayush">
          <Image src="/ayush.png" alt="" width={80} height={80} preload unoptimized />
        </Link>
        <div>
          <h1 id="name">Ayush Patil</h1>
          <p>AI Engineer • <span className="inline-block">Full Stack Developer</span></p>
        </div>
        <a href="#contact" className={styles.availability}>Open to work</a>
      </div>

      <p className={styles.bio}>
        I study <span className={styles.subject}><span aria-hidden className={styles.book} />AI and data science</span>{" "}
        in <span className={styles.subject}>
          <svg className={styles.map} viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M1 6 8 4l8 3 7-2v15l-7 2-8-3-7 2Z" fill="#b4df9b" />
            <path d="m8 4 8 3v15l-8-3Z" fill="#86c078" />
            <path d="m1 16 7-4 8 4 7-4" stroke="#fff" strokeWidth="2.5" />
            <path d="m1 19 7-3 8 4 7-2" stroke="#6bbafa" strokeWidth="2" />
            <path d="M18.5 6.7c0 4.1-5.5 9.3-5.5 9.3S7.5 10.8 7.5 6.7a5.5 5.5 0 1 1 11 0Z" fill="#ef4c3e" />
            <circle cx="13" cy="6.5" r="2.2" fill="white" />
          </svg>Pune, India</span>. I build web applications and the backend services that help AI agents search, remember context, and use tools.
      </p>

      <div className={styles.links}>
        <div className="action-group">
          <a href="#contact" className="action-link">
            <EnvelopeSimpleIcon size={18} aria-hidden /> Contact
          </a>
          <Link href="/resume" className="action-link">
            <FileTextIcon size={18} aria-hidden /> Resume
          </Link>
        </div>
        <SocialLinks tooltipPlacement="bottom" includeEmail={false} />
      </div>
    </section>
  );
}
