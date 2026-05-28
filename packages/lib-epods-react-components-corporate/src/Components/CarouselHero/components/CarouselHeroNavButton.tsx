import React from 'react';
import { Button } from '../../Button';
import { carouselHeroNavButtonStyles } from '../styles';
import {
  CarouselHeroNavButtonProps,
  DIRECTION,
  NAV_BUTTON_PROPS,
  ICON_BY_DIRECTION,
} from '../../CarouselHeroNavigator/types';
import { CAROUSEL_TYPE } from '../../Carousel/types';

/**
 * Child component of the CarouselHero
 * Describes the navigation buttons of the carousel (prev/next)
 */

export const CarouselHeroNavButton = ({
  direction,
  onClick,
  theme,
  css,
  navLayout,
  ...rest
}: CarouselHeroNavButtonProps) => {
  const themeColor = theme === CAROUSEL_TYPE.DEFAULT ? NAV_BUTTON_PROPS.THEME.PRIMARY : NAV_BUTTON_PROPS.THEME.INVERTED;

  const isPrev = direction === DIRECTION.PREV;

  const icon = ICON_BY_DIRECTION[direction];

  return (
    <Button
      {...rest}
      theme={themeColor}
      shape={NAV_BUTTON_PROPS.SHAPE}
      size={NAV_BUTTON_PROPS.SIZE}
      onClick={onClick}
      className={css(carouselHeroNavButtonStyles(isPrev, navLayout))}
      onlyIcon
      iconBefore={icon}
    />
  );
};
