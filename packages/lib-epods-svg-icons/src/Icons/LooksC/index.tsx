import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LooksC'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 576v64c0 48-38 86-84 86h-172v-86h172v-86h-86v-84h86v-86h-172v-86h172c46 0 84 38 84 86v64c0 36-28 64-64 64 36 0 64 28 64 64zM812 896c46 0 84-40 84-86v-596c0-46-38-86-84-86h-598c-46 0-86 40-86 86v596c0 46 40 86 86 86h598z"
        />
      </SvgIcon>
    );
  })
);

export const LooksC = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LooksC'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 576v64c0 48-38 86-84 86h-172v-86h172v-86h-86v-84h86v-86h-172v-86h172c46 0 84 38 84 86v64c0 36-28 64-64 64 36 0 64 28 64 64zM812 896c46 0 84-40 84-86v-596c0-46-38-86-84-86h-598c-46 0-86 40-86 86v596c0 46 40 86 86 86h598z"
        />
      </SvgIcon>
    );
  })
);
