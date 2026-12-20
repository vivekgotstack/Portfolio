import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { ContactForm } from "./contact-form";
import { ContactCartoon } from "./contact-cartoon";
import { DeskScene } from "./desk-scene";
import { JobDetails } from "./job-details";

const jobs = [
  {
    company: "UP24Network",
    role: "Web Developer",
    period: "June 2026 – present",
    text: "I built and deployed ModaStitch, a fashion store, and work on The Morning Express, a Hindi and English news portal covering Uttar Pradesh and beyond.",
    details: <JobDetails />,
  },
  {
    company: "TrainX",
    role: "Apprentice",
    period: "Sep – Dec 2025",
    text: "I spent my on-site apprenticeship writing Java, working through data structures and designing relational databases.",
  },
];

function Socials() {
  return (
    <div className="socials">
      <a href="https://github.com/vivekgotstack" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
      <a href="https://www.linkedin.com/in/randomvivek/" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
      <a href="https://x.com/vivekgotstack" aria-label="X" target="_blank" rel="noreferrer"><FaXTwitter /></a>
      <a href="mailto:vivekgotstack@gmail.com" aria-label="Email Vivek"><Mail strokeWidth={2.3} /></a>
    </div>
  );
}

function AboutDoodle() {
  return (
    <svg className="ink about-art" viewBox="0 0 320 270" aria-hidden="true" strokeWidth="4">
      <g className="held">
        <path fill="var(--paper)" d="M32 56L205 11L221 81L49 124Z" />
        <path d="M42 60L206 19M54 124L43 84M122 107L136 170L146 169L132 104" />
        <text x="51" y="98" transform="rotate(-14 51 98)" fill="currentColor" stroke="none" fontSize="29" textLength="155" lengthAdjust="spacingAndGlyphs" fontFamily="var(--pencil)" fontWeight="700">hire this sick fuck</text>
      </g>
      <path d="M186 155L182 211L236 215L230 154M185 173Q145 192 136 160M185 212L163 250L142 249M228 217L241 252L265 252M230 170Q272 215 278 152L271 141M278 152L282 136M278 152L292 143" />
      <path fill="var(--paper)" d="M207 89Q164 86 164 131Q167 166 215 163Q257 159 248 116Q245 88 206 89Z" />
      <path d="M209 90Q203 65 223 60M210 89L230 76M187 142L208 144L225 137M295 158L309 153M295 167L306 169"/>
      <path className="blink" d="M190 124v1M212 123v1" strokeWidth="6"/>
      <path strokeWidth="2" d="M111 251L280 255M143 258L236 260M257 250l27-1"/>
    </svg>
  );
}

export function PortfolioExperience() {
  return (
    <main className="wrap home">
      <section id="top" className="hero">
        <div className="intro">
          <p className="hello">
            Hey, I’m
            <svg className="ink" viewBox="0 0 40 37" strokeWidth="3.7" aria-hidden="true">
              <path d="M5 20L9 3M16 25L30 9M22 33L37 29" />
            </svg>
          </p>
          <h1>Vivek Nigam
            <svg className="ink name-underline" viewBox="0 0 480 30" preserveAspectRatio="none" aria-hidden="true">
              <path d="M5 20Q174 2 472 8Q338 6 165 24Q253 19 292 22" pathLength="1" strokeWidth="4.6"/>
            </svg>
          </h1>
          <p className="intro-text"><strong>Full-stack developer</strong> from Lucknow, India.<br />I build web apps with Java, Spring Boot and React. My ego got its own fucking domain.</p>
          <div className="actions">
            <Link href="/work" className="button solid">View work <ArrowUpRight /></Link>
            <a href="#contact" className="button">Let’s talk <Mail /></a>
          </div>
          <Socials />
        </div>
        <DeskScene />
        <a href="#about" className="scroll-link">
          scroll down
          <svg className="ink" viewBox="0 0 52 62" strokeWidth="2.8" aria-hidden="true">
            <path d="M8 3C38 2 47 34 31 31S26 1 40 24Q48 38 30 57L31 41M30 57L45 52" />
          </svg>
        </a>
      </section>
      <section className="section about" id="about">
        <div className="column"><h2>About me</h2><AboutDoodle /></div>
        <div className="bio">
          <p>I like owning the whole build. If the checkout breaks at 3 a.m., I can call the frontend guy, the backend guy and the idiot who deployed it. It’s a very short call.</p>
          <p>I studied computer science at RR Institute of Modern Technology in Lucknow. I like building products I can follow all the way from a click in the browser to a row in the database.</p>
          <h3 className="skills-title">Skills</h3>
          <dl className="stack">
            <dt>Languages</dt><dd>Java 21, JavaScript, TypeScript, SQL, HTML, CSS</dd>
            <dt>Frontend</dt><dd>React, Next.js, Tailwind CSS, shadcn/ui</dd>
            <dt>Backend</dt><dd>Spring Boot, Spring Core, Spring AOP, Spring REST, REST API design</dd>
            <dt>Security</dt><dd>Spring Security, JWT, OAuth, Clerk</dd>
            <dt>Data</dt><dd>PostgreSQL, Neon, MySQL, Firebase, IndexedDB, Spring Data JPA, Hibernate, Spring JDBC, Prisma</dd>
            <dt>Deployment</dt><dd>Ubuntu Linux, SSH, NGINX, Docker, Vercel</dd>
            <dt>Tools</dt><dd>Git, GitHub, Maven, Postman</dd>
            <dt>Integrations</dt><dd>OpenRouter, Chrome extensions, progressive web apps, Tauri</dd>
          </dl>
          <Link className="text-link" href="/work">See what I’ve built <ArrowUpRight /></Link>
        </div>
      </section>
      <section className="section" id="experience">
        <div className="column"><h2>Experience</h2><span className="aside">proof I’ve left the house.</span></div>
        <div className="jobs">
          {jobs.map((job) => (
            <article key={job.company}>
              <div className="job-line"><h3>{job.company}</h3><span>{job.period}</span></div>
              <p className="role">{job.role}</p>
              <p>{job.text}</p>
              {job.details}
            </article>
          ))}
        </div>
      </section>
      <section className="section" id="contact">
        <div className="column">
          <h2>Let’s talk</h2>
          <p>Have a project, a job, or a particularly good bug report?</p>
          <a className="email" href="mailto:vivekgotstack@gmail.com">vivekgotstack@gmail.com <ArrowUpRight size={19} /></a>
          <Socials />
          <ContactCartoon />
        </div>
        <ContactForm />
      </section>
      <footer>
        <span>© {new Date().getFullYear()} Vivek Nigam</span>
        <a href="#top">Back to top <ArrowUp size={18} /></a>
      </footer>
    </main>
  );
}
