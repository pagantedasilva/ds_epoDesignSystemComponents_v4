import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { useStyletron } from '../../Themes';
import {
  navigationItemWrapperStyles,
  navigationItemStyles,
  navigationItemTextStyles,
  navigationItemBadgeStyles,
  navigationCardStyles,
} from './styles';
import { Badge, BadgeNotification } from '../Badge';
import { NavigationItemProps } from './types';
import { Tooltip } from '../Tooltip';
import * as meta from '../../meta-data.json';

export const NavigationItem = React.forwardRef<HTMLButtonElement, NavigationItemProps>((props, ref) => {
  const { isExpanded, children, icon, badge, hasChevron, isActive, theme, handleClick, item, isCard, ...rest } = props;

  const [css] = useStyletron();

  const navigationContent = (
    <button
      className={css(navigationItemWrapperStyles(isActive, theme, isCard))}
      {...rest}
      aria-label={typeof children === 'string' ? children : undefined}
      aria-current={isActive}
      aria-expanded={isExpanded}
      onClick={() => handleClick?.(item)}
      ref={ref}
      data-epo={`epo-navigationitem-${meta.version}`}
      {...{ part: `epo-navigationitem-${meta.version}` }}
    >
      <div className={css(!isCard ? navigationItemStyles : navigationCardStyles)}>
        {icon && !badge && (
          <MIcon icon={icon} size="var(--epods--icon-small)" color="var(--epods--color-text-button)" />
        )}
        {icon && badge && (
          <BadgeNotification theme={'error'} hideNotification={isExpanded}>
            <MIcon icon={icon} size="var(--epods--icon-small)" color="var(--epods--color-text-button)" />
          </BadgeNotification>
        )}
        <div className={`${css(navigationItemTextStyles(isExpanded))} ${!isCard ? 'text-ellipsis-1' : ''}`}>
          {children}
        </div>
      </div>
      <div className="d-flex align-items-center">
        {isExpanded && badge && (
          <Badge theme={'error'} className={css(navigationItemBadgeStyles(isExpanded))}>
            {badge}
          </Badge>
        )}
        {hasChevron && isExpanded && (
          <MIcon icon="keyboard_arrow_right" size="var(--epods--icon-small)" color="var(--epods--color-text-button)" />
        )}
      </div>
    </button>
  );

  return (
    <Tooltip content={isExpanded ? null : children} placement="right">
      {navigationContent}
    </Tooltip>
  );
});
