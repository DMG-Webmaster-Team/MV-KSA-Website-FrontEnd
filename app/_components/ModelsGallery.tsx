"use client";
import { AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef, useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import GalleryPopup from "./GalleryPopup";
import ArrowLong from "./SVGS/ArrowLong";
import ImageIcon from "./SVGS/ImageIcon";
import { singleImage } from "./Gallery";
import { ModelSlide, ModelsGalleryProps } from "../types/ModelsGallery";

const navButtonClass =
  "pointer-events-auto hidden h-12 w-12 items-center justify-center rounded-sm bg-Gray05 p-3 text-primary transition-all duration-500 hover:bg-primary hover:text-Gray05 md:flex";

function AreaIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-full w-full" aria-hidden>
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.33333 8.33333L2.91667 2.91667M6.66667 2.5815C6.66667 2.5815 3.36145 2.28495 2.82319 2.82321C2.28493 3.36146 2.58152 6.66667 2.58152 6.66667" />
        <path d="M8.33333 11.667L2.91667 17.0837M6.66667 17.4188C6.66667 17.4188 3.36145 17.7154 2.82319 17.1771C2.28493 16.6389 2.58152 13.3337 2.58152 13.3337" />
        <path d="M11.6641 8.33333L17.0807 2.91667M13.3307 2.5815C13.3307 2.5815 16.6359 2.28495 17.1742 2.82321C17.7125 3.36146 17.4159 6.66667 17.4159 6.66667" />
        <path d="M11.6641 11.667L17.0807 17.0837M13.3307 17.4188C13.3307 17.4188 16.6359 17.7154 17.1742 17.1771C17.7125 16.6389 17.4159 13.3337 17.4159 13.3337" />
      </g>
    </svg>
  );
}

function BedIcon() {
  return (
    <svg viewBox="0 0 20 18" fill="none" className="h-full w-full" aria-hidden>
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.3346 12.7607L1.66797 12.7607" />
        <path d="M18.3346 15.3125L18.3346 11.6667C18.3346 10.2917 18.3346 9.60427 17.8465 9.17714C17.3583 8.75 16.5727 8.75 15.0013 8.75L5.0013 8.75C3.42995 8.75 2.64428 8.75 2.15612 9.17714C1.66797 9.60427 1.66797 10.2917 1.66797 11.6667L1.66797 15.3125" />
        <path d="M9.16667 8.75V7.44724C9.16667 7.16969 9.11899 7.07686 8.87479 6.96746C8.36621 6.73963 7.74888 6.5625 7.08333 6.5625C6.41779 6.5625 5.80046 6.73963 5.29188 6.96746C5.04768 7.07686 5 7.16969 5 7.44724L5 8.75" />
        <path d="M15.0026 8.75V7.44724C15.0026 7.16969 14.9549 7.07686 14.7107 6.96746C14.2021 6.73963 13.5848 6.5625 12.9193 6.5625C12.2537 6.5625 11.6364 6.73963 11.1278 6.96746C10.8836 7.07686 10.8359 7.16969 10.8359 7.44724L10.8359 8.75" />
        <path d="M17.5 8.75V5.36708C17.5 4.86276 17.5 4.6106 17.3399 4.37247C17.1798 4.13434 16.9516 4.01108 16.4953 3.76456C14.6557 2.77067 12.4161 2.1875 10 2.1875C7.58389 2.1875 5.34429 2.77067 3.50465 3.76456C3.04837 4.01108 2.82022 4.13434 2.66011 4.37247C2.5 4.6106 2.5 4.86276 2.5 5.36708L2.5 8.75" />
      </g>
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" className="h-full w-full" aria-hidden>
      <path
        d="M7 1v8M3.5 5.5 7 9l3.5-3.5M1 9.5v3h12v-3"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

// CMS editors may type just the number ("2", "140") or the full label
// ("2 غرفة نوم", "140m²"); add the unit only when it is missing.
const isBareNumber = (v: string) => /^\s*[\d٠-٩.,]+\s*$/.test(v);

function formatBedrooms(
  value: string,
  t: ReturnType<typeof useTranslations>
) {
  if (!isBareNumber(value)) return value;
  const count = Number(value.trim().replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))));
  return t("Models.bedrooms", { count: Number.isNaN(count) ? 0 : count, value: value.trim() });
}

function formatArea(value: string) {
  return isBareNumber(value) ? `${value.trim()}m²` : value;
}

