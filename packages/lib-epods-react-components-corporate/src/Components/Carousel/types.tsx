export type PrimeCarouselStandardProps = {
  value: any[];
  children?: React.ReactNode;
  overrides?: {
    style?: object;
  };
  circular?: boolean;
  disablePaddingX?: boolean;
  itemTemplate: (item: any) => React.ReactNode;
  showNavigators?: boolean;
  phantom?: boolean;
} & React.ComponentPropsWithRef<any>;
