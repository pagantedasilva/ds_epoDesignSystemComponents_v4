import React from 'react';
import { StyleObject } from 'styletron-react';
import { CookieLayerProps } from './types';
import { useStyletron } from '@epo/epods-react-components';

export const generateSubcomponent = (className: StyleObject) => {
    return React.forwardRef<HTMLDivElement, CookieLayerProps>((props, ref) => {
        const { children } = props;
        const [css] = useStyletron();
        return (
            <div ref={ref} className={css(className)}>
                {children}
            </div>
        );
    });
  };