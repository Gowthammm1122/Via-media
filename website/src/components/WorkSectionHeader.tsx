interface WorkSectionHeaderProps {
  title?: string;
  description?: string;
  className?: string;
}

/**
 * Shared showcase section heading and description block for case-study detail pages.
 * Enforces Suisse Intl Book (40px), 10px title-to-description gap, Suisse Intl Regular (22px),
 * and 45px bottom spacing before media grids.
 */
export default function WorkSectionHeader({
  title,
  description,
  className = "",
}: WorkSectionHeaderProps) {
  if (!title && !description) return null;

  return (
    <div
      className={`w-full max-w-[1140px] flex flex-col justify-start items-start gap-[10px] mb-[28px] sm:mb-[36px] lg:mb-[45px] ${className}`.trim()}
    >
      {title && (
        <h2 className="w-full font-book font-normal text-[#1A1A1A] text-[26px] sm:text-[34px] lg:text-[40px] leading-[1.2] lg:leading-[48px]">
          {title}
        </h2>
      )}
      {description && (
        <p className="w-full font-sans font-normal text-[#606060] text-[16px] sm:text-[19px] lg:text-[22px] leading-[1.45] lg:leading-[32px]">
          {description}
        </p>
      )}
    </div>
  );
}
