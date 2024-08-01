import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Nature'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 336v-166h256v-84h-596v84h256v168c-142 24-250 146-250 294 0 166 134 300 300 300s298-134 298-300c0-154-116-278-264-296z"
        />
      </SvgIcon>
    );
  })
);

export const Nature = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Nature'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 336v-166h256v-84h-596v84h256v168c-142 24-250 146-250 294 0 166 134 300 300 300s298-134 298-300c0-154-116-278-264-296z"
        />
      </SvgIcon>
    );
  })
);
