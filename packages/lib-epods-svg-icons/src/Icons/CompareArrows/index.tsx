import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CompareArrows'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 470l-170 170 170 170v-128h298v-84h-298v-128zM384 426v128l170-170-170-170v128h-298v84h298z"
        />
      </SvgIcon>
    );
  })
);

export const CompareArrows = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CompareArrows'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M640 470l-170 170 170 170v-128h298v-84h-298v-128zM384 426v128l170-170-170-170v128h-298v84h298z"
        />
      </SvgIcon>
    );
  })
);
