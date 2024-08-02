import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NextWeek'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 234l170 172-170 170-44-42 128-128-128-128zM426 810v-84h172v84h-172zM598 896c46.645 0 84-38.997 84-86v-84h172c46 0 84-40 84-86v-470c0-46-38-84-84-84h-684c-46 0-84 38-84 84v470c0 46 38 86 84 86h172v84c0 46 38 86 84 86h172z"
        />
      </SvgIcon>
    );
  })
);

export const NextWeek = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NextWeek'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 234l170 172-170 170-44-42 128-128-128-128zM426 810v-84h172v84h-172zM598 896c46.645 0 84-38.997 84-86v-84h172c46 0 84-40 84-86v-470c0-46-38-84-84-84h-684c-46 0-84 38-84 84v470c0 46 38 86 84 86h172v84c0 46 38 86 84 86h172z"
        />
      </SvgIcon>
    );
  })
);
