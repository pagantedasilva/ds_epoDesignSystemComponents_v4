import React from 'react';
import { CookieLayerProps } from './types';

import { CookieLayerContainer } from './cookieLayerSubcomponents';
import { cookieLayerContainer, cookieLayerContainerWrapper } from './styles';
export { CookieLayerContainer };

import { useStyletron } from '@epo/epods-react-components';

export type ScratchComponentProps = {
  children?: React.ReactNode;
} & React.ComponentPropsWithRef<'span'>;

export const CookieLayer = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children, ...rest } = props;

  const [useCss] = useStyletron();

  return (
    <div className={useCss(cookieLayerContainerWrapper)} ref={ref}>
      <div className={useCss(cookieLayerContainer)}>
        {children}
        </div>
    </div>
  );
});
