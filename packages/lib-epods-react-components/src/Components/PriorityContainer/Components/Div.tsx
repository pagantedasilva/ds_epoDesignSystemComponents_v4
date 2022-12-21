import React from 'react';
import { DivElement } from '../types';

export const Div = React.forwardRef<HTMLDivElement, DivElement>(
    (props, ref) => (
        <div ref={ref} {...props} className={props.className} />
    ),
);