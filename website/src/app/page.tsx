import Image from "next/image";
import Link from "next/link";
import ClientsSection from "@/components/ClientsSection";
import LearningsCTA from "@/components/LearningsCTA";

const capabilities = [
  {
    number: "01",
    title: "Strategy & Positioning",
    description:
      "Framing what makes an offering distinct, credible and easy to choose—grounded in research and buyer questions.",
  },
  {
    number: "02",
    title: "Brand Identity & Systems",
    description:
      "Visual languages, guidelines and touchpoint systems built for consistency across print, digital and physical spaces.",
  },
  {
    number: "03",
    title: "Editorial & Publications",
    description:
      "Annual reports, books and brochures that unite human stories, photography and clear information design.",
  },
  {
    number: "04",
    title: "Digital & Spatial Design",
    description:
      "Websites, mobile interfaces and exhibition graphics structured to reduce friction and guide exploration.",
  },
];

const selectedProjects = [
  {
    title: "Fiore",
    slug: "fiore",
    category: "Interiors",
    scope: "Brand identity, communication design",
    image: "/projects/fiore/fiore 1.webp",
  },
  {
    title: "Sankara Eye Foundation",
    slug: "sankara",
    category: "Healthcare / philanthropy",
    scope: "Annual report, fundraising communication",
    image: "/projects/sankara/1.webp",
  },
  {
    title: "Autograph / Aspirational Homes",
    slug: "aspirational-homes",
    category: "Residential development",
    scope: "User research, product strategy",
    image: "/projects/aspiration/a1.webp",
  },
  {
    title: "Suguna",
    slug: "suguna",
    category: "Food / poultry",
    scope: "Responsive website design",
    image: "/projects/suguna/1.webp",
  },
];

