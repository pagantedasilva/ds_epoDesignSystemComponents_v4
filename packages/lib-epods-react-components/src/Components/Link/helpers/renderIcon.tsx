import React from 'react';
import { RenderIconParams, ICON_POSITION } from '../types';
import { MIcon } from '../../Icon';

/**
 * Function renders icon before | after link text with appropriate styles
 * @param {RenderIconParams} props
 * @returns {React.ReactNode}
 **/

export const renderIcon = ({
  icon,
  position,
  size,
  props,
  iconStylesProp,
  css,
  iconBeforeStyles,
  iconAfterStyles,
  iconStyles,
}: RenderIconParams): React.ReactNode => {
  if (!icon) return null;

  if (typeof icon === 'string') {
    const positionStyles = position === ICON_POSITION.BEFORE ? iconBeforeStyles(props) : iconAfterStyles(props);

    return (
      <MIcon
        icon={icon}
        size={size}
        className={css({
          ...positionStyles,
          ...iconStyles(props, iconStylesProp),
        })}
        aria-hidden="true"
        focusable={false}
      />
    );
  }

  return icon;
};
