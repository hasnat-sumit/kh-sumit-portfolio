export type ProjectImage = {
  src: string
  alt: string
  width: number
  height: number
}

export type Project = {
  slug: string
  name: string
  bengaliName?: string
  tagline: string
  description: string
  features: string[]
  stack: string[]
  github: string
  /** Separate backend repository, when the API lives in its own repo. */
  apiGithub?: string
  live?: string
  image?: ProjectImage
  flagship?: boolean
}

// Descriptions, features and stacks come from each repository's README and package.json.
export const projects: Project[] = [
  {
    slug: "nuclear-journal",
    name: "Nuclear Journal",
    tagline: "Editorial publishing platform for nuclear science",
    description:
      "A publishing platform for nuclear science, engineering, energy, radiation protection and safety. Qualified writers submit articles, reviewers evaluate them in confidence, and editors make every publication decision — while anyone can read published work without an account.",
    features: [
      "Writer → reviewer → editor workflow with role-based permissions",
      "Rich-text article editor with image uploads",
      "Server-rendered public pages for search engines",
      "Email verification and optional Google sign-in",
      "Separate Express REST API with all permission checks server-side",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Express", "MongoDB", "Better Auth", "Tiptap", "Cloudinary"],
    github: "https://github.com/hasnat-sumit/nuclear-journals",
    live: "https://nuclearjournals.vercel.app",
    image: {
      src: "/images/projects/nuclear-journal.png",
      alt: "Nuclear Journal homepage with the headline “Advancing Knowledge in Nuclear Science” over a photo of cooling towers",
      width: 1896,
      height: 931,
    },
    flagship: true,
  },
  {
    slug: "hisab",
    name: "Hisab",
    bengaliName: "হিসাব",
    tagline: "Personal finance & vehicle cost tracker in Taka",
    description:
      "A mobile-first app for tracking income, expenses and savings in Bangladeshi Taka (৳), plus bikes and cars with their fuel, mileage and running costs — and private storage for vehicle documents. Installable on your phone like a native app.",
    features: [
      "Monthly income, expenses and savings with all-time totals",
      "Fuel log with reliable and estimated mileage per vehicle",
      "Cost-per-km and per-vehicle monthly spend",
      "Private vehicle-document storage on Vercel Blob",
      "Email and Google sign-in, installable as a PWA",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "MongoDB", "Mongoose", "Better Auth"],
    github: "https://github.com/hasnat-sumit/hisab",
    live: "https://hisab-psi-seven.vercel.app",
    image: {
      src: "/images/projects/hisab.png",
      alt: "Hisab dashboard showing total savings, monthly income, expenses and savings, and two motorbikes with mileage",
      width: 1887,
      height: 878,
    },
  },
  {
    slug: "studio-space",
    name: "StudioSpace",
    tagline: "Book creative spaces by the hour",
    description:
      "A peer-to-peer marketplace for booking photo studios, sound stages, podcast rooms, music suites and art workshops by the hour. One account type means every user can both book studios and list their own.",
    features: [
      "Search and filter studios by category, price and capacity",
      "Studio pages with photo carousel, amenities, reviews and availability",
      "Hourly booking with upfront totals and no double-booking",
      "Create, update and delete your own listings with photo uploads",
      "Dashboard with hosting and booking stats, light and dark themes",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Express", "MongoDB", "Better Auth", "zod"],
    github: "https://github.com/hasnat-sumit/studio-space",
    apiGithub: "https://github.com/hasnat-sumit/studio-space-server",
    live: "https://studio-space-sigma.vercel.app",
    image: {
      src: "/images/projects/studio-space.png",
      alt: "StudioSpace homepage with the headline “Find the perfect space for your next big idea” over a photo of a studio loft",
      width: 1817,
      height: 937,
    },
  },
]
