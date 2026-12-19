import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectSketch } from "@/components/project-sketch";
import { ProjectPreview } from "@/components/project-preview";
import "./work.css";

export const metadata = {
  title: "Selected work | Vivek Nigam",
  description: "The Morning Express, ModaStitch, ChatSaver and Email ReplyCraft. Four projects by Vivek Nigam.",
};

const projects = [
  {
    id: "news", title: "The Morning Express", category: "News portal",
    href: "https://themorningexpres.com/",
    copy: "A bilingual news portal covering Uttar Pradesh, India and the world. Read in Hindi or English, follow your city and save stories for later.",
    tags: ["Local news", "Video bulletins", "Live updates"],
    media: [],
  },
  {
    id: "fashion", title: "ModaStitch", category: "Fashion store",
    href: "https://modastitch.com",
    copy: "A fashion storefront built from checkout to deployment. I connected the Next.js shop to Spring Boot services and deployed the backend on an Ubuntu VPS.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "NGINX"],
    media: ["/projects/modastitch.mp4"],
  },
  {
    id: "vault", title: "ChatSaver", category: "Private workspace",
    href: "https://chatsaver.viveknigam.co.in",
    copy: "A local-first home for notes and selected ChatGPT conversations. Read offline, lock a vault and sync across the web and desktop apps.",
    tags: ["Next.js", "Spring Boot", "IndexedDB", "Tauri"],
    media: ["/projects/chatsaver-vault.png", "/projects/chatsaver-integrations.png"],
  },
  {
    id: "reply", title: "Email ReplyCraft", category: "Gmail extension",
    href: "https://email-reply-craft.vercel.app/",
    copy: "An AI writing assistant that drafts replies inside Gmail. Choose a tone, edit the result and revisit earlier drafts without leaving your inbox.",
    tags: ["React", "OpenRouter", "Chrome Extension"],
    media: ["/projects/replycraft-extension.png", "/projects/replycraft-generator.png"],
  },
] as const;

export default function WorkPage() {
  return (
    <main className="wrap work-book" id="work">
      <div className="work-heading">
        <h1>Shit I built</h1>
        <span>and somehow kept alive.</span>
      </div>
      <div className="work-grid">
        {projects.map(({ id, title, category, href, copy, tags, media }, index) => (
          <article className="work-card" key={id}>
            <a className="panel" href={href} target="_blank" rel="noreferrer" aria-label={"Open " + title}>
              <span className="corner">0{index + 1}</span>
              <ProjectSketch id={id} />
            </a>
            <div className="project-info">
              <p className="caption">{category}{id === "news" && <span>Latest</span>}</p>
              <h2><a href={href} target="_blank" rel="noreferrer">{title}<ArrowUpRight /></a></h2>
              <p>{copy}</p>
              {id === "news" && <strong>Coming soon to Google Play</strong>}
              <ul>{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <div className="work-actions">
                <a className="text-link" href={href} target="_blank" rel="noreferrer">Visit site <ArrowUpRight size={19} /></a>
                {media.length > 0 && <ProjectPreview title={title} media={media} />}
              </div>
            </div>
          </article>
        ))}
      </div>
      <footer><Link href="/#top"><ArrowLeft size={17}/> Back home</Link><Link href="/#contact">Let’s talk <ArrowUpRight size={19} /></Link></footer>
    </main>
  );
}
