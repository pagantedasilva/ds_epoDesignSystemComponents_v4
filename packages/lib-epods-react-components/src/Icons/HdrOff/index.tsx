import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HdrOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M106 918c270.848-271.818 543.632-541.7 816-812l-48-46-324 324h-144v146l-64 64v-210h-64v106h-86v-106h-64v256h64v-86h86v86h16l-234 234zM554 576h-16l-64 64h80c34 0 64-30 64-64v-82l-64 64v18zM746 576v-42h86v42h-86zM746 384h-16l-48 46v210h150c34 0 64-30 64-64v-42c0-26-16-52-38-60l38-90h-64l-38 86h-48v-86z"
        />
      </SvgIcon>
    );
  })
);

export const HdrOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HdrOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M106 918c270.848-271.818 543.632-541.7 816-812l-48-46-324 324h-144v146l-64 64v-210h-64v106h-86v-106h-64v256h64v-86h86v86h16l-234 234zM554 576h-16l-64 64h80c34 0 64-30 64-64v-82l-64 64v18zM746 576v-42h86v42h-86zM746 384h-16l-48 46v210h150c34 0 64-30 64-64v-42c0-26-16-52-38-60l38-90h-64l-38 86h-48v-86z"
        />
      </SvgIcon>
    );
  })
);
