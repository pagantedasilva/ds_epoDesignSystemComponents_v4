import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EventDate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 171.334v468h-596v-468h596zM682 939.334h86v-86h42q34 0 60-26t26-60v-596q0-34-26-60t-60-26h-596q-36 0-61 25t-25 61v596q0 34 25 60t61 26h42v86h86v-86h340v86zM726 469.334v-214h-214v214h214z"
        />
      </SvgIcon>
    );
  })
);

export const EventDate = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'EventDate'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 171.334v468h-596v-468h596zM682 939.334h86v-86h42q34 0 60-26t26-60v-596q0-34-26-60t-60-26h-596q-36 0-61 25t-25 61v596q0 34 25 60t61 26h42v86h86v-86h340v86zM726 469.334v-214h-214v214h214z"
        />
      </SvgIcon>
    );
  })
);
