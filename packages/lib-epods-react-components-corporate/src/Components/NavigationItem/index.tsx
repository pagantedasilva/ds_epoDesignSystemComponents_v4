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
import { CorporateBadge, CorporateBadgeNotification } from '../CorporateBadge';
import { NavigationItemProps } from './types';
import { Tooltip } from '../Tooltip';

export const NavigationItem = React.forwardRef<HTMLButtonElement, NavigationItemProps>((props, ref) => {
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
    isCard,
    ...rest
  } = props;

  const [useCss] = useStyletron();

  const navigationContent = (
    <button
      className={useCss(navigationItemWrapperStyles(isExpanded, isActive, theme, isCard))}
      {...rest}
      aria-label={typeof children === 'string' ? children : undefined}
      aria-current={isActive}
      aria-expanded={isExpanded}
      onClick={() => handleClick(item)}
      ref={ref}
    >
      <div className={useCss(!isCard ? navigationItemStyles : navigationCardStyles)}>
        {icon && (badge === '' || badge == undefined) && (
          <MIcon icon={icon} size="var(--epods--icon-small)" color="--epods--color-corporate-neutral-white" />
        )}
        {icon && badge !== '' && badge !== undefined && (
          <CorporateBadgeNotification theme={'error'} hideNotification={isExpanded}>
            <MIcon icon={icon} size="var(--epods--icon-small)" color="--epods--color-corporate-neutral-white" />
          </CorporateBadgeNotification>
        )}
        {isCard && <div className={`${useCss(navigationItemTextStyles(isExpanded))}`}>{children}</div>}
        {!isCard && <div className={`text-ellipsis-1 ${useCss(navigationItemTextStyles(isExpanded))}`}>{children}</div>}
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
    </button>
  );


  return (
    <Tooltip content={isExpanded ? null : children} placement="right">
      {navigationContent}
    </Tooltip>
  );
});
