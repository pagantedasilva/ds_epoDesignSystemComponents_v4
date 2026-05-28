import React, { forwardRef, useCallback, useRef } from 'react';
import { ComponentWrapper, HTML_ELEMENTS_MAP } from '@epo/epods-react-components';
import { useStyletron } from '../../Themes';
import meta from '../../meta-data.json';
import { carouselHeroNavigatorWrapper } from './styles';
import { CarouselHeroNavigatorProps } from './index';
import { NavigatorTab } from './components/NavigatorTab';
import { AutoplayButton } from './components/AutoplayButton';
import { KEYBOARD_KEYS } from './types';

/*
 * CarouselHeroNavigator - child component of the CarouselHero
 * Maps a list of items (<NavigatorTab/>) in navigation bar and handles item clicks
 * Handles the autoplay button (<AutoplayButtn/>)
 **/
export const View = forwardRef<HTMLDivElement, CarouselHeroNavigatorProps>(
  (
    { navigatorTabs, onTabClick, activeTab, togglePause, pauseActive = false, onMouseEnterCb, onMouseLeaveCb, ...rest },
    ref
  ) => {
    const [css] = useStyletron();

    const tabRef = useRef<(HTMLButtonElement | null)[]>([]);

    const setTabRef = (tab: HTMLButtonElement | null, index: number) => {
      tabRef.current[index] = tab;
    };

    const totalTabs = navigatorTabs.length;

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLElement>) => {
        if (totalTabs === 0) return;

        let newIndex: number;

        switch (e.key) {
          case KEYBOARD_KEYS.ARROW_RIGHT:
            newIndex = (activeTab + 1) % totalTabs;
            break;
          case KEYBOARD_KEYS.ARROW_LEFT:
            newIndex = (activeTab - 1 + totalTabs) % totalTabs;
            break;
          case KEYBOARD_KEYS.HOME:
            newIndex = 0;
            break;
          case KEYBOARD_KEYS.END:
            newIndex = totalTabs - 1;
            break;
          default:
            return;
        }
        e.preventDefault();

        onTabClick?.(newIndex); // updates active slide + pauses autoplay in parent

        tabRef.current[newIndex]?.focus();
      },
      [activeTab, onTabClick, totalTabs]
    );

    const handleTabClick = (index: number) => {
      onTabClick?.(index);
    };

    const handlePauseToggle = () => {
      togglePause?.();
    };

    return (
      <div
        data-testid="epo-carousel-hero-navigator"
        data-epo={`epo-carousel-hero-navigator-${meta.version}`}
        {...{ part: `epo-carousel-hero-navigator-${meta.version}` }}
        ref={ref}
        className="d-flex"
        {...rest}
      >
        <ComponentWrapper
          $as={HTML_ELEMENTS_MAP.NAV}
          onMouseEnter={onMouseEnterCb}
          onMouseLeave={onMouseLeaveCb}
          onKeyDown={handleKeyDown}
          className={`d-flex align-items-center justify-content-center ${css(carouselHeroNavigatorWrapper)}`}
        >
          {navigatorTabs.map((tab, index) => (
            <NavigatorTab
              key={tab.id}
              ref={(tabRef) => setTabRef(tabRef, index)}
              tab={tab.content}
              css={css}
              index={index}
              isActive={activeTab === index}
              activeTabIndex={index === activeTab ? 0 : -1}
              onClick={() => handleTabClick(index)}
            />
          ))}
        </ComponentWrapper>

        {togglePause && <AutoplayButton css={css} isPaused={pauseActive} onToggle={handlePauseToggle} />}
      </div>
    );
  }
);
