import { Panel as BasePanel } from '@epo/epods-react-components/lib/Components/Panel';
import React from 'react';
import { mergeOverrides } from 'baseui';
import { panelOverrides } from './overrides';
import { renderTitle } from './styles';
import { PanelProps } from './types';

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(
  (
    {
      title,
      expanded,
      onClick,
      onKeyDown,
      children,
      chevronPlacement = 'right',
      rounded = 'rounded',
      hideSectionBorder = false,
      headerIcon,
      overrides,
      ...rest
    },
    ref
  ) => {
    return (
      <BasePanel
        {...rest}
        hideShadow
        expanded={expanded}
        overrides={
          overrides
            ? mergeOverrides(panelOverrides(expanded, hideSectionBorder), overrides)
            : panelOverrides(expanded, hideSectionBorder)
        }
        title={renderTitle(headerIcon, title)}
        chevronPlacement={chevronPlacement}
        rounded={rounded}
        ref={ref}
      >
        {children}
      </BasePanel>
    );
  }
);
