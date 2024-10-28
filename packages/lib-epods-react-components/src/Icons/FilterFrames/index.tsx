import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterFrames'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682h-512v-426h512zM854 170v598h-192l-148 150-150-150h-194v-598h684zM854 854c46 0 84-40 84-86v-598c0-46-38-84-84-84h-684c-46 0-84 38-84 84v598c0 46 38 86 84 86h172l170 170 170-170h172z"
        />
      </SvgIcon>
    );
  })
);

export const FilterFrames = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterFrames'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682h-512v-426h512zM854 170v598h-192l-148 150-150-150h-194v-598h684zM854 854c46 0 84-40 84-86v-598c0-46-38-84-84-84h-684c-46 0-84 38-84 84v598c0 46 38 86 84 86h172l170 170 170-170h172z"
        />
      </SvgIcon>
    );
  })
);
