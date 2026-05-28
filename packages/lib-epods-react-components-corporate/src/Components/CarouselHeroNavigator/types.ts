import { StyleObject } from 'styletron-react';
import { CAROUSEL_HERO_NAV_LAYOUT } from '../CarouselHero/types';
import { CAROUSEL_TYPE } from '../Carousel/types';

type StyletronCssFunction = (styles: StyleObject) => string;

/**
 * Represents a single tab tab in the carousel navigator
 */
export type NavigatorTab = {
  /** Unique identifier for the tab */
  id: string | number;
  /** Content to display in the tab label */
  content: React.ReactNode;
};

export type CarouselHeroNavigatorProps = {
  /** Array of tabs to display in the navigator */
  navigatorTabs: NavigatorTab[];
  /** Index of the currently active page/slide */
  activeTab: number;
  /** Callback function when an tab is clicked */
  onTabClick?: (index: number) => void;
  /** Callback function to toggle autoplay pause state */
  togglePause?: () => void;
  /**
   * Whether autoplay is currently paused
   * @default false
   */
  pauseActive?: boolean;
  /**
   * OnMouseEnter Callback
   **/
  onMouseEnterCb?: () => void;
  /**
   * OnMouseLeave Callback
   **/
  onMouseLeaveCb?: () => void;
} & React.ComponentPropsWithRef<'div'>;

/**
 * Props for individual navigator tab button
 */
export type NavigatorTabProps = {
  /** Tab content to display in the tab */
  tab: React.ReactNode;
  /** Zero-based index of the tab */
  index: number;
  /** Tab index of the currently active tab */
  activeTabIndex: number;
  /** Whether this tab is currently active */
  isActive: boolean;
  /** Callback function when tab is clicked */
  onClick: () => void;
  /** Styletron CSS function */
  css: StyletronCssFunction;
};

/**
 * Props for the pause/resume autoplay button
 */
export type AutoplayButtonProps = {
  /** Whether autoplay is currently paused */
  isPaused: boolean;
  /** Callback function to toggle pause state */
  onToggle: () => void;
  /** Styletron CSS function */
  css: StyletronCssFunction;
};

export const AUTOPLAY_BUTTON_CONFIG = {
  ICON_PLAY: 'play_arrow',
  ICON_PAUSE: 'pause',
  ICON_SIZE: 'var(--epods--carousel-autoplay-icon-size)',
} as const;

export const AUTOPLAY_BUTTON_ARIA_LABEL = {
  START: 'Start rotation',
  STOP: 'Stop rotation',
} as const;

export const AUTOPLAY_BUTTON_DATA_ATTR = '[data-carousel-autoplay]';

/**
 * Props for the navigation buttons
 */
export const NAV_BUTTON_PROPS = {
  THEME: {
    PRIMARY: 'primary',
    INVERTED: 'inverted',
  },
  SIZE: 'large',
  SHAPE: 'circular',
  ICON: {
    NEXT: 'navigate_next',
    PREV: 'navigate_before',
  },
} as const;

export const DIRECTION = {
  NEXT: 'next',
  PREV: 'prev',
} as const;

export const NAV_BUTTON_ARIA_LABEL = {
  [DIRECTION.NEXT]: 'Next card',
  [DIRECTION.PREV]: 'Previous card',
};

export const ICON_BY_DIRECTION = {
  [DIRECTION.PREV]: NAV_BUTTON_PROPS.ICON.PREV,
  [DIRECTION.NEXT]: NAV_BUTTON_PROPS.ICON.NEXT,
} as const;

export type CarouselHeroNavButtonProps = {
  direction: typeof DIRECTION.NEXT | typeof DIRECTION.PREV;
  onClick: () => void;
  css: StyletronCssFunction;
  theme?: typeof CAROUSEL_TYPE.DEFAULT | typeof CAROUSEL_TYPE.INVERTED;
  navLayout?: typeof CAROUSEL_HERO_NAV_LAYOUT.HIGHLIGHT | typeof CAROUSEL_HERO_NAV_LAYOUT.HERO;
};

export type KeyboardNavigation = {
  handleKeyDown: (e: React.KeyboardEvent<HTMLElement>) => void;
  setTabRef: (el: HTMLButtonElement | null, index: number) => void;
};

export const KEYBOARD_KEYS = {
  ARROW_RIGHT: 'ArrowRight',
  ARROW_LEFT: 'ArrowLeft',
  HOME: 'Home',
  END: 'End',
} as const;
