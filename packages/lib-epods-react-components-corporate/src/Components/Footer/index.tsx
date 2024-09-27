import React from 'react';
import { FooterProps } from './types';

import {
  PreFooterContainer,
  ExpandableColumn,
  ExpandableColumnItem,
  HeadingsSecondColumn,
  HeadingsSecondColumnItem,
  SoMeCombosColumn,
  SoMeCombo,
  FooterContainer,
  FooterContainerItem,
} from './footerSubcomponents';

export {
  PreFooterContainer,
  ExpandableColumn,
  ExpandableColumnItem,
  HeadingsSecondColumn,
  HeadingsSecondColumnItem,
  SoMeCombosColumn,
  SoMeCombo,
  FooterContainer,
  FooterContainerItem,
};

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { children, ...rest } = props;

  return <footer ref={ref}>{children}</footer>;
});
