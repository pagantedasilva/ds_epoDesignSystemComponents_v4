import React from 'react';

import { FooterProps } from './types';

export const Footer = React.forwardRef<HTMLDivElement, FooterProps>((props, ref) => {
  const { footerVariant = 'minimal', children, ...rest } = props;

  return <>{children}</>;
});
