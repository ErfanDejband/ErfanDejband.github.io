import Image from "next/image";
import { ProjectCard } from "@/components/project-card";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { pageMetadata, personJsonLd } from "@/lib/metadata";
import { getFeaturedProjects } from "@/lib/projects";

export const metadata = pageMetadata({
  title: "Yury Davydov",
  description:
    "AI engineer who ships production LLM systems, recommendations, and real-time vision. Open to roles.",
  path: "/",
  absoluteTitle: true,
});

export default async function ProfilePage() {
  const featured = await getFeaturedProjects();

  return (
    <article className="stack">
      <div className="identity">
        {profile.portrait ? (
          <Image
            className="portrait"
            src={profile.portrait}
            alt="Portrait of Yury Davydov"
            width={192}
            height={190}
            priority
          />
        ) : null}
        <div>
          <h1>{profile.name}</h1>
          <p className="headline">{profile.headline}</p>
        </div>
      </div>
      {profile.intro.map((sentence) => (
        <p key={sentence} className="measure">
          {sentence}
        </p>
      ))}
      <dl className="readout">
        <div>
          <dt>Location</dt>
          <dd>{profile.location}</dd>
        </div>
        <div>
          <dt>Focus</dt>
          <dd>{profile.focus}</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{profile.tools}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{profile.status}</dd>
        </div>
      </dl>
      <p className="cv-row">
        <a className={buttonVariants()} href="/cv/Yury_Davydov_AI_Engineer.pdf">
          CV: AI Engineer
        </a>
        <a className={buttonVariants()} href="/cv/Yury_Davydov_Full_Stack.pdf">
          CV: Software Engineer (Full-Stack)
        </a>
      </p>
      <section>
        <h2 className="section-label">Featured work</h2>
        <div className="card-grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="section-label">Experience</h2>
        <ol className="timeline">
          {profile.experience.map((job) => (
            <li key={`${job.organization}-${job.start}`}>
              <h3>{job.title}</h3>
              <p className="job-org">{job.organization}</p>
              <p className="job-meta">{job.displayRange}</p>
              <p>{job.context}</p>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2 className="section-label">Education</h2>
        <ul className="education">
          {profile.education.map((item) => (
            <li key={item.institution}>
              <h3>
                {item.degree} {item.field}
              </h3>
              <p>{item.institution}</p>
              <p className="job-meta">{item.years}</p>
            </li>
          ))}
        </ul>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
    </article>
  );
}
