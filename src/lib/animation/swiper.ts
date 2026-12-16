/**
 * Shared Swiper.js defaults. Type-only import keeps this file free of
 * runtime cost; import Swiper modules/CSS inside the slider component that uses them:
 *   import { Swiper, SwiperSlide } from "swiper/react";
 *   import { A11y, Keyboard } from "swiper/modules";
 *   import "swiper/css";
 */
import type { SwiperOptions } from "swiper/types";
import { BREAKPOINTS, DURATION } from "./config";

export const swiperDefaults: SwiperOptions = {
  speed: DURATION.fadeUp * 1000,
  spaceBetween: 16,
  slidesPerView: 1.1,
  grabCursor: true,
  watchSlidesProgress: true,
  breakpoints: {
    [BREAKPOINTS.mobile + 1]: { slidesPerView: 2, spaceBetween: 24 },
    [BREAKPOINTS.tablet + 1]: { slidesPerView: 3, spaceBetween: 32 },
  },
};
