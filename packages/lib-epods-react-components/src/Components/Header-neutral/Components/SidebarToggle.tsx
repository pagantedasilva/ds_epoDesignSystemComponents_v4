import React, { useState } from 'react';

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
  sidebarToggleClassName = '',
  sidebarState = false,
  sidebarTooltipButton = {
    open: 'Collapse sidebar',
    closed: 'Expand sidebar'
  }
}) => {
  const [css]: any = useStyletron();
  const classname =
    ' d-flex align-items-center justify-content-center' +
    (sidebarToggleClassName.length > 0 ? ' ' + sidebarToggleClassName : '');

  const [isSidebarOpen, setIsSidebarOpen] = useState(sidebarState);

  return (
    <Tooltip content={isSidebarOpen ? sidebarTooltipButton.open : sidebarTooltipButton.closed} placement={PLACEMENT.bottomLeft}>
      <Button
        className={
          css({
            ...iconWrapperStyle(size),
          }) + classname
        }
        aria-label={isSidebarOpen ? sidebarTooltipButton.open : sidebarTooltipButton.closed}
        aria-expanded={isSidebarOpen}
        aria-hidden={isSidebarOpen}
        onClick={(event) => {
          if (onClickSidebarToggle) {
            setIsSidebarOpen(!isSidebarOpen)
            onClickSidebarToggle(event);
          }
        }}
        tabIndex={0}
        id="ds-header-hamburger-menu-button"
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
        endEnhancer={() => <MIcon icon="menu" size="var(--epods--icon-medium)" title="menu icon" className={classname} />}
      />
    </Tooltip>
  );
};

export default SidebarToggle;
