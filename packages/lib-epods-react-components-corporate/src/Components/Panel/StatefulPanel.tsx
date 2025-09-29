import { StatefulPanel as BaseStatefulPanel } from '@epo/epods-react-components/lib/Components/Panel';
import { mergeOverrides } from 'baseui';
import React, { useState } from 'react';
import { panelOverrides } from './overrides';
import { renderTitle } from './styles';
import { CorporateStatefulPanelProps } from './types';

export const StatefulPanel = ({
  title,
  expanded,
  onClick,
  onKeyDown,
  children,
  rounded = 'rounded',
  onChange,
  hideSectionBorder = false,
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
      initialState={{ expanded: !!expanded }}
      hideShadow
      overrides={
        props.overrides
          ? mergeOverrides(panelOverrides(isExpanded, hideSectionBorder), props.overrides)
          : panelOverrides(isExpanded, hideSectionBorder)
      }
      onChange={handlePanelChange}
      title={renderTitle(headerIcon, title)}
      chevronPlacement="right"
      rounded={rounded}
    >
      {children}
    </BaseStatefulPanel>
  );
};
