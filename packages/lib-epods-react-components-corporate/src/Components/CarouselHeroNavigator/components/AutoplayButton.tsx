import React from 'react';
import { AutoplayButtonProps, AUTOPLAY_BUTTON_CONFIG, AUTOPLAY_BUTTON_ARIA_LABEL } from '../types';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { autoplayButtonContainerStyles, autoplayButtonCircleStyles } from '../styles';

/**
 * Child component of the <CarouselHeroNavigator/>
 * Describes the autoplay/resume autoplay button
 **/

export const AutoplayButton = ({ isPaused, onToggle, css }: AutoplayButtonProps) => {
  const icon = isPaused ? AUTOPLAY_BUTTON_CONFIG.ICON_PLAY : AUTOPLAY_BUTTON_CONFIG.ICON_PAUSE;
  const ariaLabel = isPaused ? AUTOPLAY_BUTTON_ARIA_LABEL.START : AUTOPLAY_BUTTON_ARIA_LABEL.STOP;

  return (
    <button
      data-carousel-autoplay
      className={`d-flex align-items-center justify-content-center ${css(autoplayButtonContainerStyles)}`}
      onClick={onToggle}
      aria-label={ariaLabel}
    >
      <div className={`d-flex align-items-center justify-content-center ${css(autoplayButtonCircleStyles)}`}>
        <MIcon aria-hidden icon={icon} size={AUTOPLAY_BUTTON_CONFIG.ICON_SIZE} />
      </div>
    </button>
  );
};
