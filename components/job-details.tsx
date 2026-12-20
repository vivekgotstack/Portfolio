"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import "./job-details.css";

const labels = ["Read more…", "Seriously?", "Show less"] as const;

export function JobDetails() {
  const [stage, setStage] = useState(0);
  const full = stage === 2;

  return (
    <div className="job-details">
      <div id="up24-work" hidden={stage === 0}>
        <p>On ModaStitch, I connected the Next.js storefront to Java 21 and Spring Boot services. I also took the store live, so “it works on my machine” stopped being a particularly useful fucking answer.</p>
        <p>For The Morning Express, the challenge is helping readers find their city’s stories, switch languages and save articles alongside breaking news and video bulletins.</p>
      </div>
      <div id="up24-technical" hidden={!full}>
        <h4>Under the hood</h4>
        <p><strong>Access.</strong> I used Spring Security and JSON Web Tokens to protect the store’s APIs. The backend checks the token when a signed-in customer makes a request.</p>
        <p><strong>Storage.</strong> I mapped Java objects to relational data with JPA and connected the Spring Boot application to PostgreSQL on Neon. I kept the database settings in the production environment.</p>
        <p><strong>Deployment.</strong> I packaged the backend with Maven, deployed it over SSH to an Ubuntu VPS and configured NGINX to route incoming requests to Spring Boot. The Next.js frontend runs on Vercel.</p>
        <p><strong>What that means at 3 a.m.</strong> If the shop loads but a request fails, I can trace it from the browser through NGINX and the Java service to PostgreSQL. That’s where I usually discover who fucked up. It’s a very short suspect list.</p>
      </div>
      <button type="button" className="text-link" aria-expanded={stage > 0}
        aria-controls="up24-work up24-technical"
        onClick={() => setStage(full ? 0 : stage + 1)}>
        {labels[stage]}
        {full ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
      </button>
    </div>
  );
}
