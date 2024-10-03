import { useStyletron } from '@epo/epods-react-components';
import React from 'react';
import { CookieLayerProps } from './types';
import { Button } from '../Button';
import { Link } from '@epo/epods-react-components/src/Components/Link';
import { cookieLayerContainer, cookieLayerContainerWrapper } from './styles';

export const CookieLayerContainer = React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
  const { children } = props;
  const [useCss] = useStyletron();
  return (
    <div ref={ref} className={useCss(cookieLayerContainerWrapper)}>
      <div className={useCss(cookieLayerContainer)}>
        ...
        </div>
    </div>
  );
});
