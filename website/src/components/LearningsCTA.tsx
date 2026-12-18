import React from "react";
import Link from "next/link";

export interface LearningsCTAProps {
  badge?: string;
  mainText?: string;
  highlightText?: string;
  bannerSubheading?: string;
  bannerHeading?: string;
  ctaText?: string;
  ctaHref?: string;
  topSpacingClassName?: string;
}

export default function LearningsCTA({
  badge = "KEY TAKEAWAY",
  mainText = "In complex B2B categories, the job of brand is not to make the technology look intelligent. It is to make the decision feel simpler.",
  highlightText,
  bannerSubheading = "Frame the decision.",
  bannerHeading = "Then build what proves it.",
  ctaText = "Start a conversation",
  ctaHref = "/contact",
  topSpacingClassName = "pt-[64px] sm:pt-[96px] lg:pt-[120px]",
}: LearningsCTAProps) {
  return (
    <section
      className={`w-full max-w-[1720px] mx-auto ${topSpacingClassName} pb-[80px] sm:pb-[140px] flex flex-col items-start font-sans`.trim()}
    >
      {/* Top Blue Card: Key Takeaway */}
      <div className="w-full bg-[#0022FF] sm:min-h-[642px] px-[24px] sm:px-[48px] lg:px-[80px] py-[64px] sm:py-[96px] lg:py-[128px] flex flex-col justify-start items-start">
        <div className="w-full max-w-[1157px] flex flex-col justify-start items-start gap-[24px] sm:gap-[32px]">
          {/* Badge: Suisse Intl Regular 18px */}
          <span className="text-[#FFFFFF] text-[14px] sm:text-[16px] lg:text-[18px] font-normal uppercase leading-[24px] sm:leading-[28px] lg:leading-[32px] tracking-wide">
            {badge}
          </span>

          {/* Main Statement: SuisseIntl-Book 70px / leading-[80px] */}
          <h2 className="text-[#FFFFFF] text-[32px] sm:text-[48px] lg:text-[70px] font-book leading-[42px] sm:leading-[60px] lg:leading-[80px]">
            <span>{mainText}</span>
            {highlightText ? (
              <>
                {" "}
                <span className="text-[#FFFFFF]">{highlightText}</span>
              </>
            ) : null}
          </h2>
        </div>
      </div>

      {/* Bottom Neutral Card: Frame the decision + CTA */}
      <div className="w-full bg-[#F5F5F5] sm:min-h-[288px] px-[24px] sm:px-[48px] lg:px-[80px] py-[48px] sm:py-[64px] lg:py-[80px] flex flex-col justify-center items-start">
        <div className="w-full max-w-[1405px] flex flex-col md:flex-row justify-between items-start md:items-center gap-[32px] sm:gap-[40px]">
          {/* Left Text: SuisseIntl-Book 47px / leading-[59.95px] */}
          <div className="flex flex-col max-w-[575px]">
            <span className="text-[#0022FF] text-[28px] sm:text-[38px] lg:text-[47px] font-book leading-[36px] sm:leading-[48px] lg:leading-[59.95px]">
              {bannerSubheading}
            </span>
            <span className="text-[#0022FF] text-[28px] sm:text-[38px] lg:text-[47px] font-book leading-[36px] sm:leading-[48px] lg:leading-[59.95px]">
              {bannerHeading}
            </span>
          </div>

          {/* Right Action Button: bg-[#0022FF], SuisseIntl-Book 20px */}
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center gap-2 h-[64px] px-[36px] bg-[#0022FF] hover:bg-[#001bd1] text-[#FFFFFF] text-[18px] sm:text-[20px] font-book rounded-[100px] transition-all hover:scale-[1.02] active:scale-[0.98] flex-shrink-0"
          >
            <span>{ctaText}</span>
            <svg
              className="w-[10px] h-[10px]"
              viewBox="0 0 10 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 1.5L7 5L3 8.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
