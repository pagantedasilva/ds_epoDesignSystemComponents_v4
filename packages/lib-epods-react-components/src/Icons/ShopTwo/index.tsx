import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShopTwo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 384l234 170-234 128v-298zM512 896v-86h170v86h-170zM768 810h214v-468c0-48-38-86-86-86h-598c-48 0-84 38-84 86v468h212v86c0 48 38 86 86 86h170c48 0 86-38 86-86v-86zM128 640v-470h682c0-48-36-84-84-84h-598c-48 0-86 36-86 84v470h86z"
        />
      </SvgIcon>
    );
  })
);

export const ShopTwo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ShopTwo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 384l234 170-234 128v-298zM512 896v-86h170v86h-170zM768 810h214v-468c0-48-38-86-86-86h-598c-48 0-84 38-84 86v468h212v86c0 48 38 86 86 86h170c48 0 86-38 86-86v-86zM128 640v-470h682c0-48-36-84-84-84h-598c-48 0-86 36-86 84v470h86z"
        />
      </SvgIcon>
    );
  })
);
