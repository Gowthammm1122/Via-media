import type { Metadata } from "next";
import ProjectCard, { type Project } from "@/components/ProjectCard";
import ClientsSection from "@/components/ClientsSection";

export const metadata: Metadata = {
  title: "Work | VIAMEDIA",
  description: "Our projects designed for impact — VIAMEDIA portfolio",
};

// Projects list
const projects: Project[] = [
  {
    id: "1",
    title: "Fiore",
    slug: "fiore",
    categories: ["Branding", "Communication"],
    image: "/projects/fiore/fiore 1.webp",
  },
  {
    id: "2",
    title: "Sagehill",
    slug: "sagehill",
    categories: ["Residential education", "Positioning"],
    image:
      "/projects/sagehill/sage1.webp",
  },
  {
    id: "3",
    title: "Autograph / Aspirational Homes",
    slug: "aspirational-homes",
    categories: ["Residential development", "Product strategy"],
    image: "/projects/aspiration/a1.webp",
  },
  {
    id: "4",
    title: "Last Forest",
    slug: "lastforest",
    categories: ["Social enterprise", "Annual report"],
    image: "/projects/lastforest/last1.webp",
  },
  {
    id: "5",
    title: "GD Car Museum",
    slug: "gd-car-museum",
    categories: ["Museum", "Exhibition interpretation"],
    image: "/projects/gdcar/gd1.webp",
  },
  {
    id: "6",
    title: "The Abode",
    slug: "abode",
    categories: ["Residential real estate", "Design direction"],
    image: "/projects/abode/abode1.webp",
  },
  {
    id: "7",
    title: "Vanguard Academy",
    slug: "vanguard",
    categories: ["Education", "Positioning"],
    image: "/projects/vanguard/van1.webp",
  },
  {
    id: "8",
    title: "Mango",
    slug: "mango",
    categories: ["Digital product", "Mobile UI"],
    image: "/projects/mango/mango1.webp",
  },
  {
    id: "11",
    title: "Theiox",
    slug: "theiox",
    categories: ["Energy management", "Predictive AI"],
    image: "/projects/theiox/1.webp",
  },
  {
    id: "12",
    title: "Kavin",
    slug: "kavin",
    categories: ["Energy-related communication", "Editorial design"],
    image: "/projects/kavin/1.webp",
  },
  {
    id: "13",
    title: "SNQS",
    slug: "snqs",
    categories: ["Footwear-related corporate communication", "Editorial design"],
    image: "/projects/snqs/1.webp",
  },
  {
    id: "14",
    title: "Suguna",
    slug: "suguna",
    categories: ["Food / poultry", "Responsive website design"],
    image: "/projects/suguna/1.webp",
  },
  {
    id: "15",
    title: "Sankara Eye Foundation",
    slug: "sankara",
    categories: ["Healthcare / philanthropy", "Annual report"],
    image: "/projects/sankara/1.webp",
  },
  {
    id: "16",
    title: "Pallikkoodam Pathways",
    slug: "pallikoodam",
    categories: ["Education", "Programme framework"],
    image: "/projects/palli/1.webp",
  },
  {
    id: "17",
    title: "Luxe",
    slug: "luxe",
    categories: ["Residential property", "Brochure and editorial design"],
    image: "/projects/luxe/1.webp",
  },
];

export default function WorkPage() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="pt-16 sm:pt-24 lg:pt-36 pb-14 sm:pb-20">
        <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-[96px] 2xl:text-[104px] font-normal tracking-tight leading-[1.08] max-w-5xl">
          <div>
            <span className="text-sky-400 font-medium">Our</span>{" "}
            <span className="text-black">projects</span>
          </div>
          <div>
            <span className="text-black">designed for </span>
            <span className="text-sky-400 font-medium">impact.</span>
          </div>
        </h1>
      </section>

      {/* Projects Grid Section */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-12 lg:gap-y-16">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* "Trusted by the visionaries" Clients Section (with 236px desktop gap) */}
      <ClientsSection />
    </div>
  );
}
