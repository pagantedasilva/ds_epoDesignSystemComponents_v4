import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SimCard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 384v170h-86v-170h86zM554 470v84h-84v-84h84zM554 214v170h-84v-170h84zM384 384v170h-86v-170h86zM726 214v84h-86v-84h86zM384 214v84h-86v-84h86zM852 854l2-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84v512l256 256h342c46 0 84-38 84-84z"
        />
      </SvgIcon>
    );
  })
);

export const SimCard = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SimCard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 384v170h-86v-170h86zM554 470v84h-84v-84h84zM554 214v170h-84v-170h84zM384 384v170h-86v-170h86zM726 214v84h-86v-84h86zM384 214v84h-86v-84h86zM852 854l2-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84v512l256 256h342c46 0 84-38 84-84z"
        />
      </SvgIcon>
    );
  })
);
