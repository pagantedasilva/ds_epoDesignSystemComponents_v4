import React from 'react';
import { CookieLayerProps } from './types';

import { CookieLayerContainer } from './cookieLayerSubcomponents';
export { CookieLayerContainer };

export type ScratchComponentProps = {
  children?: React.ReactNode;
} & React.ComponentPropsWithRef<'span'>;

export const CookieLayer = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children, ...rest } = props;

  return <div ref={ref}>{children}</div>;
});
