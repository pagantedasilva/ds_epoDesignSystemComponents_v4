import React from 'react';
import { ChipTab, Tab } from '../../Tab';
import { ChipTabProps } from '../../Tab/types';
import { chipTabOverrides } from '../overrides';

export const Ctab = ({ child, index, rest, setActiveKey }) => {
  if (React.isValidElement<ChipTabProps>(child) && child.type === ChipTab) {
    const chipTabProps = child.props;

    return (
      <Tab
        key={child.key ?? index}
        title={chipTabProps.title}
        disabled={rest.disabled ?? chipTabProps.disabled}
        overrides={chipTabOverrides({ chipTabProps, setActiveKey })}
      >
        {chipTabProps.children}
      </Tab>
    );
  }

  return child;
};
