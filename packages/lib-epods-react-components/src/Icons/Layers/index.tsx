import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Layers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 342c-128.024 99.309-255.626 199.040-384 298l384 298 384-298c-128.375-98.958-255.974-198.693-384-298zM512 232l314 246 70-54-384-298-384 298 70 54z"
        />
      </SvgIcon>
    );
  })
);

export const Layers = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Layers'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 342c-128.024 99.309-255.626 199.040-384 298l384 298 384-298c-128.375-98.958-255.974-198.693-384-298zM512 232l314 246 70-54-384-298-384 298 70 54z"
        />
      </SvgIcon>
    );
  })
);
