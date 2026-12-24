"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { A11y, Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { withBasePath } from "@/lib/app-path";
import type { ProjectGalleryImage } from "@/lib/types";

import "swiper/css";
import "swiper/css/navigation";

type Props = {
  images: ProjectGalleryImage[];
  heading?: string;
  dialogTitle: string;
};

export function ProjectDetailGallery({
  images,
  heading = "화면 미리보기",
  dialogTitle,
}: Props) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const openAt = useCallback((index: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setActiveIndex(index);
    setOpen(true);
  }, []);

  if (!images.length) {
    return null;
  }

  return (
    <div>
      <h2>{heading}</h2>
      <div className="case-gallery">
        {images.map((img, index) => (
          <button
            key={img.src}
            type="button"
            aria-haspopup="dialog"
            aria-label={`${img.alt ?? `이미지 ${index + 1}`} 크게 보기`}
            onClick={event => openAt(index, event.currentTarget)}
          >
            <span className="relative block aspect-video">
              <Image
                src={withBasePath(img.src)}
                alt=""
                fill
                sizes={images.length === 1 ? '(max-width: 640px) 92vw, 530px' : '(max-width: 640px) 75vw, 280px'}
                className="object-contain"
              />
            </span>
            <span>{img.alt ?? `화면 ${index + 1}`} <span aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <Dialog.Content
            className="fixed left-1/2 top-1/2 z-50 max-h-[min(90dvh,900px)] w-[min(94vw,56rem)] overflow-y-auto -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-6"
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              closeRef.current?.focus();
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              openerRef.current?.focus();
            }}
          >
            <Dialog.Title className="sr-only">{dialogTitle}</Dialog.Title>
            <Dialog.Description className="sr-only">
              {images.length > 1 && "좌우 화살표 또는 스와이프로 이미지를 넘길 수 있습니다. "}
              Esc 키로 닫으면 선택한 화면으로 돌아갑니다.
            </Dialog.Description>

            <div>
              <div aria-live="polite" className="mb-3 min-h-11 break-keep pr-12 text-sm font-semibold">
                {activeIndex + 1} / {images.length} · {images[activeIndex].alt}
              </div>
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)] [&_.swiper-button-next]:text-[var(--foreground)] [&_.swiper-button-prev]:text-[var(--foreground)]">
                <Swiper
                  modules={[Navigation, Keyboard, A11y]}
                  a11y={{ prevSlideMessage: "이전 화면", nextSlideMessage: "다음 화면", slideLabelMessage: "{{index}} / {{slidesLength}}" }}
                  navigation
                  keyboard={{ enabled: true }}
                  initialSlide={activeIndex}
                  onSlideChange={swiper => setActiveIndex(swiper.activeIndex)}
                  className="h-full w-full"
                >
                  {images.map((img) => (
                    <SwiperSlide key={img.src}>
                      <div className="relative aspect-video w-full">
                        <Image
                          src={withBasePath(img.src)}
                          alt={img.alt ?? ""}
                          fill
                          sizes="(max-width: 896px) 94vw, 56rem"
                          className="object-contain"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              <Dialog.Close
                ref={closeRef}
                type="button"
                className="absolute right-2 top-2 grid size-11 place-items-center rounded-full p-2 text-[var(--muted-foreground)] transition hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                aria-label="갤러리 닫기"
              >
                <X className="size-5" />
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
