import React, { forwardRef, useState, useCallback, useEffect } from 'react';
import { CarouselHeroProps } from './index';
import { CarouselHeroBase } from './components/CarouselHeroBase';
import { CarouselHeroNavigator } from '../CarouselHeroNavigator';
import { CAROUSEL_TYPE, CarouselType } from '../Carousel/types';
import { DIRECTION, NAV_BUTTON_ARIA_LABEL, AUTOPLAY_BUTTON_DATA_ATTR } from '../CarouselHeroNavigator/types';
import {
  DEFAULT_AUTOPLAY_INTERVAL,
  DEFAULT_ANIMATION_DURATION,
  CAROUSEL_HERO_NAV_LAYOUT,
  CarouselHeroNavLayout,
} from './types';
import { useAutoplay } from './hooks/useAutoplay';
import { useStyletron } from '../../Themes';
import {
  carouselHeroBaseWrapperStyles,
  carouselHeroContainerStyles,
  carouselHeroNavigatorContainerStyles,
} from './styles';
import { CarouselHeroNavButton } from './components/CarouselHeroNavButton';
import { ComponentWrapper } from '@epo/epods-react-components';
import meta from '../../meta-data.json';

export const View = forwardRef<HTMLDivElement, CarouselHeroProps>(
  (props: CarouselHeroProps, ref: React.Ref<HTMLDivElement>) => {
    const {
      cards = [],
      autoplayInterval = DEFAULT_AUTOPLAY_INTERVAL,
      animationDuration = DEFAULT_ANIMATION_DURATION,
      type = CAROUSEL_TYPE.INVERTED,
    } = props;

    const [activeCard, setActiveCard] = useState(0);

    /** persistent pause controlled by play/pause button */
    const [userPaused, setUserPaused] = useState(false);

    /** temporary pause caused by hover or focus */
    const [interactionPaused, setInteractionPaused] = useState(false);

    const [css] = useStyletron();

    const totalTabs = cards?.length ?? 0;

    useEffect(() => {
      setActiveCard((prev) => {
        if (totalTabs <= 0) return 0;
        return Math.min(prev, totalTabs - 1);
      });
    }, [totalTabs]);

    const isPaused = userPaused || interactionPaused;

    const getCircularIndex = useCallback(
      (index: number) => {
        if (totalTabs === 0) return 0;
        return ((index % totalTabs) + totalTabs) % totalTabs;
      },
      [totalTabs]
    );

    const goToTab = useCallback(
      (tabIndex: number) => {
        const targetIndex = getCircularIndex(tabIndex);
        setActiveCard(targetIndex);
      },
      [getCircularIndex]
    );

    const autoAdvance = useCallback(() => {
      setActiveCard((prev) => getCircularIndex(prev + 1));
    }, [getCircularIndex]);

    const handleNavigationClick = useCallback(
      (direction: typeof DIRECTION.NEXT | typeof DIRECTION.PREV) => {
        const offset = direction === DIRECTION.NEXT ? 1 : -1;
        setActiveCard((prev) => getCircularIndex(prev + offset));
        setUserPaused(true);
      },
      [getCircularIndex]
    );

    const handleNavigatorTabClick = useCallback(
      (newTab: number) => {
        goToTab(newTab);
        setUserPaused(true);
      },
      [goToTab]
    );

    const togglePause = useCallback(() => {
      setUserPaused((prev) => !prev);
    }, []);

    const handleFocusCapture = (e: React.FocusEvent) => {
      const target = e.target;

      /**
       * Focus inside carousel fires interaction pause for autoplay, except on play/pause
       */
      if (target.closest(AUTOPLAY_BUTTON_DATA_ATTR)) {
        setInteractionPaused(false);
      } else {
        setInteractionPaused(true);
      }
    };

    const handleBlurCapture = useCallback((e: React.FocusEvent<HTMLElement>) => {
      const related = e.relatedTarget;
      /** Only clear focus pause when focus leaves the carousel, not when moving between descendants */
      if (related instanceof Node && e.currentTarget.contains(related)) {
        return;
      }
      setInteractionPaused(false);
    }, []);

    const autoplayConfig = {
      totalTabs,
      isPaused,
      interval: autoplayInterval,
      onAdvance: autoAdvance,
    };

    useAutoplay(autoplayConfig);

    const carouselHeroNavLayoutForType = (type: CarouselType): CarouselHeroNavLayout =>
      type === CAROUSEL_TYPE.INVERTED ? CAROUSEL_HERO_NAV_LAYOUT.HERO : CAROUSEL_HERO_NAV_LAYOUT.HIGHLIGHT;

    const navLayout = carouselHeroNavLayoutForType(type);

    return (
      <ComponentWrapper
        ref={ref}
        data-testid="epo-carousel-hero"
        data-epo={`epo-carousel-hero-${meta.version}`}
        {...{ part: `epo-carousel-${meta.version}` }}
        onFocusCapture={handleFocusCapture}
        onBlurCapture={handleBlurCapture}
      >
        <div className={css(carouselHeroContainerStyles)}>
          <ComponentWrapper
            onMouseEnter={() => setInteractionPaused(true)}
            onMouseLeave={() => setInteractionPaused(false)}
          >
            <CarouselHeroNavButton
              aria-label={NAV_BUTTON_ARIA_LABEL[DIRECTION.PREV]}
              css={css}
              theme={type}
              direction={DIRECTION.PREV}
              navLayout={navLayout}
              onClick={() => handleNavigationClick(DIRECTION.PREV)}
            />

            <CarouselHeroNavButton
              aria-label={NAV_BUTTON_ARIA_LABEL[DIRECTION.NEXT]}
              css={css}
              theme={type}
              direction={DIRECTION.NEXT}
              navLayout={navLayout}
              onClick={() => handleNavigationClick(DIRECTION.NEXT)}
            />
          </ComponentWrapper>

          <ComponentWrapper
            onMouseEnter={() => setInteractionPaused(true)}
            onMouseLeave={() => setInteractionPaused(false)}
            className={css(carouselHeroBaseWrapperStyles)}
          >
            <CarouselHeroBase cards={cards} activeCard={activeCard} animationDuration={animationDuration} />
          </ComponentWrapper>

          <div className={css(carouselHeroNavigatorContainerStyles)}>
            <CarouselHeroNavigator
              navigatorTabs={cards.map((card) => ({
                id: card.id,
                content: card.label,
              }))}
              activeTab={activeCard}
              onTabClick={handleNavigatorTabClick}
              pauseActive={userPaused}
              togglePause={togglePause}
              onMouseEnterCb={() => setInteractionPaused(true)}
              onMouseLeaveCb={() => setInteractionPaused(false)}
            />
          </div>
        </div>
      </ComponentWrapper>
    );
  }
);

View.displayName = 'CarouselHero';
