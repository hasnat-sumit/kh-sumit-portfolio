import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { profile } from "@/content/profile";
import { projects, type Project } from "@/content/projects";
import { Section } from "./section";

const stackChip =
  "rounded-md border border-border bg-muted/40 px-2 py-1 text-xs font-medium text-muted-foreground";

const linkButton = cn(
  buttonVariants({ variant: "secondary" }),
  "h-9 gap-1.5 border border-border px-3 text-sm font-semibold"
);

export function ProjectsSection() {
  return (
    <Section className="container mx-auto"
      id="projects"
      kicker="Featured Projects"
      title="Things I've built"
      description="Projects I designed, built and deployed — from a repair booking platform to an editorial journal and a personal finance tracker."
      headerExtra={
        <a
          href={`${profile.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-10 gap-1.5 border-border px-4 text-sm font-semibold"
          )}
        >
          All repositories
          <ArrowUpRightIcon className="size-4" />
        </a>
      }
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkButton}
        >
          GitHub
          <ArrowUpRightIcon className="size-4" />
        </a>
      ) : null}

      {project.apiGithub ? (
        <a
          href={project.apiGithub}
          target="_blank"
          rel="noopener noreferrer"
          className={linkButton}
        >
          API repo
          <ArrowUpRightIcon className="size-4" />
        </a>
      ) : null}

      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants(),
            "h-9 gap-1.5 bg-[#4d94ff] px-3 text-sm font-semibold text-neutral-950 hover:bg-[#4d94ff]/90"
          )}
        >
          Live site
          <ArrowUpRightIcon className="size-4" />
        </a>
      ) : null}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-[#4d94ff]/40">
      {/* Project image */}
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden border-b border-border bg-muted/30">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
            className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-sm text-muted-foreground">
            Project preview
          </div>
        )}
      </div>

      {/* Project details */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold leading-snug tracking-tight">
          {project.bengaliName ? (
            <>
              {project.bengaliName}
              <span className="block mt-1 text-sm font-medium text-muted-foreground">
                {project.name}
              </span>
            </>
          ) : (
            project.name
          )}
        </h3>

        <p className="mt-2 text-sm font-medium text-muted-foreground">
          {project.tagline}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Technology stack */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech} className={stackChip}>
              {tech}
            </li>
          ))}
        </ul>

        {/* Project links */}
        <div className="mt-6">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
