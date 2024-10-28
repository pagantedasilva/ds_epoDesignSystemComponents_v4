import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PollOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 298.667h-85.333v298.667h85.333v-298.667zM554.667 298.667h-85.333v426.667h85.333v-426.667zM725.333 298.667h-85.333v170.667h85.333v-170.667zM832 209.067h-640v601.6h640v-601.6zM832 896h-640c-46.933 0-85.333-38.4-85.333-85.333v-597.333c0-46.933 38.4-85.333 85.333-85.333h640c46.933 0 85.333 38.4 85.333 85.333v597.333c0 46.933-38.4 85.333-85.333 85.333z"
        />
      </SvgIcon>
    );
  })
);

export const PollOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PollOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M384 298.667h-85.333v298.667h85.333v-298.667zM554.667 298.667h-85.333v426.667h85.333v-426.667zM725.333 298.667h-85.333v170.667h85.333v-170.667zM832 209.067h-640v601.6h640v-601.6zM832 896h-640c-46.933 0-85.333-38.4-85.333-85.333v-597.333c0-46.933 38.4-85.333 85.333-85.333h640c46.933 0 85.333 38.4 85.333 85.333v597.333c0 46.933-38.4 85.333-85.333 85.333z"
        />
      </SvgIcon>
    );
  })
);
