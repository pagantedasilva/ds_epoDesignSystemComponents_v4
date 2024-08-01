import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Bullhorn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 682.667h-341.333c-46.933 0-85.333-38.4-85.333-85.333v-170.667c0-46.933 38.4-85.333 85.333-85.333h42.667v-170.667c0-23.467 19.2-42.667 42.667-42.667h85.333c23.467 0 42.667 19.2 42.667 42.667v170.667h128l213.333-170.667v682.667l-213.333-170.667zM917.333 512c0-72.96-40.96-139.093-106.667-170.667v341.333c65.28-32 106.667-98.133 106.667-170.667z"
        />
      </SvgIcon>
    );
  })
);

export const Bullhorn = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Bullhorn'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 682.667h-341.333c-46.933 0-85.333-38.4-85.333-85.333v-170.667c0-46.933 38.4-85.333 85.333-85.333h42.667v-170.667c0-23.467 19.2-42.667 42.667-42.667h85.333c23.467 0 42.667 19.2 42.667 42.667v170.667h128l213.333-170.667v682.667l-213.333-170.667zM917.333 512c0-72.96-40.96-139.093-106.667-170.667v341.333c65.28-32 106.667-98.133 106.667-170.667z"
        />
      </SvgIcon>
    );
  })
);
