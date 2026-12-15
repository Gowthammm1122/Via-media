import React from "react";

export interface ProblemCardItem {
  tag: string;
  title: string;
  description: string;
}

export interface ProblemSectionProps {
  heading: string;
  subheading?: string;
  cards: ProblemCardItem[];
}

export default function ProblemSection({
  heading,
  subheading,
  cards,
}: ProblemSectionProps) {
  return (
    <section className="w-full max-w-[1720px] mx-auto pt-[40px] lg:pt-[48px] pb-[56px] sm:pb-[80px] lg:pb-[96px]">
      {/* Section Heading & Optional Subheading */}
      <div className="w-full max-w-[1285px] flex flex-col items-start">
        <h2 className="text-neutral-900 text-[26px] sm:text-[34px] md:text-[38px] lg:text-[48px] font-normal leading-[32px] sm:leading-[40px] md:leading-[44px] lg:leading-[48px]">
          {heading}
        </h2>
        {subheading && (
          <p className="w-full max-w-[850px] text-zinc-900 text-[15px] sm:text-[17px] md:text-[18px] lg:text-[20px] font-normal leading-[24px] sm:leading-[28px] md:leading-[30px] lg:leading-[32px] mt-[16px] sm:mt-[20px]">
            {subheading}
          </p>
        )}
      </div>

      {/* 3 Pillars Grid: 1 col on mobile, 2 cols on tablet, 3 cols on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] w-full mt-[36px] sm:mt-[48px] lg:mt-[60px]">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="w-full min-h-[240px] sm:min-h-[288px] p-[24px] sm:px-[28px] sm:py-[32px] lg:px-[34px] lg:pt-[39px] lg:pb-[36px] bg-white border border-zinc-300 flex flex-col justify-start"
          >
            {/* Tag */}
            <span className="text-zinc-500 text-[14px] sm:text-[16px] leading-[24px] sm:leading-[32px] font-normal tracking-wide uppercase">
              {card.tag}
            </span>

            {/* Card Title */}
            <h3 className="text-zinc-900 text-[20px] sm:text-[24px] md:text-[26px] lg:text-[30px] font-normal leading-[28px] sm:leading-[34px] md:leading-[38px] lg:leading-[48px] mt-[8px] sm:mt-[12px]">
              {card.title}
            </h3>

            {/* Card Description */}
            <p className="text-neutral-600 text-[15px] sm:text-[17px] md:text-[18px] lg:text-[20px] font-normal leading-[24px] sm:leading-[28px] md:leading-[30px] lg:leading-[32px] mt-[8px] sm:mt-[10px]">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
