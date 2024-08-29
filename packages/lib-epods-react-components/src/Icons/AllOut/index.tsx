import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AllOut'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M686 340c90 90 90 240 0 330s-240 90-330 0-90-240 0-330 240-90 330 0zM732 716c116-116 116-306 0-422s-306-116-422 0-116 306 0 422 306 116 422 0zM180 676v170h170zM350 164h-170v170zM862 334v-170h-170zM692 846h170v-170z"
        />
      </SvgIcon>
    );
  })
);

export const AllOut = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AllOut'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M686 340c90 90 90 240 0 330s-240 90-330 0-90-240 0-330 240-90 330 0zM732 716c116-116 116-306 0-422s-306-116-422 0-116 306 0 422 306 116 422 0zM180 676v170h170zM350 164h-170v170zM862 334v-170h-170zM692 846h170v-170z"
        />
      </SvgIcon>
    );
  })
);
