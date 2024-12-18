export type CarouselNavigatorStandardProps = {
  labelTabs?: { id: string; content: React.ReactNode; custom?: any }[];
  onTabClick?: (index: number) => void;
  mediaQuery?: boolean;
  activePage?: number;
  togglePause?: () => void;
  pauseActive?: (value: boolean) => void;
} & React.ComponentPropsWithRef<any>;
