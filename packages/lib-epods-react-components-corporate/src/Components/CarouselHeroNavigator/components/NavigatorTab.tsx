import React, { forwardRef } from 'react';
import { tabContainer, tabStyles, circleStyles, circleTextStyles, tabContentStyles, tabTextStyles } from '../styles';
import { NavigatorTabProps } from '../types';

/**
 * Child component of the <CarouselHeroNavigator/>
 * Describes a single tab in the navigator
 */

export const NavigatorTab = forwardRef<HTMLButtonElement, NavigatorTabProps>(
  ({ tab, index, isActive, activeTabIndex, onClick, css }, ref) => {
    const ariaLabel = typeof tab === 'string' ? tab : undefined;

    return (
      <div className={css(tabContainer)}>
        <button
          ref={ref}
          onClick={onClick}
          tabIndex={activeTabIndex}
          className={css(tabStyles(isActive, index))}
          aria-label={`Go to card ${index + 1}, ${ariaLabel}`}
          aria-current={isActive}
        >
          <div className={`d-flex align-items-center justify-content-center ${css(circleStyles(isActive))}`}>
            <span className={css(circleTextStyles)}>{index + 1}</span>
          </div>
          <div className={css(tabContentStyles)}>
            <span className={css(tabTextStyles)}>{tab}</span>
          </div>
        </button>
      </div>
    );
  }
);

NavigatorTab.displayName = 'NavigatorTab';
