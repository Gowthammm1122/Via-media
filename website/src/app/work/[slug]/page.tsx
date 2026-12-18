import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import WorkHero from "@/components/WorkHero";
import WorkSectionHeader from "@/components/WorkSectionHeader";
import LearningsCTA from "@/components/LearningsCTA";
import MoreWorks from "@/components/MoreWorks";
import { projectsData } from "@/data/workProjects";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData[slug];

  if (!project) {
    return {
      title: "Work | VIAMEDIA",
    };
  }

  return {
    title: `${project.title} | VIAMEDIA`,
    description: project.description,
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = projectsData[slug];

  if (!project) {
    notFound();
  }

  const hasShowcaseSection = Boolean(
    project.gallerySection ||
      project.showcaseBlocks ||
      project.aspirationSection ||
      project.carMuseumSection ||
      project.abodeSection ||
      project.vanguardSection ||
      project.mangoSection ||
      project.theioxSection ||
      project.kavinSection ||
      project.snqsSection ||
      project.sugunaSection ||
      project.sankaraSection ||
      project.pallikoodamSection ||
      project.luxeSection
  );

  return (
    <div className="w-full">
      {/* Unified Common Hero & Problem Section */}
      <WorkHero
        tagline={project.tagline}
        titlePrefix={project.titlePrefix}
        titleHighlight={project.titleHighlight}
        description={project.description}
        meta={project.meta}
        heroImage={project.heroImage}
        heroImageAlt={project.title}
        problemSection={project.problemSection}
      />

      {/* Case Study Image Gallery Showcase Section */}
      {project.gallerySection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start">
          {/* Section Heading & Optional Subheading */}
          <WorkSectionHeader
            title={project.gallerySection.heading}
            description={project.gallerySection.subheading}
          />

          {/* Images Grid Stack */}
          <div className="w-full flex flex-col justify-start items-start gap-[24px]">
            {/* Top Full-width Hero Banner: 1720x850 */}
            <div className="w-full overflow-hidden bg-neutral-100">
              <img
                src={project.gallerySection.images.topLarge}
                alt={`${project.title} showcase top banner`}
                className="w-full h-[360px] sm:h-[560px] lg:h-[850px] object-cover object-center"
              />
            </div>

            {/* Middle Row: 2 side-by-side cards 850x694 with 20px gap */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              <div className="w-full overflow-hidden bg-neutral-100 rounded-[2px]">
                <img
                  src={project.gallerySection.images.middleLeft}
                  alt={`${project.title} detail left`}
                  className="w-full h-[320px] sm:h-[480px] lg:h-[694px] object-cover object-center"
                />
              </div>
              <div className="w-full overflow-hidden bg-neutral-100 rounded-[2px]">
                <img
                  src={project.gallerySection.images.middleRight}
                  alt={`${project.title} detail right`}
                  className="w-full h-[320px] sm:h-[480px] lg:h-[694px] object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Bottom Showcase Section */}
          {(project.gallerySection.bottomHeading || project.gallerySection.bottomSubheading) ? (
            <div className="w-full mt-[56px] sm:mt-[80px] flex flex-col justify-start items-start">
              <WorkSectionHeader
                title={project.gallerySection.bottomHeading}
                description={project.gallerySection.bottomSubheading}
              />
              {/* Bottom Full-width Hero Banner: 1720x850 */}
              <div className="w-full overflow-hidden bg-neutral-100 rounded-[2px]">
                <img
                  src={project.gallerySection.images.bottomLarge}
                  alt={`${project.title} showcase bottom banner`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[850px] object-cover object-center"
                />
              </div>
            </div>
          ) : (
            /* Bottom Full-width Hero Banner: 1720x850 */
            <div className="w-full mt-[24px] overflow-hidden bg-neutral-100 rounded-[2px]">
              <img
                src={project.gallerySection.images.bottomLarge}
                alt={`${project.title} showcase bottom banner`}
                className="w-full h-[360px] sm:h-[560px] lg:h-[850px] object-cover object-center"
              />
            </div>
          )}
        </section>
      )}

      {/* Multi-Section Rich Showcase Blocks (e.g. Sagehill Layout with 117px top gap and gap-28) */}
      {project.showcaseBlocks && (
        <section className="w-full max-w-[1720px] mx-auto pt-[117px] flex flex-col items-start gap-[72px] sm:gap-[112px]">
          {/* Showcase Section 1 */}
          {project.showcaseBlocks.section1 && (
            <div className="w-full flex flex-col justify-start items-start">
              {/* Heading + Description: max-w-[1140px] */}
              <WorkSectionHeader
                title={project.showcaseBlocks.section1.title}
                description={project.showcaseBlocks.section1.description}
              />

              {/* Images Grid Stack */}
              <div className="w-full flex flex-col justify-start items-start gap-[16px] sm:gap-[20px]">
                {/* 1. Full-width Banner 1 */}
                <div className="w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.showcaseBlocks.section1.images.banner1}
                    alt={`${project.title} showcase banner 1`}
                    className="w-full h-auto object-cover object-center"
                  />
                </div>

                {/* 2. Full-width Banner 2 */}
                <div className="w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.showcaseBlocks.section1.images.banner2}
                    alt={`${project.title} showcase banner 2`}
                    className="w-full h-auto object-cover object-center"
                  />
                </div>

                {/* 3. Row of 2 Images (850x574 each) */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section1.images.row1Left}
                      alt={`${project.title} showcase item 1`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section1.images.row1Right}
                      alt={`${project.title} showcase item 2`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              {(project.showcaseBlocks.section1.middleTitle ||
                project.showcaseBlocks.section1.middleDescription) && (
                <WorkSectionHeader
                  title={project.showcaseBlocks.section1.middleTitle}
                  description={project.showcaseBlocks.section1.middleDescription}
                  className="mt-[56px] sm:mt-[76px] lg:mt-[96px]"
                />
              )}

              <div
                className={`w-full flex flex-col justify-start items-start gap-[16px] sm:gap-[20px] ${
                  project.showcaseBlocks.section1.middleTitle ||
                  project.showcaseBlocks.section1.middleDescription
                    ? ""
                    : "mt-[16px] sm:mt-[20px]"
                }`.trim()}
              >
                {/* 4. Full-width Banner 3 */}
                <div className="w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.showcaseBlocks.section1.images.banner3}
                    alt={`${project.title} showcase banner 3`}
                    className="w-full h-auto object-cover object-center"
                  />
                </div>

                {/* 5. Full-width Banner 4 */}
                <div className="w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.showcaseBlocks.section1.images.banner4}
                    alt={`${project.title} showcase banner 4`}
                    className="w-full h-auto object-cover object-center"
                  />
                </div>

                {/* 6. Row of 2 Images (850x574 each) */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section1.images.row2Left}
                      alt={`${project.title} showcase item 3`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section1.images.row2Right}
                      alt={`${project.title} showcase item 4`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Showcase Section 2 */}
          {project.showcaseBlocks.section2 && (
            <div className="w-full flex flex-col justify-start items-start">
              {/* Heading + Description: max-w-[1140px] */}
              <WorkSectionHeader
                title={project.showcaseBlocks.section2.title}
                description={project.showcaseBlocks.section2.description}
              />

              {/* Images Grid Stack */}
              <div className="w-full flex flex-col justify-start items-start gap-[16px] sm:gap-[20px]">
                {/* 1. Asymmetrical Row (661px + 1038px, height 574px) */}
                <div className="w-full flex flex-col lg:flex-row items-stretch gap-[20px]">
                  <div className="w-full lg:w-[661px] aspect-[661/574] overflow-hidden bg-neutral-100 flex-shrink-0">
                    <img
                      src={project.showcaseBlocks.section2.images.splitLeft}
                      alt={`${project.title} detail item 1`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full lg:flex-1 aspect-[1038/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section2.images.splitRight}
                      alt={`${project.title} detail item 2`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* 2. Row of 2 Images (850x574 each) */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section2.images.row1Left}
                      alt={`${project.title} detail item 3`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section2.images.row1Right}
                      alt={`${project.title} detail item 4`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* 3. Row of 2 Images (850x574 each) */}
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section2.images.row2Left}
                      alt={`${project.title} detail item 5`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      src={project.showcaseBlocks.section2.images.row2Right}
                      alt={`${project.title} detail item 6`}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                {/* 4. Bottom Large Banner (1720x1162) */}
                <div className="w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.showcaseBlocks.section2.images.bottomBanner}
                    alt={`${project.title} detail large banner`}
                    className="w-full h-auto object-cover object-center"
                  />
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Aspirational Homes Custom Showcase Section (pt-[117px] on desktop with responsive mobile/tablet scaling) */}
      {project.aspirationSection && (
        <section className="w-full max-w-[1720px] mx-auto pt-[40px] sm:pt-[70px] lg:pt-[117px] flex flex-col justify-start items-start">
          {/* Header Title + Description: max-w-[1140px] */}
          <WorkSectionHeader
            title={project.aspirationSection.title}
            description={project.aspirationSection.description}
          />

          {/* Images Stack */}
          <div className="w-full self-stretch flex flex-col justify-start items-start gap-4">
            <div className="self-stretch flex flex-col justify-start items-start">
              <div className="self-stretch flex flex-col justify-start items-start">
                {/* 2 Full-width Banners */}
                <div className="self-stretch flex flex-col justify-start items-start gap-3.5">
                  <div className="w-full overflow-hidden bg-neutral-100">
                    <img
                      src={project.aspirationSection.images.banner1}
                      alt={`${project.title} showcase banner 1`}
                      className="w-full h-auto object-cover object-center"
                    />
                  </div>
                  <div className="w-full overflow-hidden bg-neutral-100">
                    <img
                      src={project.aspirationSection.images.banner2}
                      alt={`${project.title} showcase banner 2`}
                      className="w-full h-auto object-cover object-center"
                    />
                  </div>
                </div>

                {/* Optional Section 2 Heading & Description */}
                {(project.aspirationSection.section2Title ||
                  project.aspirationSection.section2Description) && (
                  <WorkSectionHeader
                    title={project.aspirationSection.section2Title}
                    description={project.aspirationSection.section2Description}
                    className="mt-[44px] sm:mt-[60px]"
                  />
                )}

                {/* 2 Rows of 2 side-by-side Images (850x574) */}
                <div
                  className={`self-stretch flex flex-col justify-start items-start gap-5 ${
                    project.aspirationSection.section2Title ||
                    project.aspirationSection.section2Description
                      ? ""
                      : "mt-5"
                  }`.trim()}
                >
                  <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                      <img
                        src={project.aspirationSection.images.row1Left}
                        alt={`${project.title} showcase item 1`}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                      <img
                        src={project.aspirationSection.images.row1Right}
                        alt={`${project.title} showcase item 2`}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>

                  <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                      <img
                        src={project.aspirationSection.images.row2Left}
                        alt={`${project.title} showcase item 3`}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                      <img
                        src={project.aspirationSection.images.row2Right}
                        alt={`${project.title} showcase item 4`}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Optional Section 3 Heading & Description */}
              {(project.aspirationSection.section3Title ||
                project.aspirationSection.section3Description) && (
                <WorkSectionHeader
                  title={project.aspirationSection.section3Title}
                  description={project.aspirationSection.section3Description}
                  className="mt-[44px] sm:mt-[60px]"
                />
              )}

              {/* Banner 3 */}
              <div
                className={`w-full overflow-hidden bg-neutral-100 ${
                  project.aspirationSection.section3Title ||
                  project.aspirationSection.section3Description
                    ? ""
                    : "mt-5"
                }`.trim()}
              >
                <img
                  src={project.aspirationSection.images.banner3}
                  alt={`${project.title} showcase banner 3`}
                  className="w-full h-auto object-cover object-center"
                />
              </div>
            </div>

            {/* Row 3: 2 side-by-side Images (850x574) */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                <img
                  src={project.aspirationSection.images.row3Left}
                  alt={`${project.title} showcase item 5`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                <img
                  src={project.aspirationSection.images.row3Right}
                  alt={`${project.title} showcase item 6`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* GD Car Museum Custom Showcase Section */}
      {project.carMuseumSection && (
        <section className="w-full max-w-[1720px] mx-auto pt-[40px] sm:pt-[70px] lg:pt-[100px] flex flex-col justify-start items-start">
          {(project.carMuseumSection.section1Title ||
            project.carMuseumSection.section1Description) && (
            <WorkSectionHeader
              title={project.carMuseumSection.section1Title}
              description={project.carMuseumSection.section1Description}
            />
          )}
          <div className="w-full flex flex-col justify-start items-start gap-5">
            {/* Top Full-width Banner */}
            <div className="w-full overflow-hidden bg-neutral-100">
              <img
                src={project.carMuseumSection.images.topBanner}
                alt={`${project.title} showcase banner 1`}
                className="w-full h-auto object-cover object-center"
              />
            </div>

            {/* Middle Grid: 2 rows of 2 images (850x502) */}
            <div className="w-full flex flex-col justify-start items-start gap-5">
              {/* Row 1 */}
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="w-full aspect-[850/502] overflow-hidden bg-neutral-100">
                  <img
                    src={project.carMuseumSection.images.row1Left}
                    alt={`${project.title} showcase item 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/502] overflow-hidden bg-neutral-100">
                  <img
                    src={project.carMuseumSection.images.row1Right}
                    alt={`${project.title} showcase item 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="w-full aspect-[850/502] overflow-hidden bg-neutral-100">
                  <img
                    src={project.carMuseumSection.images.row2Left}
                    alt={`${project.title} showcase item 3`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/502] overflow-hidden bg-neutral-100">
                  <img
                    src={project.carMuseumSection.images.row2Right}
                    alt={`${project.title} showcase item 4`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Optional Section 2 Heading & Description */}
          <div className="w-full mt-[48px] sm:mt-[76px] flex flex-col justify-start items-start">
            {(project.carMuseumSection.section2Title ||
              project.carMuseumSection.section2Description) && (
              <WorkSectionHeader
                title={project.carMuseumSection.section2Title}
                description={project.carMuseumSection.section2Description}
              />
            )}

            {/* Bottom Full-width Banner */}
            <div className="w-full overflow-hidden bg-neutral-100">
              <img
                src={project.carMuseumSection.images.bottomBanner}
                alt={`${project.title} showcase bottom banner`}
                className="w-full h-auto object-cover object-center"
              />
            </div>
          </div>
        </section>
      )}

      {/* Abode Custom Showcase Section (Exact layout provided by user) */}
      {project.abodeSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col justify-start items-start gap-16 sm:gap-24 lg:gap-36">
          {/* Block 1: A narrative grounded in living. */}
          <div className="self-stretch flex flex-col justify-start items-start">
            <WorkSectionHeader
              title={project.abodeSection.section1.title}
              description={project.abodeSection.section1.description}
            />
            <div className="self-stretch flex flex-col justify-start items-start gap-3.5">
              <div className="self-stretch flex flex-col justify-start items-start gap-3">
                <img
                  src={project.abodeSection.section1.image1}
                  alt={`${project.title} - Technical without becoming cold 1`}
                  className="self-stretch w-full h-auto object-cover object-center"
                />
                <img
                  src={project.abodeSection.section1.image2}
                  alt={`${project.title} - Technical without becoming cold 2`}
                  className="self-stretch w-full h-auto object-cover object-center"
                />
              </div>
              <img
                src={project.abodeSection.section1.image3}
                alt={`${project.title} - Technical without becoming cold 3`}
                className="self-stretch w-full h-auto object-cover object-center"
              />
            </div>
          </div>

          {/* Block 2: Making Energy */}
          <div className="self-stretch flex flex-col justify-start items-start">
            <WorkSectionHeader
              title={project.abodeSection.section2.title}
              description={project.abodeSection.section2.description}
            />
            <div className="self-stretch flex flex-col justify-start items-start gap-3.5 sm:gap-5">
              <img
                src={project.abodeSection.section2.image1}
                alt={`${project.title} - Making Energy 1`}
                className="self-stretch w-full h-auto object-cover object-center"
              />
              <img
                src={project.abodeSection.section2.image2}
                alt={`${project.title} - Making Energy 2`}
                className="self-stretch w-full h-auto object-cover object-center"
              />
            </div>
          </div>
        </section>
      )}

      {/* Vanguard Custom Showcase Section */}
      {project.vanguardSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col justify-start items-start gap-16 sm:gap-20 lg:gap-28">
          {/* Section 1 */}
          <div className="self-stretch flex flex-col justify-start items-start">
            {(project.vanguardSection.section1.title ||
              project.vanguardSection.section1.description) && (
              <WorkSectionHeader
                title={project.vanguardSection.section1.title}
                description={project.vanguardSection.section1.description}
              />
            )}
            <div className="self-stretch flex flex-col justify-start items-start gap-5">
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex flex-col justify-start items-start gap-6">
                <img
                  className="self-stretch w-full h-auto object-cover object-center"
                  src={project.vanguardSection.section1.banner1}
                  alt={`${project.title} showcase 1`}
                />
                <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      className="w-full h-full object-cover object-center"
                      src={project.vanguardSection.section1.row1Left}
                      alt={`${project.title} showcase 2`}
                    />
                  </div>
                  <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                    <img
                      className="w-full h-full object-cover object-center"
                      src={project.vanguardSection.section1.row1Right}
                      alt={`${project.title} showcase 3`}
                    />
                  </div>
                </div>
              </div>
              <img
                className="self-stretch w-full h-auto object-cover object-center"
                src={project.vanguardSection.section1.banner2}
                alt={`${project.title} showcase 4`}
              />
            </div>
            <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                <img
                  className="w-full h-full object-cover object-center"
                  src={project.vanguardSection.section1.row2Left}
                  alt={`${project.title} showcase 5`}
                />
              </div>
              <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                <img
                  className="w-full h-full object-cover object-center"
                  src={project.vanguardSection.section1.row2Right}
                  alt={`${project.title} showcase 6`}
                />
              </div>
            </div>
            </div>
          </div>

          {/* Section 2: Making Energy */}
          <div className="self-stretch flex flex-col justify-start items-start">
            <WorkSectionHeader
              title={project.vanguardSection.section2.title}
              description={project.vanguardSection.section2.description}
            />
            <div className="self-stretch flex flex-col justify-start items-start gap-6">
              <div className="self-stretch flex flex-col justify-start items-start">
                <div className="self-stretch flex flex-col justify-start items-start gap-6">
                  <img
                    className="self-stretch w-full h-auto object-cover object-center"
                    src={project.vanguardSection.section2.banner1}
                    alt={`${project.title} showcase 7`}
                  />
                  <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                      <img
                        className="w-full h-full object-cover object-center"
                        src={project.vanguardSection.section2.row1Left}
                        alt={`${project.title} showcase 8`}
                      />
                    </div>
                    <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                      <img
                        className="w-full h-full object-cover object-center"
                        src={project.vanguardSection.section2.row1Right}
                        alt={`${project.title} showcase 9`}
                      />
                    </div>
                  </div>
                </div>
                {(project.vanguardSection.section2.middleTitle ||
                  project.vanguardSection.section2.middleDescription) && (
                  <WorkSectionHeader
                    title={project.vanguardSection.section2.middleTitle}
                    description={project.vanguardSection.section2.middleDescription}
                    className="mt-[48px] sm:mt-[64px]"
                  />
                )}
                <img
                  className={`self-stretch w-full h-auto object-cover object-center ${
                    project.vanguardSection.section2.middleTitle ||
                    project.vanguardSection.section2.middleDescription
                      ? ""
                      : "mt-6"
                  }`.trim()}
                  src={project.vanguardSection.section2.banner2}
                  alt={`${project.title} showcase 10`}
                />
              </div>
              <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    className="w-full h-full object-cover object-center"
                    src={project.vanguardSection.section2.row2Left}
                    alt={`${project.title} showcase 11`}
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    className="w-full h-full object-cover object-center"
                    src={project.vanguardSection.section2.row2Right}
                    alt={`${project.title} showcase 12`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mango Custom Showcase Section */}
      {project.mangoSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col justify-start items-start">
          {(project.mangoSection.section1Title ||
            project.mangoSection.section1Description) && (
            <WorkSectionHeader
              title={project.mangoSection.section1Title}
              description={project.mangoSection.section1Description}
            />
          )}
          {/* Top Block: Banner + Row 1 (850x511) + Banner 2 (1720x984) */}
          <div className="self-stretch flex flex-col justify-start items-start gap-5">
            <div className="self-stretch flex flex-col justify-start items-start gap-3">
              <img
                className="self-stretch w-full h-auto object-cover object-center"
                src={project.mangoSection.banner1}
                alt={`${project.title} showcase 1`}
              />
              <div className="self-stretch grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="w-full aspect-[850/511] overflow-hidden bg-neutral-100">
                  <img
                    className="w-full h-full object-cover object-center"
                    src={project.mangoSection.row1Left}
                    alt={`${project.title} showcase 2`}
                  />
                </div>
                <div className="w-full aspect-[850/511] overflow-hidden bg-neutral-100">
                  <img
                    className="w-full h-full object-cover object-center"
                    src={project.mangoSection.row1Right}
                    alt={`${project.title} showcase 3`}
                  />
                </div>
              </div>
            </div>
            <img
              className="self-stretch w-full h-auto object-cover object-center"
              src={project.mangoSection.banner2}
              alt={`${project.title} showcase 4`}
            />
          </div>

          {(project.mangoSection.section2Title ||
            project.mangoSection.section2Description) && (
            <WorkSectionHeader
              title={project.mangoSection.section2Title}
              description={project.mangoSection.section2Description}
              className="mt-[48px] sm:mt-[64px]"
            />
          )}

          {/* Bottom Block: Row 2 (850x574) */}
          <div
            className={`self-stretch grid grid-cols-1 md:grid-cols-2 gap-5 ${
              project.mangoSection.section2Title ||
              project.mangoSection.section2Description
                ? ""
                : "mt-6"
            }`.trim()}
          >
            <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
              <img
                className="w-full h-full object-cover object-center"
                src={project.mangoSection.row2Left}
                alt={`${project.title} showcase 5`}
              />
            </div>
            <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
              <img
                className="w-full h-full object-cover object-center"
                src={project.mangoSection.row2Right}
                alt={`${project.title} showcase 6`}
              />
            </div>
          </div>
        </section>
      )}

      {/* Theiox Custom Showcase Section */}
      {project.theioxSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start gap-[64px] sm:gap-[88px] lg:gap-[112px]">
          {/* Subsection 1: Technical without becoming cold. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.theioxSection.section1.title}
              description={project.theioxSection.section1.description}
            />
            <div className="w-full overflow-hidden bg-neutral-100">
              <img
                src={project.theioxSection.section1.banner}
                alt={`${project.title} brand identity showcase`}
                className="w-full h-[360px] sm:h-[560px] lg:h-[850px] object-cover object-center"
              />
            </div>
          </div>

          {/* Subsection 2: The product story became a decision story. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.theioxSection.section2.title}
              description={project.theioxSection.section2.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px]">
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.theioxSection.section2.rowLeft}
                    alt={`${project.title} communication left`}
                    className="w-full h-[320px] sm:h-[480px] lg:h-[694px] object-cover object-center"
                  />
                </div>
                <div className="w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.theioxSection.section2.rowRight}
                    alt={`${project.title} communication right`}
                    className="w-full h-[320px] sm:h-[480px] lg:h-[694px] object-cover object-center"
                  />
                </div>
              </div>
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.theioxSection.section2.bottomBanner}
                  alt={`${project.title} brochure spread`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[850px] object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Subsection 3: A website built to reduce interpretation cost. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.theioxSection.section3.title}
              description={project.theioxSection.section3.description}
            />
            <div className="w-full bg-stone-200 px-6 sm:px-12 lg:px-[128px] py-10 sm:py-16 lg:py-[108px] flex flex-col gap-8 lg:gap-[52px]">
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-[50px]">
                <div className="w-full aspect-[707/1142] overflow-hidden bg-white">
                  <img
                    src={project.theioxSection.section3.topLeft}
                    alt={`${project.title} website page 1`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="w-full aspect-[707/1142] overflow-hidden bg-white">
                  <img
                    src={project.theioxSection.section3.topRight}
                    alt={`${project.title} website page 2`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-[50px]">
                <div className="w-full aspect-[707/990] overflow-hidden bg-white">
                  <img
                    src={project.theioxSection.section3.bottomLeft}
                    alt={`${project.title} website page 3`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="w-full aspect-[707/990] overflow-hidden bg-white">
                  <img
                    src={project.theioxSection.section3.bottomRight}
                    alt={`${project.title} website page 4`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Kavin Custom Showcase Section */}
      {project.kavinSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start gap-[64px] sm:gap-[88px] lg:gap-[120px]">
          {/* Subsection 1: Energy made visible. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.kavinSection.section1.title}
              description={project.kavinSection.section1.description}
            />
            <div className="w-full flex flex-col items-start gap-[13px] sm:gap-[16px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.kavinSection.section1.banner1}
                  alt={`${project.title} editorial showcase 1`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[938px] object-cover object-center"
                />
              </div>
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.kavinSection.section1.banner2}
                  alt={`${project.title} editorial showcase 2`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[938px] object-cover object-center"
                />
              </div>
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.kavinSection.section1.banner3}
                  alt={`${project.title} editorial showcase 3`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[938px] object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Subsection 2: A story across publications. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.kavinSection.section2.title}
              description={project.kavinSection.section2.description}
            />
            <div className="w-full overflow-hidden bg-neutral-100">
              <img
                src={project.kavinSection.section2.banner}
                alt={`${project.title} publication spreads`}
                className="w-full h-[400px] sm:h-[640px] lg:h-[1113px] object-cover object-center"
              />
            </div>
          </div>
        </section>
      )}

      {/* SNQS Custom Showcase Section */}
      {project.snqsSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start gap-[64px] sm:gap-[88px] lg:gap-[120px]">
          {/* Subsection 1: The product as a starting point. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.snqsSection.section1.title}
              description={project.snqsSection.section1.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px] sm:gap-[24px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.snqsSection.section1.banner1}
                  alt={`${project.title} editorial showcase 1`}
                  className="w-full h-[360px] sm:h-[580px] lg:h-[1116px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.snqsSection.section1.row1Left}
                    alt={`${project.title} editorial detail 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.snqsSection.section1.row1Right}
                    alt={`${project.title} editorial detail 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.snqsSection.section1.banner2}
                  alt={`${project.title} editorial showcase 2`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1007px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.snqsSection.section1.row2Left}
                    alt={`${project.title} editorial detail 3`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.snqsSection.section1.row2Right}
                    alt={`${project.title} editorial detail 4`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Subsection 2: A broader institutional story. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.snqsSection.section2.title}
              description={project.snqsSection.section2.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px] sm:gap-[24px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.snqsSection.section2.banner}
                  alt={`${project.title} institutional story banner`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1039px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.snqsSection.section2.rowLeft}
                    alt={`${project.title} institutional detail 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.snqsSection.section2.rowRight}
                    alt={`${project.title} institutional detail 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Suguna Custom Showcase Section */}
      {project.sugunaSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start gap-[64px] sm:gap-[88px] lg:gap-[120px]">
          {/* Subsection 1: A coherent digital expression. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.sugunaSection.section1.title}
              description={project.sugunaSection.section1.description}
            />
            <div className="w-full overflow-hidden bg-neutral-100">
              <img
                src={project.sugunaSection.section1.banner}
                alt={`${project.title} responsive showcase`}
                className="w-full h-[340px] sm:h-[540px] lg:h-[929px] object-cover object-center"
              />
            </div>
          </div>

          {/* Subsection 2: A website organised for exploration. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.sugunaSection.section2.title}
              description={project.sugunaSection.section2.description}
            />
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              {project.sugunaSection.section2.cards.map((cardImg, idx) => (
                <div
                  key={idx}
                  className="w-full aspect-[850/837] bg-neutral-200 p-5 sm:p-8 lg:p-[48px] flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={cardImg}
                    alt={`${project.title} page layout ${idx + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sankara Custom Showcase Section */}
      {project.sankaraSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start gap-[64px] sm:gap-[88px] lg:gap-[120px]">
          {/* Subsection 1: The person behind the programme. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.sankaraSection.section1.title}
              description={project.sankaraSection.section1.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px] sm:gap-[24px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.sankaraSection.section1.banner}
                  alt={`${project.title} narrative showcase`}
                  className="w-full h-[360px] sm:h-[580px] lg:h-[1116px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section1.rowLeft}
                    alt={`${project.title} spread 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section1.rowRight}
                    alt={`${project.title} spread 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Subsection 2: Numbers that tell a story. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.sankaraSection.section2.title}
              description={project.sankaraSection.section2.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px] sm:gap-[24px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.sankaraSection.section2.banner}
                  alt={`${project.title} data charts showcase`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1007px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section2.rowLeft}
                    alt={`${project.title} chart spread 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section2.rowRight}
                    alt={`${project.title} chart spread 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Subsection 3: A publication built for understanding. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.sankaraSection.section3.title}
              description={project.sankaraSection.section3.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.sankaraSection.section3.banner}
                  alt={`${project.title} editorial sequence banner`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1039px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section3.row1Left}
                    alt={`${project.title} publication spread 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section3.row1Right}
                    alt={`${project.title} publication spread 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section3.row2Left}
                    alt={`${project.title} publication spread 3`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.sankaraSection.section3.row2Right}
                    alt={`${project.title} publication spread 4`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Pallikoodam Pathways Custom Showcase Section */}
      {project.pallikoodamSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start gap-[64px] sm:gap-[88px] lg:gap-[120px]">
          {/* Subsection 1: A pathway rather than a prescription. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.pallikoodamSection.section1.title}
              description={project.pallikoodamSection.section1.description}
            />
            <div className="w-full flex flex-col items-start gap-[16px] sm:gap-[20px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.pallikoodamSection.section1.banner1}
                  alt={`${project.title} pathway overview 1`}
                  className="w-full h-[360px] sm:h-[580px] lg:h-[1065px] object-cover object-center"
                />
              </div>
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.pallikoodamSection.section1.banner2}
                  alt={`${project.title} pathway overview 2`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1007px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.pallikoodamSection.section1.rowLeft}
                    alt={`${project.title} pathway spread 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.pallikoodamSection.section1.rowRight}
                    alt={`${project.title} pathway spread 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Subsection 2: Making the programme tangible. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.pallikoodamSection.section2.title}
              description={project.pallikoodamSection.section2.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.pallikoodamSection.section2.banner}
                  alt={`${project.title} editorial framework banner`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1039px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.pallikoodamSection.section2.row1Left}
                    alt={`${project.title} programme spread 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.pallikoodamSection.section2.row1Right}
                    alt={`${project.title} programme spread 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.pallikoodamSection.section2.row2Left}
                    alt={`${project.title} programme spread 3`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.pallikoodamSection.section2.row2Right}
                    alt={`${project.title} programme spread 4`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Subsection 3: A language for informed choices. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.pallikoodamSection.section3.title}
              description={project.pallikoodamSection.section3.description}
            />
            <div className="w-full overflow-hidden bg-neutral-100">
              <img
                src={project.pallikoodamSection.section3.banner}
                alt={`${project.title} informed choices spread`}
                className="w-full h-[360px] sm:h-[560px] lg:h-[1039px] object-cover object-center"
              />
            </div>
          </div>
        </section>
      )}

      {/* Luxe Custom Showcase Section */}
      {project.luxeSection && (
        <section className="w-full max-w-[1720px] mx-auto flex flex-col items-start gap-[64px] sm:gap-[88px] lg:gap-[120px]">
          {/* Subsection 1: A residential story told through detail. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.luxeSection.section1.title}
              description={project.luxeSection.section1.description}
            />
            <div className="w-full flex flex-col items-start gap-[16px] sm:gap-[20px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.luxeSection.section1.banner1}
                  alt={`${project.title} residential detail 1`}
                  className="w-full h-[360px] sm:h-[580px] lg:h-[1065px] object-cover object-center"
                />
              </div>
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.luxeSection.section1.banner2}
                  alt={`${project.title} residential detail 2`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1007px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.luxeSection.section1.rowLeft}
                    alt={`${project.title} interior spread 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.luxeSection.section1.rowRight}
                    alt={`${project.title} interior spread 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Subsection 2: From individual spaces to a sense of place. */}
          <div className="w-full flex flex-col items-start">
            <WorkSectionHeader
              title={project.luxeSection.section2.title}
              description={project.luxeSection.section2.description}
            />
            <div className="w-full flex flex-col items-start gap-[20px]">
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.luxeSection.section2.topBanner}
                  alt={`${project.title} sense of place banner 1`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1039px] object-cover object-center"
                />
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.luxeSection.section2.row1Left}
                    alt={`${project.title} space spread 1`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.luxeSection.section2.row1Right}
                    alt={`${project.title} space spread 2`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.luxeSection.section2.row2Left}
                    alt={`${project.title} space spread 3`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="w-full aspect-[850/574] overflow-hidden bg-neutral-100">
                  <img
                    src={project.luxeSection.section2.row2Right}
                    alt={`${project.title} space spread 4`}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="w-full overflow-hidden bg-neutral-100">
                <img
                  src={project.luxeSection.section2.bottomBanner}
                  alt={`${project.title} sense of place banner 2`}
                  className="w-full h-[360px] sm:h-[560px] lg:h-[1039px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Reusable Learnings & CTA Banner Section */}
      <LearningsCTA
        badge={project.learningsCTA?.badge}
        mainText={project.learningsCTA?.mainText}
        highlightText={project.learningsCTA?.highlightText}
        bannerSubheading={project.learningsCTA?.bannerSubheading}
        bannerHeading={project.learningsCTA?.bannerHeading}
        ctaText={project.learningsCTA?.ctaText}
        ctaHref={project.learningsCTA?.ctaHref}
        topSpacingClassName={
          hasShowcaseSection ? undefined : "pt-[8px] sm:pt-[16px] lg:pt-[24px]"
        }
      />

      {/* More Works Reusable Gallery Section */}
      <MoreWorks currentSlug={slug} />
    </div>
  );
}
