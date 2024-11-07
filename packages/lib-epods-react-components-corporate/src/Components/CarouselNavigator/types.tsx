export type CarouselNavigatorStandardProps = {
    children?: React.ReactNode;
    overrides?: {
      style?: object;
    };
    infiniteLoop?: boolean;
    labelTabs?:{id: string; content: React.ReactNode, custom?: any }[];
    onTabClick?: (index: number) => void; 
    mediaQuery?: boolean;
    isPaused?: (value:boolean) => void;
  } & React.ComponentPropsWithRef<any>;