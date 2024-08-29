import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DfrLogo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.667 896.002v-285.867l46.932 15.528v-227.325l-46.932 15.531v-285.871h128l-0.016 0.128c1.536-0.085 3.082-0.124 4.638-0.124h464.352c47.326 0 85.692 38.362 85.692 85.687v596.622c0 47.325-38.366 85.69-85.692 85.69l-464.352-0.062c-1.556 0-3.102 0.082-4.637 0l-127.985 0.062zM302.927 810.669h465.069v-597.333h-465.069v597.333zM682.667 597.335h-294.401v128h294.401v-128z"
        />
      </SvgIcon>
    );
  })
);

export const DfrLogo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DfrLogo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M170.667 896.002v-285.867l46.932 15.528v-227.325l-46.932 15.531v-285.871h128l-0.016 0.128c1.536-0.085 3.082-0.124 4.638-0.124h464.352c47.326 0 85.692 38.362 85.692 85.687v596.622c0 47.325-38.366 85.69-85.692 85.69l-464.352-0.062c-1.556 0-3.102 0.082-4.637 0l-127.985 0.062zM302.927 810.669h465.069v-597.333h-465.069v597.333zM682.667 597.335h-294.401v128h294.401v-128z"
        />
      </SvgIcon>
    );
  })
);
