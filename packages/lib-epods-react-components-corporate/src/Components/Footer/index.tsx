import React from 'react';
import { FooterSubcomponentsProps } from './types';
import * as meta from '../../meta-data.json';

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

export const Footer = React.forwardRef<HTMLDivElement, FooterSubcomponentsProps>((props, ref) => {
  const { children, ...rest } = props;

  return (
    <footer data-epo={`epo-footer-${meta.version}`} {...{ part: `epo-footer-${meta.version}` }} ref={ref} {...rest}>
      {children}
    </footer>
  );
});
