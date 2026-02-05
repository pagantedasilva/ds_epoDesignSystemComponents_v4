import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type HeaderProps = Omit<ISmartProps, 'css'>;

/**
 * @deprecated Use HeaderNeutral instead. This component will be removed in a future major version.
 */
export const Header = (props: HeaderProps) => {
  React.useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[Deprecated]: `Header` is deprecated. Use `HeaderNeutral` instead.');
    }
  }, []);

  return <View {...props} />;
};

export { EPOLogoBase64 } from './EPOLogo';
