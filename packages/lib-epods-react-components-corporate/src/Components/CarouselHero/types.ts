import { CarouselType } from '../Carousel/types';

export type UseAutoplayProps = {
  /**
   * Total number of pages/slides in the carousel
   */
  totalTabs: number;

  /**
   * Interval in milliseconds between automatic page changes
   */
  interval?: number;

  /**
   * Whether autoplay is currently paused
   * @default false
   */
  isPaused?: boolean;

  /**
   * Callback function to advance to the next page
   */
  onAdvance: () => void;
};

export type CarouselCard = {
  id: number | string;
  label: string;
  src: () => React.ReactNode;
};

export type CarouselHeroProps = {
  /**
   * List of cards to be displayed in the carousel
   * @default []
   */
  cards: CarouselCard[];
  /**
   * Autoplay interval in milliseconds
   * @default 5000
   */
  autoplayInterval?: number;
  /**
   * Carousel variant: nav button colors and geometry
   * @default "inverted"
   */
  type?: CarouselType;
  /**
   * Animation duration in seconds
   * @default 3
   */
  animationDuration?: number | undefined;
};

export type CarouselHeroNavLayout =
  | typeof CAROUSEL_HERO_NAV_LAYOUT.HIGHLIGHT
  | typeof CAROUSEL_HERO_NAV_LAYOUT.HERO
  | undefined;

export const CAROUSEL_HERO_NAV_LAYOUT = {
  HIGHLIGHT: 'highlight',
  HERO: 'hero',
} as const;

export type CarouselHeroBaseProps = {
  cards: CarouselCard[];
  activeCard: number;
  /**
   * Cross-fade duration in seconds (Motion `opacity.duration`).
   * @default 3
   */
  animationDuration?: number;
};

/*
 * Framer motion animation config
 */
export const ANIMATION_CONFIG = {
  ENTER: 'enter',
  EXIT: 'exit',
  CENTER: 'center',
} as const;

/*
 * Default autoplay interval in milliseconds
 */
export const DEFAULT_AUTOPLAY_INTERVAL = 5000;

/*
 * Default animation duration in seconds
 */
export const DEFAULT_ANIMATION_DURATION = 1;
