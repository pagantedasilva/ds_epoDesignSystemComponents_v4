import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Memory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298v428h-428v-428h428zM896 554h-86v-84h86v-86h-86v-86c0-46-38-84-84-84h-86v-86h-86v86h-84v-86h-86v86h-86c-46 0-84 38-84 84v86h-86v86h86v84h-86v86h86v86c0 46 38 84 84 84h86v86h86v-86h84v86h86v-86h86c46 0 84-38 84-84v-86h86v-86zM554 470v84h-84v-84h84zM640 640v-256h-256v256h256z"
        />
      </SvgIcon>
    );
  })
);

export const Memory = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Memory'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 298v428h-428v-428h428zM896 554h-86v-84h86v-86h-86v-86c0-46-38-84-84-84h-86v-86h-86v86h-84v-86h-86v86h-86c-46 0-84 38-84 84v86h-86v86h86v84h-86v86h86v86c0 46 38 84 84 84h86v86h86v-86h84v86h86v-86h86c46 0 84-38 84-84v-86h86v-86zM554 470v84h-84v-84h84zM640 640v-256h-256v256h256z"
        />
      </SvgIcon>
    );
  })
);
