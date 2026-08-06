import React from 'react';
import { TabProps } from '../../../Tab/types';
import { Tab } from '../../../Tab';
import { mergeOverrides } from 'baseui';
import { tabOverrides } from '../../overrides';

// Allows for default overrides for Tab component.
export const withDefaultTabOverrides = (children: React.ReactNode) =>
  React.Children.map(children, (child) => {
    if (React.isValidElement<TabProps>(child) && child.type === Tab) {
      return React.cloneElement(child, {
        ...child.props,
        overrides: mergeOverrides(tabOverrides, child.props.overrides),
      });
    }
    return child;
  });
