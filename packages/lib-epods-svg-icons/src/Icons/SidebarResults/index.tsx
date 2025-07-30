import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const SidebarResults = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SidebarResults'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M341.035 256v512h174.763c56.021 0 99.413-14.293 130.133-42.88 30.933-28.587 46.421-67.541 46.421-116.736 0-48.768-15.488-87.936-46.421-117.461-30.976-29.312-74.453-43.947-130.475-43.947h-86.528v-190.976h-87.893zM428.928 524.331h83.371c33.963 0 57.771 7.467 71.381 22.485 13.611 15.232 20.48 35.541 20.736 60.843 0 25.088-6.912 45.013-20.736 59.776-13.611 14.763-37.419 22.187-71.381 22.187h-83.371v-165.291zM618.837 256l-120.619 233.515 91.093 7.381 127.659-240.896h-98.133z"
        />
      </SvgIcon>
    );
  })
);
