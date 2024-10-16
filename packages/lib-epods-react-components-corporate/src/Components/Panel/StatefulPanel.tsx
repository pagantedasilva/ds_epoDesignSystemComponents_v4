import { StatefulPanel as BaseStatefulPanel } from '@epo/epods-react-components/lib/Components/Panel';
import { mergeOverrides } from 'baseui';
import React, { useState } from 'react';
import { panelOverrides } from './overrides';
import { renderTitle } from './styles';
import { CorporateStatefulPanelProps } from './types';

import { Overrides } from 'baseui/overrides';

export const StatefulPanel = ({
  title,
  expanded,
  onClick,
  onKeyDown,
  children,
  rounded = 'rounded',
  chevronPlacement = 'right',
  theme = 'default',
  onChange,
  headerIcon,
  ...props
}: CorporateStatefulPanelProps) => {
  const [isExpanded, setIsExpanded] = useState(expanded);

  const handlePanelChange = (props: { expanded: boolean }) => {
    onChange?.(props);
    setIsExpanded(props.expanded);
  };

  return (
    <BaseStatefulPanel
      {...props}
      initialState={{expanded: !!expanded}}
      hideShadow
      overrides={
        props.overrides
          ? mergeOverrides(panelOverrides(isExpanded, theme, props), props.overrides as Overrides<any>)
          : panelOverrides(isExpanded, theme, props)
      }
      onChange={handlePanelChange}
      title={renderTitle(headerIcon, title)}
      chevronPlacement={chevronPlacement}
      rounded={rounded}
    >
      {children}
    </BaseStatefulPanel>
  );
};
