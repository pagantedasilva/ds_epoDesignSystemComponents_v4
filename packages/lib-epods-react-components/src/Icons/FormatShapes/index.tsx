import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatShapes'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M456 480h112l-56 164zM586 426h-150l-30-84h-70l146 384h60l144-384h-68zM810 810h86v86h-86v-86zM896 128v86h-86v-86h86zM726 214v84h84v428h-84v84h-428v-84h-84v-428h84v-84h428zM214 128v86h-86v-86h86zM128 896v-86h86v86h-86zM982 726h-86v-428h86v-256h-256v86h-428v-86h-256v256h86v428h-86v256h256v-86h428v86h256v-256z"
        />
      </SvgIcon>
    );
  })
);

export const FormatShapes = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatShapes'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M456 480h112l-56 164zM586 426h-150l-30-84h-70l146 384h60l144-384h-68zM810 810h86v86h-86v-86zM896 128v86h-86v-86h86zM726 214v84h84v428h-84v84h-428v-84h-84v-428h84v-84h428zM214 128v86h-86v-86h86zM128 896v-86h86v86h-86zM982 726h-86v-428h86v-256h-256v86h-428v-86h-256v256h86v428h-86v256h256v-86h428v86h256v-256z"
        />
      </SvgIcon>
    );
  })
);
