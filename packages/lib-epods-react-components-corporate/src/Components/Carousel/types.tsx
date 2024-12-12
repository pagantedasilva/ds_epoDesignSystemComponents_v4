export type PrimeCarouselStandardProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
  circular?: boolean;
  disablePaddingX?: boolean;
} & React.ComponentPropsWithRef<any>;
