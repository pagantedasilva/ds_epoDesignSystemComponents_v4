import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileDownload'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 256h596v-86h-596v86zM810 640l-298-298-298 298h170v256h256v-256h170z"
        />
      </SvgIcon>
    );
  })
);

export const FileDownload = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileDownload'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 256h596v-86h-596v86zM810 640l-298-298-298 298h170v256h256v-256h170z"
        />
      </SvgIcon>
    );
  })
);