// Gradient + title, amenities and brochure link over a model image.
// Shared by the slider and the "All images" popup.
function ModelCaption({ model }: { model: ModelSlide }) {
  const t = useTranslations();
  const brochure = model.Brochure?.data?.attributes;
  return (
    <>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col-reverse gap-4 p-4 sm:flex-row sm:items-end sm:justify-between md:p-6">
        <div className="space-y-1 text-white">
          {model.Title && (
            <h3 className="text-2xl font-medium leading-none md:text-4xl xl:text-5xl">
              {model.Title}
            </h3>
          )}
          {(model.Area || model.Bedrooms) && (
            <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
              {model.Bedrooms && (
                <span className="flex items-center gap-2">
                  <span className="flex h-[18px] w-5 shrink-0">
                    <BedIcon />
                  </span>
                  <span className="leading-none">
                    {formatBedrooms(model.Bedrooms, t)}
                  </span>
                </span>
              )}
              {model.Area && (
                <span className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0">
                    <AreaIcon />
                  </span>
                  <span dir="ltr" className="leading-none">
                    {formatArea(model.Area)}
                  </span>
                </span>
              )}
            </div>
          )}
        </div>
        {brochure && (
          <a
            href={`${process.env.NEXT_PUBLIC_API_BASE_URL}${brochure.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-1 rounded-sm bg-Gray05 px-4 py-2.5 text-sm font-bold text-primary transition-all duration-500 hover:bg-[#DDDDDD]"
          >
            {t("Buttons.view_brochure")}
            <span className="h-3.5 w-3.5">
              <DownloadIcon />
            </span>
          </a>
        )}
      </div>
    </>
  );
}

export default function ModelsGallery({
  data,
}: {
  data: ModelsGalleryProps;
}) {
  const t = useTranslations();
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  // Index of the model the popup opens on; null = closed.
  const [popupIndex, setPopupIndex] = useState<number | null>(null);

  const models = (data.Models ?? []).filter((m) => m.Image?.data?.attributes);
  if (models.length === 0) return null;

  // "All images" shows the models themselves, not the project's classic Gallery.
  const popupImages: singleImage[] = models.map((m, i) => ({
    id: m.id ?? i,
    attributes: {
      url: m.Image.data!.attributes.url,
      alternativeText:
        m.Image.data!.attributes.alternativeText ?? m.Title ?? "",
    },
  }));

  const multiple = models.length > 1;
  // Swiper's loop with centered "auto" slides needs spare slides on both
  // sides, so short lists are repeated; realIndex % models.length maps back.
  const repeat = multiple ? Math.ceil(6 / models.length) : 1;
  const slides = Array.from({ length: repeat }, () => models).flat();

  return (
    <>
      <section className="space-y-6 bg-white py-12 md:space-y-10 md:py-20">
        {data.Title && (
          <h2 className="mx-auto max-w-[1448px] px-4 text-4xl font-medium leading-[1.25] text-primary md:text-5xl xl:text-[60px]">
            {data.Title}
          </h2>
        )}

        <div className="relative w-full">
          <Swiper
            slidesPerView="auto"
            centeredSlides
            spaceBetween={20}
            loop={multiple}
            // Swiper's onClick skips drags, so swiping never opens the popup.
            onClick={(swiper, event) => {
              if ((event.target as Element).closest("a, button")) return;
              const real = Number(
                swiper.clickedSlide?.getAttribute("data-swiper-slide-index")
              );
              if (!Number.isNaN(real)) setPopupIndex(real % models.length);
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              setActiveIndex(swiper.realIndex % models.length);
            }}
            onSlideChange={(swiper) =>
              setActiveIndex(swiper.realIndex % models.length)
            }
          >
            {slides.map((model, index) => {
              const image = model.Image.data!.attributes;
              return (
                <SwiperSlide
                  key={index}
                  className="!w-[85%] max-w-[1024px] md:!w-[68%]"
                >
                  <div className="group relative aspect-[4/5] w-full cursor-pointer overflow-hidden sm:aspect-[1024/576]">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${image.url}`}
                      alt={image.alternativeText ?? model.Title ?? ""}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      sizes="(max-width: 768px) 85vw, (max-width: 1506px) 68vw, 1024px"
                    />
                    <ModelCaption model={model} />
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {multiple && (
            <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 mx-auto flex max-w-[1448px] -translate-y-1/2 justify-between px-4">
              <button
                type="button"
                aria-label="Previous"
                onClick={() => swiperRef.current?.slidePrev(600)}
                className={navButtonClass}
              >
                <span className="h-6 w-6 rtl:rotate-180">
                  <ArrowLong />
                </span>
              </button>
              <button
                type="button"
                aria-label="Next"
                onClick={() => swiperRef.current?.slideNext(600)}
                className={navButtonClass}
              >
                <span className="h-6 w-6 ltr:rotate-180">
                  <ArrowLong />
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Row padding is symmetric, so left-1/2 here is the page centre,
            right under the active slide. The marker stays put; slides move. */}
        <div className="relative flex items-center gap-6 px-4 md:gap-[45px] md:px-[60px]">
          <div className="h-0.5 flex-1 bg-primary/20" />
          {multiple && (
            <>
              <span
                className="absolute left-1/2 top-1/2 h-0.5 max-w-[25%] -translate-x-1/2 -translate-y-1/2 bg-primary md:max-w-none"
                style={{ width: `${Math.max(100 / models.length, 15)}%` }}
              />
              <span className="sr-only" aria-live="polite">
                {activeIndex + 1} / {models.length}
              </span>
            </>
          )}
          <button
            type="button"
            onClick={() => setPopupIndex(activeIndex)}
            className="flex shrink-0 items-center gap-3 rounded-sm bg-Gray05 px-4 py-3 text-sm font-bold text-primary transition-all duration-500 hover:bg-[#DDDDDD] md:text-base"
          >
            {t("Buttons.all_images")}
            <span className="h-5 w-5">
              <ImageIcon />
            </span>
          </button>
        </div>
      </section>

      <AnimatePresence>
        {popupIndex !== null && (
          <GalleryPopup
            onClickHandle={() => setPopupIndex(null)}
            initialIndex={popupIndex}
            Images={popupImages}
            renderOverlay={(index) =>
              models[index] ? <ModelCaption model={models[index]} /> : null
            }
          />
        )}
      </AnimatePresence>
    </>
  );
}
