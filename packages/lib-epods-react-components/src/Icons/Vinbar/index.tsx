import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Vinbar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 128v768h172v-768h-172zM512 554h-86v342h86v-342zM512 128h-86v342h86v-342zM854 810h-86v86h86v-86zM854 640h-86v86h86v-86zM854 470h-86v84h86v-84zM854 298h-86v86h86v-86zM854 128h-86v86h86v-86zM682 682h-84v214h84v-214zM682 406h-84v212h84v-212zM682 128h-84v214h84v-214z"
        />
      </SvgIcon>
    );
  })
);

export const Vinbar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Vinbar'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170 128v768h172v-768h-172zM512 554h-86v342h86v-342zM512 128h-86v342h86v-342zM854 810h-86v86h86v-86zM854 640h-86v86h86v-86zM854 470h-86v84h86v-84zM854 298h-86v86h86v-86zM854 128h-86v86h86v-86zM682 682h-84v214h84v-214zM682 406h-84v212h84v-212zM682 128h-84v214h84v-214z"
        />
      </SvgIcon>
    );
  })
);
