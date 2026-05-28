import React, { forwardRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { activeCardStyles, activeCardContainerStyles, inactiveSlidePreloadStyles } from '../styles';
import { CarouselHeroBaseProps, ANIMATION_CONFIG } from '../types';

const variants = {
  enter: {
    opacity: 0,
  },
  center: {
    opacity: 1,
  },
  exit: {
    opacity: 0,
  },
};

const ANIMATION_TRANSITION = 'easeInOut';

const ANIMATE_PRESENCE_MODE = 'sync';

/*
 * CarouselHeroBase - child component of the CarouselHero
 * Handle carousel cards with framer motion cross-fade transitions
 * https://motion.dev/docs/react
 **/

export const CarouselHeroBase = forwardRef<HTMLDivElement, CarouselHeroBaseProps>(
  ({ cards = [], activeCard = 0, animationDuration }: CarouselHeroBaseProps, ref) => {
    if (!cards.length) return null;

    const ActiveCard = cards[activeCard]?.src;

    return (
      <div ref={ref} style={activeCardContainerStyles}>
        <div
          aria-hidden
          data-testid="epo-carousel-hero-preload"
          style={inactiveSlidePreloadStyles}
          // @ts-expect-error
          // HTML `inert` (not on React 18 div typings)
          // removes preload subtree from tab order.
          inert=""
        >
          {cards.map((card, index) =>
            index === activeCard ? null : (
              <div key={`carousel-hero-preload-${card.id}`}>
                <card.src />
              </div>
            )
          )}
        </div>

        <AnimatePresence initial={false} mode={ANIMATE_PRESENCE_MODE}>
          <motion.div
            key={activeCard}
            style={activeCardStyles}
            variants={variants}
            initial={ANIMATION_CONFIG.ENTER}
            animate={ANIMATION_CONFIG.CENTER}
            exit={ANIMATION_CONFIG.EXIT}
            transition={{
              opacity: { duration: animationDuration, ease: ANIMATION_TRANSITION },
            }}
          >
            {ActiveCard && <ActiveCard />}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }
);
