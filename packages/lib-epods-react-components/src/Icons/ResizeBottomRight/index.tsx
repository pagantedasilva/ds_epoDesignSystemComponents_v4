import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ResizeBottomRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 85.333h-85.333v85.333h85.333v-85.333zM938.667 256h-85.333v85.333h85.333v-85.333zM768 85.333h-85.333v85.333h85.333v-85.333zM768 256h-85.333v85.333h85.333v-85.333zM597.333 85.333h-85.333v85.333h85.333v-85.333zM938.667 426.667h-85.333v85.333h85.333v-85.333z"
        />
      </SvgIcon>
    );
  })
);

export const ResizeBottomRight = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ResizeBottomRight'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938.667 85.333h-85.333v85.333h85.333v-85.333zM938.667 256h-85.333v85.333h85.333v-85.333zM768 85.333h-85.333v85.333h85.333v-85.333zM768 256h-85.333v85.333h85.333v-85.333zM597.333 85.333h-85.333v85.333h85.333v-85.333zM938.667 426.667h-85.333v85.333h85.333v-85.333z"
        />
      </SvgIcon>
    );
  })
);
