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

const forwardItem = (icon, isExpanded, children, badge, hasChevron) => {
  const [useCss] = useStyletron();

  return (
    <>
      <div className={useCss(navigationItemStyles)}>
        {icon && (badge === '' || badge == undefined) && (
          <MIcon icon={icon} size="var(--epods--icon-small)" color="--epods--color-corporate-neutral-white" />
        )}
        {icon && badge !== '' && badge !== undefined && (
          <CorporateBadgeNotification theme={'error'} hideNotification={isExpanded}>
            <MIcon icon={icon} size="var(--epods--icon-small)" color="--epods--color-corporate-neutral-white" />
          </CorporateBadgeNotification>
        )}
        {isExpanded && <div className={`text-ellipsis-1 ${useCss(navigationItemTextStyles)}`}>{children}</div>}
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
    </>
  );
};

export const NavigationItem = React.forwardRef<HTMLDivElement, NavigationItemProps>((props, ref) => {
  const { isExpanded, children, icon, badge, hasChevron, isActive, theme, ...rest } = props;

  const [useCss] = useStyletron();

  const navigationContent = (
    <div
      className={useCss(navigationItemWrapperStyles(isExpanded, isActive, theme))}
      tabIndex={0}
      {...rest}
      role="button"
      onClick={() => console.log('click')}
    >
      {forwardItem(icon, isExpanded, children, badge, hasChevron)}
    </div>
  );

  return <Tooltip content={isExpanded ? null : children} placement="right">
  {navigationContent}
</Tooltip>
});
