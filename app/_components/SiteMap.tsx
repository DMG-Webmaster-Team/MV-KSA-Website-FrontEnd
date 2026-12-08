import Image from "next/image";
import React from "react";
import ArrowLong from "./SVGS/ArrowLong";
import Link from "next/link";
import GoogleIcon from "./SVGS/GoogleIcon";
import { useTranslations } from "next-intl";
import { siteMap } from "./_types/Common";

const buttonClass =
  "flex w-fit items-center gap-3 text-nowrap rounded-sm bg-white px-4 py-4 text-sm font-bold text-primary transition-all duration-500 hover:bg-[#DDDDDD] md:py-5";

export default function SiteMap({ data }: { data: siteMap }) {
  const t = useTranslations();
  const items = data.Repeater ?? [];

  return (
    <section className="w-full">
      <div className="flex flex-col items-center gap-4 pb-[42px] pt-8 md:pt-[42px]">
        <div className="flex max-w-[900px] flex-col items-center gap-2 px-4 text-center">
          <h2 className="text-3xl font-medium leading-[1.25] text-primary md:text-5xl xl:text-[60px]">
            {data.Title}
          </h2>
          {data.Description && (
            <p className="text-base font-medium leading-[1.4] text-primary opacity-50 md:text-xl xl:text-2xl">
              {data.Description}
            </p>
          )}
        </div>
        {data.Image?.data?.attributes && (
          <div className="mx-auto w-full max-w-[1448px] px-4">
            {/* Never cropped: the API sends no dimensions, so the image keeps its
                own ratio, fills the container width and caps tall maps at 85vh. */}
            <Image
              src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${data.Image.data.attributes.url}`}
              alt={data.Image.data.attributes.alternativeText ?? ""}
              width={0}
              height={0}
              className="h-auto max-h-[85vh] w-full object-contain"
              sizes="(max-width: 1448px) 100vw, 1416px"
            />
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-4 bg-gray py-8 md:py-[42px]">
        {items.length > 0 && (
          <div className="w-full px-4 md:px-16">
            {/* Flex-wrap instead of grid so an incomplete last row is centered. */}
            <div className="flex flex-wrap justify-center gap-y-6">
              {items.map((item, index) => {
                const [number, ...rest] = item.Title.trim().split(" ");
                return (
                  <div
                    key={index}
                    className="flex w-1/2 flex-col gap-3 pb-5 pe-4 ps-4 pt-2 md:w-1/3 md:gap-5 md:pe-10 lg:w-1/5"
                  >
                    <p className="flex items-end gap-1 text-primary">
                      <span className="font-Poppins text-5xl leading-[1.25] md:text-[72px]">
                        {number}
                      </span>
                      <span className="text-sm font-medium leading-[1.25] opacity-50 md:text-xl">
                        {rest.join(" ")}
                      </span>
                    </p>
                    <p className="text-xs font-medium leading-[1.4] text-primary md:text-sm">
                      {item.Description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(data.Exploremorelink || data.GoogleMapsLink) && (
          <div className="flex flex-wrap justify-center gap-3 px-4 md:gap-5">
            {data.Exploremorelink && (
              <Link href={data.Exploremorelink} target="_blank" className={buttonClass}>
                {t("data.discover_more")}
                <span className="h-5 w-5 ltr:rotate-180">
                  <ArrowLong />
                </span>
              </Link>
            )}
            {data.GoogleMapsLink && (
              <Link
                href={data.GoogleMapsLink}
                target="_blank"
                className={`${buttonClass} md:text-base`}
              >
                {t("data.google_link")}
                <span className="h-5 w-5">
                  <GoogleIcon />
                </span>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
