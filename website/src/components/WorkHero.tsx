import Image from "next/image";
import React from "react";

export interface WorkHeroMeta {
  client: string;
  category: string;
  engagement: string;
  execution?: string;
}

export interface WorkHeroProblemCard {
  tag: string;
  title: string;
  description: string;
}

export interface WorkHeroProblemSection {
  heading: string;
  subheading?: string;
  cards: WorkHeroProblemCard[];
}

export interface WorkHeroProps {
  tagline?: string;
  titlePrefix: string;
  titleHighlight?: string;
  description: string;
  meta: WorkHeroMeta;
  heroImage: string;
  heroImageAlt?: string;
  problemSection?: WorkHeroProblemSection;
}

export default function WorkHero({
  tagline,
  titlePrefix,
  titleHighlight,
  description,
  meta,
  heroImage,
  heroImageAlt = "Project Hero Showcase",
  problemSection,
}: WorkHeroProps) {
  const normalizedHeroImage =
    heroImage.startsWith("/") || heroImage.startsWith("http")
      ? heroImage
      : `/${heroImage}`;

  return (
    <section className="w-full max-w-[1720px] mx-auto pt-[48px] sm:pt-[64px] lg:pt-[96px] pb-[56px] sm:pb-[80px] lg:pb-[96px] flex flex-col justify-start items-start gap-[56px] sm:gap-[80px] lg:gap-28 font-sans">
      {/* Top Hero Block: Header + Metadata Bar + Hero Image */}
      <div className="w-full flex flex-col justify-start items-start gap-8 sm:gap-12 lg:gap-14">
        {/* Header + Metadata Bar */}
        <div className="w-full flex flex-col justify-start items-start gap-10 sm:gap-14 lg:gap-20">
          {/* Title & Description Block: max-w-[1140px], gap-6 (24px) */}
          <div className="w-full max-w-[1140px] flex flex-col justify-start items-start gap-5 sm:gap-6">
            {/* Eyebrow + Main Title: max-w-[1011px], gap-[5px] */}
            <div className="w-full max-w-[1011px] flex flex-col justify-start items-start gap-[5px]">
              {tagline && (
                <p className="w-full opacity-60 text-[#2A2A2A] text-[14px] sm:text-base font-sans font-normal leading-7">
                  {tagline}
                </p>
              )}

              {/* Exact Figma: SuisseIntl-Book 80px / leading-90px */}
              <h1 className="w-full text-[#1A1A1A] text-[36px] sm:text-[52px] lg:text-[80px] font-book leading-[44px] sm:leading-[64px] lg:leading-[90px] tracking-normal">
                <span>{titlePrefix}</span>
                {titleHighlight ? (
                  <>
                    {" "}
                    <span className="text-[#0022FF]">{titleHighlight}</span>
                  </>
                ) : null}
              </h1>
            </div>

            {/* Exact Figma: Suisse Intl Regular 28px / leading-36px */}
            <p className="w-full text-[#606060] text-[18px] sm:text-[22px] lg:text-[28px] font-sans font-normal leading-[28px] sm:leading-[32px] lg:leading-[36px]">
              {description}
            </p>
          </div>

          {/* 3-Column Metadata Info Bar: bg-[#F5F4F0] border-[#F5F5F5], 3px white dividers */}
          <div className="w-full bg-[#F5F4F0] border border-[#F5F5F5] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-[325fr_580fr_815fr] divide-y md:divide-y-0 md:divide-x-[3px] divide-[#FFFFFF] items-stretch">
              {/* Column 1: Client (325px) */}
              <div className="min-h-[112px] md:h-32 py-[23px] px-[26px] flex flex-col justify-start items-start gap-1">
                <span className="text-[#888884] text-base font-sans font-normal leading-8">
                  Client
                </span>
                <span className="text-[#0022FF] text-lg sm:text-xl font-sans font-medium leading-7">
                  {meta.client}
                </span>
              </div>

              {/* Column 2: Category (580px) */}
              <div className="min-h-[112px] md:h-32 py-[23px] px-[26px] md:pl-[41px] flex flex-col justify-start items-start gap-1">
                <span className="text-[#888884] text-base font-sans font-normal leading-8">
                  Category
                </span>
                <span className="text-[#0022FF] text-base sm:text-lg font-sans font-medium leading-7">
                  {meta.category}
                </span>
              </div>

              {/* Column 3: Engagement (815px) */}
              <div className="min-h-[112px] md:h-32 py-[23px] px-[26px] md:pl-[53px] flex flex-col justify-start items-start gap-1">
                <span className="text-[#888884] text-base font-sans font-normal leading-8">
                  Engagement
                </span>
                <span className="text-[#0022FF] text-base sm:text-lg font-sans font-medium leading-7">
                  {meta.engagement}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Showcase Image: 1720x918 */}
        <div className="w-full h-[340px] sm:h-[540px] lg:h-[918px] relative overflow-hidden bg-[#F5F5F5]">
          <Image
            src={normalizedHeroImage}
            alt={heroImageAlt}
            fill
            priority
            sizes="(max-width: 1720px) 100vw, 1720px"
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Merged Problem & 3-Pillar Cards Section: max-w-[1516px] */}
      {problemSection && (
        <div className="w-full max-w-[1516px] flex flex-col justify-start items-start gap-8 sm:gap-12 lg:gap-14">
          <div className="w-full flex flex-col justify-start items-start gap-4">
            {/* Exact Figma: Suisse Intl Book 50px */}
            <h2 className="w-full text-[#171717] text-[26px] sm:text-[36px] lg:text-[50px] font-book leading-[32px] sm:leading-[42px] lg:leading-[56px]">
              {problemSection.heading}
            </h2>
            {problemSection.subheading && (
              <p className="w-full max-w-[850px] text-[#606060] text-[16px] sm:text-[18px] lg:text-[20px] font-sans font-normal leading-[26px] sm:leading-[30px] lg:leading-8">
                {problemSection.subheading}
              </p>
            )}
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {problemSection.cards.map((card, idx) => (
              <div
                key={idx}
                className="w-full min-h-[240px] sm:min-h-[288px] lg:h-72 p-6 sm:pl-8 sm:pr-12 sm:pt-10 sm:pb-16 bg-[#FFFFFF] border border-[#DBDBDB] flex flex-col justify-start items-start gap-2.5 overflow-hidden"
              >
                <div className="w-full flex flex-col justify-start items-start gap-2.5">
                  <div className="w-full flex flex-col justify-start items-start gap-4 sm:gap-5">
                    {/* Exact Figma: Suisse Intl Regular 16px */}
                    <span className="text-[#888884] text-[16px] font-sans font-normal leading-8 tracking-wide uppercase">
                      {card.tag}
                    </span>
                    {/* Exact Figma: Suisse Intl Book 32px */}
                    <h3 className="text-[#0022FF] text-[22px] sm:text-[26px] lg:text-[32px] font-book leading-[30px] sm:leading-[38px] lg:leading-[42px]">
                      {card.title}
                    </h3>
                  </div>
                  {/* Exact Figma: Suisse Intl Regular 20px */}
                  <p className="text-[#555552] text-[16px] sm:text-[18px] lg:text-[20px] font-sans font-normal leading-[26px] sm:leading-[30px] lg:leading-8">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