const sectorLinks = [
  {
    sector: "Technology & AI",
    clients: "Theiox, Mango",
    href: "/work/theiox",
  },
  {
    sector: "Residential & Interiors",
    clients: "Luxe, The Abode, Autograph, Fiore",
    href: "/work/luxe",
  },
  {
    sector: "Education & Pathways",
    clients: "Sagehill, Pallikkoodam, Vanguard Academy",
    href: "/work/sagehill",
  },
  {
    sector: "Healthcare & Impact",
    clients: "Sankara Eye Foundation, Last Forest",
    href: "/work/sankara",
  },
  {
    sector: "Enterprise & Industry",
    clients: "Suguna, SNQS, Kavin",
    href: "/work/suguna",
  },
  {
    sector: "Culture & Exhibition",
    clients: "GD Car Museum",
    href: "/work/gd-car-museum",
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Studio Hero Section */}
      <section className="w-full max-w-[1720px] mx-auto pt-[40px] sm:pt-[64px] lg:pt-[96px] pb-[48px] lg:pb-[72px]">
        <div className="flex flex-col gap-[48px] sm:gap-[64px] lg:gap-[88px] items-start w-full">
          {/* Headline + Positioning Copy */}
          <div className="w-full max-w-[1260px] flex flex-col gap-[24px] sm:gap-[32px] items-start">
            <p className="text-zinc-800 opacity-60 text-[14px] sm:text-[16px] leading-[24px] font-normal tracking-wide uppercase">
              DESIGN × STRATEGY STUDIO
            </p>

            <h1 className="text-zinc-900 text-[clamp(2.35rem,1.25rem+3.8vw,5.25rem)] font-normal leading-[1.08] tracking-tight">
              <span>Strategic clarity, expressed through </span>
              <span className="text-[#2ABCFF]">considered design.</span>
            </h1>

            <p className="w-full max-w-[1040px] text-zinc-900 text-[clamp(1.125rem,0.95rem+0.9vw,1.875rem)] font-normal leading-[1.38]">
              Over 15 years, we’ve partnered with founders, institutions and Fortune 500 teams to turn complex propositions into brands, publications and digital products people understand and trust.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2.5 h-[54px] px-7 bg-black hover:bg-zinc-800 text-white text-[16px] sm:text-[18px] font-normal rounded-full transition-all active:scale-[0.98]"
              >
                <span>Explore our work</span>
                <svg
                  className="w-3.5 h-3.5 stroke-[2.2]"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1.5 12.5L12.5 1.5M12.5 1.5H3.5M12.5 1.5V10.5"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <a
                href="mailto:admin@viamedia.in"
                className="inline-flex items-center justify-center h-[54px] px-7 bg-white border border-zinc-300 hover:border-zinc-900 text-zinc-900 text-[16px] sm:text-[18px] font-normal rounded-full transition-colors"
              >
                Start a conversation
              </a>
            </div>
          </div>

          {/* Studio Snapshot Strip (Matches WorkHero Metadata Bar) */}
          <div className="w-full bg-[#F5F4F0] border border-[#E5E5E5] overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[325fr_523fr_518fr_354fr] divide-y sm:divide-y-0 lg:divide-x-[3px] divide-white items-stretch">
              <div className="min-h-[116px] py-[22px] px-[26px] flex flex-col justify-center gap-[4px]">
                <span className="text-zinc-500 text-[15px] leading-[28px] font-normal">
                  Practice
                </span>
                <span className="text-zinc-900 text-[19px] leading-[26px] font-medium">
                  Design × Strategy
                </span>
              </div>

              <div className="min-h-[116px] py-[22px] px-[26px] flex flex-col justify-center gap-[4px]">
                <span className="text-zinc-500 text-[15px] leading-[28px] font-normal">
                  Experience
                </span>
                <span className="text-zinc-900 text-[19px] leading-[26px] font-medium">
                  15+ years · Start-ups to Fortune 500
                </span>
              </div>

              <div className="min-h-[116px] py-[22px] px-[26px] flex flex-col justify-center gap-[4px]">
                <span className="text-zinc-500 text-[15px] leading-[28px] font-normal">
                  Capabilities
                </span>
                <span className="text-zinc-900 text-[19px] leading-[26px] font-medium">
                  Identity, Editorial, Digital, Spatial
                </span>
              </div>

              <div className="min-h-[116px] py-[22px] px-[26px] flex flex-col justify-center gap-[4px]">
                <span className="text-zinc-500 text-[15px] leading-[28px] font-normal">
                  Studio
                </span>
                <span className="text-zinc-900 text-[19px] leading-[26px] font-medium">
                  Coimbatore · Global
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual Triptych */}
        <div className="mt-[48px] lg:mt-[72px] grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-[20px]">
          <Link
            href="/work/theiox"
            className="group relative block w-full aspect-[16/10] lg:aspect-auto lg:min-h-[620px] overflow-hidden bg-zinc-100"
          >
            <Image
              src="/projects/theiox/1.webp"
              alt="Theiox brand and digital system"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex items-end justify-between gap-4">
              <div>
                <p className="text-white/80 text-xs uppercase tracking-wider">
                  Energy Management / Predictive AI
                </p>
                <p className="text-white text-xl sm:text-2xl font-normal mt-1">
                  Theiox — Simplifying intelligence
                </p>
              </div>
              <span className="text-white text-sm sm:text-base shrink-0">
                View case study ↗
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-[20px]">
            <Link
              href="/work/luxe"
              className="group relative block w-full aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-zinc-100"
            >
              <Image
                src="/projects/luxe/1.webp"
                alt="Luxe residential brochure and editorial design"
                fill
                sizes="(max-width: 1024px) 50vw, 40vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                <p className="text-white/80 text-xs uppercase tracking-wider">
                  Residential Property
                </p>
                <p className="text-white text-lg sm:text-xl font-normal mt-0.5">
                  Luxe — Experience beyond appearance
                </p>
              </div>
            </Link>

            <Link
              href="/work/sagehill"
              className="group relative block w-full aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-zinc-100"
            >
              <Image
                src="/projects/sagehill/sage1.webp"
                alt="Sagehill residential education positioning"
                fill
                sizes="(max-width: 1024px) 50vw, 40vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                <p className="text-white/80 text-xs uppercase tracking-wider">
                  Residential Education
                </p>
                <p className="text-white text-lg sm:text-xl font-normal mt-0.5">
                  Sagehill — Learning and living
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Practice & Capabilities Section */}
      <section className="w-full max-w-[1720px] mx-auto pt-[48px] lg:pt-[72px] pb-[64px] sm:pb-[88px] lg:pb-[120px]">
        <div className="w-full max-w-[1285px] flex flex-col items-start">
          <h2 className="text-neutral-900 text-[26px] sm:text-[34px] md:text-[38px] lg:text-[48px] font-normal leading-[1.15]">
            We connect strategic questions with design interventions.
          </h2>
          <p className="w-full max-w-[850px] text-zinc-900 text-[15px] sm:text-[17px] md:text-[18px] lg:text-[20px] font-normal leading-[1.6] mt-[16px] sm:mt-[20px]">
            Across brands, products, publications and places, we make businesses more relevant to the people they serve.
          </p>
        </div>

        <div className="capability-grid w-full mt-[36px] sm:mt-[48px] lg:mt-[60px]">
          {capabilities.map((item) => (
            <article
              key={item.number}
              className="capability-card w-full p-[24px] sm:p-[28px] lg:px-[32px] lg:py-[36px] bg-white border border-zinc-300"
            >
              <span className="text-zinc-500 text-[14px] sm:text-[16px] leading-[24px] font-normal tracking-wide uppercase">
                {item.number}
              </span>
              <h3 className="text-zinc-900 text-[22px] sm:text-[24px] lg:text-[28px] font-normal leading-[1.25]">
                {item.title}
              </h3>
              <p className="text-neutral-600 text-[15px] sm:text-[17px] lg:text-[18px] font-normal leading-[1.6]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Selected Work Section */}
      <section className="w-full max-w-[1720px] mx-auto pb-[64px] sm:pb-[96px] lg:pb-[120px]">
        <div className="w-full flex flex-wrap items-baseline justify-between gap-4 pb-[28px] sm:pb-[40px]">
          <div>
            <h2 className="text-[#1A1A1A] text-[32px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.15]">
              Selected work
            </h2>
            <p className="text-zinc-600 text-[16px] sm:text-[18px] lg:text-[20px] font-normal mt-2">
              Case studies across technology, interiors, philanthropy, real estate and enterprise.
            </p>
          </div>
          <Link
            href="/work"
            className="group inline-flex items-center gap-[8px] text-black hover:text-[#2ABCFF] text-[18px] sm:text-[22px] lg:text-[24px] font-normal transition-colors"
          >
            <span>View all work</span>
            <svg
              className="w-[14px] h-[14px] stroke-[2.2] group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-transform"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M1.5 12.5L12.5 1.5M12.5 1.5H3.5M12.5 1.5V10.5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        {/* Container-Responsive Lead Case Study */}
        <div className="featured-case-wrapper w-full mb-12 lg:mb-16">
          <Link
            href="/work/pallikoodam"
            className="group block bg-[#F5F4F0] border border-[#E5E5E5] hover:border-zinc-400 transition-colors"
          >
            <article className="featured-case-inner items-stretch">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-100">
                <Image
                  src="/projects/palli/1.webp"
                  alt="Pallikkoodam Pathways programme framework"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <span className="text-zinc-500 text-sm uppercase tracking-wider block">
                    Featured · Education
                  </span>
                  <h3 className="text-zinc-900 text-[26px] sm:text-[32px] lg:text-[38px] font-normal leading-[1.15]">
                    Pallikkoodam Pathways
                  </h3>
                  <p className="text-neutral-600 text-[16px] sm:text-[18px] lg:text-[20px] font-normal leading-[1.6]">
                    Connecting what students learn to who they might become—bringing psychometric insight, career exploration and entrepreneurship into one framework.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-zinc-300/70">
                  <span className="text-zinc-600 text-sm sm:text-base">
                    Strategy · Programme framework · Design
                  </span>
                  <span className="text-zinc-900 group-hover:text-[#035A8C] text-base sm:text-lg font-medium shrink-0">
                    Read story ↗
                  </span>
                </div>
              </div>
            </article>
          </Link>
        </div>

        {/* 2x2 Selected Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-10 gap-y-12 lg:gap-y-16">
          {selectedProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className="group block w-full"
            >
              <article>
                <div className="relative w-full aspect-[850/567] overflow-hidden bg-zinc-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 space-y-1">
                  <h3 className="text-xl sm:text-2xl font-medium text-black group-hover:text-zinc-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-base sm:text-lg text-neutral-500 font-normal flex items-center flex-wrap gap-2">
                    <span>{project.category}</span>
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    <span>{project.scope}</span>
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* Sectors Index */}
      <section className="w-full max-w-[1720px] mx-auto pb-[40px] sm:pb-[64px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-[28px] sm:pb-[36px]">
          <h2 className="text-neutral-900 text-[26px] sm:text-[34px] lg:text-[42px] font-normal leading-[1.15]">
            Breadth across sectors.
          </h2>
          <p className="text-neutral-600 text-[15px] sm:text-[17px] max-w-md">
            Every engagement begins with understanding the audience’s question—then shaping the right medium to answer it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200">
          {sectorLinks.map((item) => (
            <Link
              key={item.sector}
              href={item.href}
              className="group p-6 sm:p-8 border-r border-b border-zinc-200 bg-white hover:bg-[#F5F4F0] transition-colors flex flex-col justify-between gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-zinc-900 text-[20px] sm:text-[24px] font-normal leading-snug">
                  {item.sector}
                </h3>
                <span className="text-zinc-400 group-hover:text-[#2ABCFF] text-lg transition-colors">
                  ↗
                </span>
              </div>
              <p className="text-zinc-600 text-[15px] sm:text-[16px]">
                {item.clients}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Trusted Clients Section */}
      <ClientsSection />

      {/* Closing Brand Approach & CTA */}
      <LearningsCTA
        badge="OUR PERSPECTIVE"
        mainText="Design earns its value when strategy makes the "
        highlightText="choice feel obvious."
        bannerSubheading="Have a brand, product or story to clarify?"
        bannerHeading="Let’s build what makes it clear."
        ctaText="Start a conversation"
        ctaHref="mailto:admin@viamedia.in"
        topSpacingClassName="pt-0"
      />
    </div>
  );
}
