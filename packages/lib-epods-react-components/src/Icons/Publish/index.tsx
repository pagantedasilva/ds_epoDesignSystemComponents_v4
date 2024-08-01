import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Publish'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 426l298 300 298-300h-170v-256h-256v256h-170zM214 854h596v-86h-596v86z"
        />
      </SvgIcon>
    );
  })
);

export const Publish = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Publish'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 426l298 300 298-300h-170v-256h-256v256h-170zM214 854h596v-86h-596v86z"
        />
      </SvgIcon>
    );
  })
);
