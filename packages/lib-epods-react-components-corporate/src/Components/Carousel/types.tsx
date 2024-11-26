export type PrimeCarouselStandardProps = {
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
  infiniteLoop?: boolean;
  disablePaddingX?: boolean;
  value: any[];
  itemTemplate: (item: any) => React.ReactNode;
  showNavigators?: boolean;
  phantom?: boolean;
} & React.ComponentPropsWithRef<any>;
