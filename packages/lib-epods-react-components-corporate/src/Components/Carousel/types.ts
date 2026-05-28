import { CarouselProps as PrimeCarouselProps } from 'primereact/carousel';

type PrimeCarouselCommonProps = Pick<
  PrimeCarouselProps,
  | 'value'
  | 'itemTemplate'
  | 'responsiveOptions'
  | 'page'
  | 'onPageChange'
  | 'circular'
  | 'showNavigators'
  | 'showIndicators'
  | 'numVisible'
  | 'numScroll'
  | 'children'
>;

export type CarouselStandardProps = PrimeCarouselCommonProps & {
  type?: CarouselType;
} & React.HTMLAttributes<HTMLDivElement>;

export type CarouselType = (typeof CAROUSEL_TYPE)[keyof typeof CAROUSEL_TYPE];

export const CAROUSEL_TYPE = {
  DEFAULT: 'default',
  INVERTED: 'inverted',
} as const;

export const CLASS_LIST = {
  BASE: 'epo-carousel',
  INVERTED: 'inverted-carousel',
} as const;
