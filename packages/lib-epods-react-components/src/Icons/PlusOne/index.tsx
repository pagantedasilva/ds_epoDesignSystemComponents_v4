import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlusOne'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 764l192 46v-554h-84v452l-108-22v78zM426 682v-170h172v-86h-172v-170h-84v170h-172v86h172v170h84z"
        />
      </SvgIcon>
    );
  })
);

export const PlusOne = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PlusOne'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M618 764l192 46v-554h-84v452l-108-22v78zM426 682v-170h172v-86h-172v-170h-84v170h-172v86h172v170h84z"
        />
      </SvgIcon>
    );
  })
);
