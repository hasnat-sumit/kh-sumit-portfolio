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
  github?: string
  /** Separate backend repository, when the API lives in its own repo. */
  apiGithub?: string
  live?: string
  image?: ProjectImage
  flagship?: boolean
}

// Keep repository-backed project details grounded in each README and package.json.
export const projects: Project[] = [
  {
    slug: "fixmate",
    name: "FixMate",
    tagline: "A simpler way to book trusted repair services",
    description:
      "A repair booking platform for smartphones, computers and home appliances. Customers can compare service details and starting prices, then pay after the repair is complete.",
    features: [
      "Browse repair services for devices and home appliances",
      "Compare service details and starting prices",
      "Pay after the service is complete",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Express", "MongoDB", "Better Auth", "Tiptap", "Cloudinary"],
    github: "https://github.com/hasnat-sumit/fix-mate",
    live: "https://fix-mate-peach.vercel.app/",
    image: {
      src: "/images/projects/fixmate-preview.png",
      alt: "FixMate repair booking homepage with a technician repairing an electronic device",
      width: 1672,
      height: 941,
    },
  },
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
]
