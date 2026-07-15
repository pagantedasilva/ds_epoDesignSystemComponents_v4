import React, { useState, useEffect } from 'react';

import { useStyletron } from '../../../Themes';

import { ISidebarToggle } from '../types';
import { iconWrapperStyle } from '../styles';
import { MIcon } from '../../Icon';
import { Button } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { PLACEMENT } from 'baseui/popover';

const SidebarToggle: React.FunctionComponent<ISidebarToggle> = ({
  size,
  onClickSidebarToggle,
  onTouchStartSidebarToggle,
  sidebarIconToggleClassName = '',
  sidebarButton,
  sidebarIsOpen = false,
}) => {
  const [css]: any = useStyletron();
  const classname =
    ' d-flex align-items-center justify-content-center' +
    (sidebarIconToggleClassName.length > 0 ? ' ' + sidebarIconToggleClassName : '');

  const [isSidebarOpen, setIsSidebarOpen] = useState(sidebarIsOpen);

  useEffect(() => {
    setIsSidebarOpen(sidebarIsOpen);
  }, [sidebarIsOpen]);

  const localSidebarButton = {
    tooltip: {
      open: sidebarButton?.tooltip?.open || 'Collapse sidebar',
      close: sidebarButton?.tooltip?.close || 'Expand sidebar',
    },
    icon: {
      open: sidebarButton?.icon?.open || 'menu',
      close: sidebarButton?.icon?.close || 'menu',
    },
  };

  const contentTooltip = isSidebarOpen ? localSidebarButton.tooltip.open : localSidebarButton.tooltip.close;
  const ariaLabel = isSidebarOpen ? localSidebarButton.tooltip.open : localSidebarButton.tooltip.close;
  const icon = isSidebarOpen ? localSidebarButton.icon.open : localSidebarButton.icon.close;

  return (
    <Tooltip content={contentTooltip} placement={PLACEMENT.bottomLeft}>
      <Button
        className={css({
          ...iconWrapperStyle(size),
        })}
        data-testid="header-sidebar-button"
        data-id="header-sidebar-button"
        aria-label={ariaLabel}
        aria-expanded={isSidebarOpen}
        onClick={(event) => {
          if (onClickSidebarToggle) {
            setIsSidebarOpen(!isSidebarOpen);
            onClickSidebarToggle(event);
          }
        }}
        onTouchStart={(event) => {
          if (onTouchStartSidebarToggle) {
            setIsSidebarOpen(!isSidebarOpen);
            onTouchStartSidebarToggle(event);
          }
        }}
        tabIndex={0}
        /**
         * Used only for header buttons. All the header buttons different width & height
         */
        overrides={{
          BaseButton: {
            style: () => ({
              ...iconWrapperStyle(size),
            }),
          },
        }}
        theme="tertiary-phantom"
        endEnhancer={<MIcon icon={icon} size="var(--epods--icon-medium)" className={classname} />}
      />
    </Tooltip>
  );
};

export default SidebarToggle;
