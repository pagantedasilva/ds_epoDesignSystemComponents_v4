import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalConvenienceStore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 512v214h-42v-86h-42v86h-44v-128h86v-86h42zM470 598v128h-128v-44h84v-42h-84v-128h128v42h-86v44h86zM810 726h128v-556h-340v172h-172v-172h-340v556h128v128h596v-128z"
        />
      </SvgIcon>
    );
  })
);

export const LocalConvenienceStore = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalConvenienceStore'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 512v214h-42v-86h-42v86h-44v-128h86v-86h42zM470 598v128h-128v-44h84v-42h-84v-128h128v42h-86v44h86zM810 726h128v-556h-340v172h-172v-172h-340v556h128v128h596v-128z"
        />
      </SvgIcon>
    );
  })
);
