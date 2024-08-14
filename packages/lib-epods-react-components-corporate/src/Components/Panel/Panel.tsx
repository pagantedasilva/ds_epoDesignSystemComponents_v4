import { Panel as BasePanel } from '@epo/epods-react-components/lib/Components/Panel';
import React from 'react';
import { panelOverrides } from './overrides';
import { renderTitle } from './styles';
import { PanelProps } from './types';

export const Panel = ({
  title,
  expanded,
  onClick,
  onKeyDown,
  children,
  chevronPlacement = 'right',
  rounded = 'rounded',
  theme = 'default',
  headerIcon,
  ...props
}: PanelProps & { subtitle?: string; children?: React.ReactNode }) => {
  return (
    <BasePanel
      {...props}
      hideShadow
      expanded={expanded}
      overrides={panelOverrides(expanded, theme, props)}
      title={renderTitle(headerIcon, title)}
      chevronPlacement={chevronPlacement}
      rounded={rounded}
    >
      {children}
    </BasePanel>
  );
};
