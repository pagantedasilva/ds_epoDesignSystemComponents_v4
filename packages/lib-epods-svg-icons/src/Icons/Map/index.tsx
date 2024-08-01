import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Map'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 214v506l-256 90v-506zM874 896c12 0 22-10 22-22v-644c0-10-8-18-16-20l-240-82-256 90-228-88-6-2c-12 0-22 10-22 22v644c0 10 8 18 16 20l240 82 256-90 228 88z"
        />
      </SvgIcon>
    );
  })
);

export const Map = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Map'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 214v506l-256 90v-506zM874 896c12 0 22-10 22-22v-644c0-10-8-18-16-20l-240-82-256 90-228-88-6-2c-12 0-22 10-22 22v644c0 10 8 18 16 20l240 82 256-90 228 88z"
        />
      </SvgIcon>
    );
  })
);
