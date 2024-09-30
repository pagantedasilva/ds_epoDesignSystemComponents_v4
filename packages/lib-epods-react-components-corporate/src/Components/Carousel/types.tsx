export type PrimeCarouselStandardProps = {
    children?: React.ReactNode;
    overrides?: {
      style?: object;
    };
    infiniteLoop?: boolean;
    disablePaddingX?: boolean;
  } & React.ComponentPropsWithRef<any>;