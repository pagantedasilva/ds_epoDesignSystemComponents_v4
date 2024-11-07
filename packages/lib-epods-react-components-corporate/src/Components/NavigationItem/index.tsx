import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { useStyletron } from '../../Themes';
import {
  navigationItemWrapperStyles,
  navigationItemStyles,
  navigationItemTextStyles,
  navigationItemBadgeStyles,
} from './styles';
import { CorporateBadge, CorporateBadgeNotification } from '../CorporateBadge';
import { NavigationItemProps } from './types';
import { Tooltip } from '../Tooltip';

export const NavigationItem = React.forwardRef<HTMLDivElement, NavigationItemProps>((props, ref) => {
  const {
    isExpanded,
    children,
    icon,
    badge,
    hasChevron,
    isActive,
    theme,
    handleClick,
    item,
    ...rest
  } = props;
  console.log('children', children);

  const [useCss] = useStyletron();

  const navigationContent = (
    <div
      className={useCss(navigationItemWrapperStyles(isExpanded, isActive, theme))}
      tabIndex={0}
      {...rest}
      role="button"
      aria-label={typeof children === 'string' ? children : undefined}
      aria-current={isActive}
      aria-expanded={isExpanded}
      onClick={() => handleClick(item)}
    >
      <div className={useCss(navigationItemStyles)}>
        {icon && (badge === '' || badge == undefined) && (
          <MIcon icon={icon} size="var(--epods--icon-small)" color="--epods--color-corporate-neutral-white" />
        )}
        {icon && badge !== '' && badge !== undefined && (
          <CorporateBadgeNotification theme={'error'} hideNotification={isExpanded}>
            <MIcon icon={icon} size="var(--epods--icon-small)" color="--epods--color-corporate-neutral-white" />
          </CorporateBadgeNotification>
        )}
        {<div className={`text-ellipsis-1 ${useCss(navigationItemTextStyles(isExpanded))}`}>{children}</div>}
      </div>
      <div className="d-flex align-items-center">
        {isExpanded && badge !== '' && badge !== undefined && (
          <CorporateBadge theme={'error'} className={useCss(navigationItemBadgeStyles(isExpanded))}>
            {badge}
          </CorporateBadge>
        )}
        {hasChevron && isExpanded && (
          <MIcon
            icon="keyboard_arrow_right"
            size="var(--epods--icon-small)"
            color="--epods--color-corporate-neutral-white"
          />
        )}
      </div>
    </div>
  );

  return (
    <Tooltip content={isExpanded ? null : children} placement="right">
      {navigationContent}
    </Tooltip>
  );
});
