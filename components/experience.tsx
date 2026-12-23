import styles from "./home.module.css";

export function Experience() {
  return (
    <section className="home-section" aria-labelledby="experience">
      <div className="section-heading">
        <h2 id="experience">Experience</h2>
      </div>
      <article className={styles.role}>
        <div>
          <h3>Web Development Intern</h3>
          <p>
            <a href="https://www.connectfor.org/" target="_blank" rel="noopener noreferrer">
              ConnectFor
            </a>
            {" · Remote"}
          </p>
        </div>
        <p className={styles.dates}>
          <time dateTime="2025-07">Jul 2025</time> – <time dateTime="2025-11">Nov 2025</time>
        </p>
        <ul className={styles.summary}>
          <li>Developed a full-stack website for an NGO using Next.js, Strapi, Tailwind CSS, and Firebase.</li>
          <li>Built a custom Content Management System (CMS) to streamline website content updates and enable independent content management by non-technical users.</li>
          <li>Integrated an e-commerce section, enabling product listings and online shopping within the platform.</li>
        </ul>
      </article>
    </section>
  );
}
