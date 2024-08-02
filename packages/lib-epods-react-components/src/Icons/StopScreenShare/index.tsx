import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StopScreenShare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 384c40 56 90 88 156 104l-68 68c-50-48-74-108-88-172zM102 950l842-842-54-54-116 116h-774v86h170c-48 0-84 38-84 84v428c0 26 10 46 28 62l-66 66zM938 340c0-32-18-60-44-74l-236 236 68 64-172 158v-90c-8-2-14-2-22-4l-224 222h546c46 0 84-36 84-84v-428zM906 256h118v-86h-34z"
        />
      </SvgIcon>
    );
  })
);

export const StopScreenShare = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'StopScreenShare'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 384c40 56 90 88 156 104l-68 68c-50-48-74-108-88-172zM102 950l842-842-54-54-116 116h-774v86h170c-48 0-84 38-84 84v428c0 26 10 46 28 62l-66 66zM938 340c0-32-18-60-44-74l-236 236 68 64-172 158v-90c-8-2-14-2-22-4l-224 222h546c46 0 84-36 84-84v-428zM906 256h118v-86h-34z"
        />
      </SvgIcon>
    );
  })
);
