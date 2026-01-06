import WebGLHero from "./components/WebGLHero";
import DownloadButton from "./components/DownloadButton";

const summaryText =
  "AI Solutions Architect with a proven track record of designing and deploying over 120 GenAI applications across AWS, GCP, and Vercel environments. Expert in shifting organizational AI adoption from 47% to 97% and delivering over $1M in savings through agentic workflows and automation. Experienced in guiding clients as a trusted advisor, translating complex business requirements into secure, scalable RAG architectures and production-grade AI systems.";

const skillGroups = [
  {
    title: "Cloud & Architecture",
    items: [
      "AWS",
      "Google Cloud Platform (GCP)",
      "Vercel",
      "Next.js",
      "Salesforce Architecture",
    ],
  },
  {
    title: "AI & ML",
    items: [
      "Generative AI",
      "LLMs (OpenAI, Anthropic, Gemini)",
      "RAG",
      "Agentic Workflows",
      "Model Context Protocol (MCP)",
      "Prompt Engineering",
    ],
  },
  {
    title: "Methodologies",
    items: ["Agile", "QA Engineering", "Project Management"],
  },
];

const experience = [
  {
    title: "AI Solutions Architect | Assent",
    meta: "Canada | February 2025 - Present",
    bullets: [
      "Architected and deployed a GenAI stack utilizing OpenAI, Anthropic, and Gemini models, featuring live RAG and agentic workflows integrated directly into Salesforce and internal applications.",
      "Achieved a massive increase in internal AI adoption, rising from 47% to 97%, by building intuitive and secure tools.",
      "Delivered over $1M in company savings by automating over 20,000 man-hours annually through custom MCP tools and AI-driven process improvements.",
      "Established robust governance and documentation frameworks, enabling secure transition from prototype to production architectures.",
    ],
  },
  {
    title: "AI Solutions Architect | Sesh | Ai Solutions",
    meta: "Toronto, Ontario | November 2021 - Present",
    bullets: [
      "Designed and implemented the architecture for over 120 GenAI applications currently live in production across 30 different clients.",
      "Built over 90 chatbots using AWS and Vercel to solve specific operational challenges and improve customer engagement.",
      "Acted as a technical advisor to small and medium businesses, refactoring manual processes into GenAI-powered workflows.",
      "Managed a community of 100+ members, providing education on AI tools, automation, and latest industry developments.",
    ],
  },
  {
    title: "Salesforce Consultant | Online Business Systems",
    meta: "Toronto, Ontario | June 2024 - November 2024",
    bullets: [
      "Led the implementation of Agentforce AI assistants, defining prompts, actions, and data access security for client workflows.",
      "Developed reusable configuration patterns for Marketing Cloud Account Engagement to streamline delivery times.",
      "Aligned sales and marketing teams through end-to-end automation setups and scoring models.",
    ],
  },
  {
    title: "Salesforce Manager | Globalization Partners",
    meta: "Ontario, Canada | November 2018 - November 2023",
    bullets: [
      "Managed the architecture and roadmap for a Salesforce environment supporting 1,000+ users and global operations.",
      "Launched early GenAI experiments, including the internal 'GIA' chatbot and LLM-assisted development workflows for Jira integration.",
      "Oversaw critical integrations and security best practices to ensure platform scalability during high-growth periods.",
    ],
  },
];

const communityHighlights = [
  {
    label: "Speaker & Educator",
    text: "Delivered webinars and talks on AI workflows for Latinas in Tech and Somos Latinos in Tech Ottawa.",
  },
  {
    label: "Open Source",
    text: "Maintain a portfolio of applied GenAI projects and agentic workflow examples on GitHub (Oruga420).",
  },
];

const education = {
  degree: "Ingenieria en Sistemas (Systems Engineering)",
  school: "Universidad Marista de MAcrida | 2004 - 2007",
};

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <WebGLHero />
        <div className="hero-shape shape-one" aria-hidden="true" />
        <div className="hero-shape shape-two" aria-hidden="true" />
        <div className="hero-shape shape-three" aria-hidden="true" />
        <div className="hero-inner">
          <div>
            <h1 className="name">Alejandro De La Mora</h1>
            <p className="role">AI Solutions Architect</p>
            <div className="summary-card">
              <h2>Professional Summary</h2>
              <p>{summaryText}</p>
              <ul className="summary-highlights">
                {communityHighlights.map((item) => (
                  <li key={item.label}>
                    <span className="highlight-label">{item.label}:</span> {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <aside className="contact-card">
            <h2>Contact</h2>
            <ul>
              <li>
                <span>Phone number</span>
                <a href="tel:+14372433693">+1 437 243 3693</a>
              </li>
              <li>
                <span>Email</span>
                <a href="mailto:alex@seshwithfriends.org">
                  alex@seshwithfriends.org
                </a>
              </li>
              <li>
                <span>Linkedin</span>
                <a
                  href="https://www.linkedin.com/in/amorac/"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  linkedin.com/in/amorac
                </a>
              </li>
              <li>
                <span>Website</span>
                <a
                  href="https://www.eloruga.com/about/index.html"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  eloruga.com/about/index.html
                </a>
              </li>
              <li>
                <span>GitHub</span>
                <a
                  href="https://github.com/Oruga420"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  github.com/Oruga420
                </a>
              </li>
            </ul>
            <DownloadButton />
          </aside>
        </div>
      </header>

      <section className="section expertise">
        <h2>Areas of Expertise</h2>
        <div className="expertise-grid">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="pill-row">
                {group.items.map((item) => (
                  <span className="pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section experience">
        <h2>Work Experience</h2>
        {experience.map((role) => (
          <article className="job" key={role.title}>
            <div className="job-head">
              <h3>{role.title}</h3>
              <span className="job-meta">{role.meta}</span>
            </div>
            <ul>
              {role.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="section education">
        <h2>Education</h2>
        <div className="education-grid">
          <article className="edu-card">
            <h3>{education.degree}</h3>
            <p>{education.school}</p>
          </article>
        </div>
      </section>
    </main>
  );
}
