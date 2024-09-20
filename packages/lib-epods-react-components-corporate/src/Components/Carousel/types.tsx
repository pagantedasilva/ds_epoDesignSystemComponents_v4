export type PrimeCarouselStandardProps = {
    children?: React.ReactNode;
    overrides?: {
      style?: object;
    };
    infiniteLoop?: boolean;
  } & React.ComponentPropsWithRef<any>;