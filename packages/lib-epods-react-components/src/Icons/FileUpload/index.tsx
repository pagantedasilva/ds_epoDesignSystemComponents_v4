import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileUpload'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 256h596v-86h-596v86zM384 342v256h-170l298 298 298-298h-170v-256h-256z"
        />
      </SvgIcon>
    );
  })
);

export const FileUpload = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FileUpload'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 256h596v-86h-596v86zM384 342v256h-170l298 298 298-298h-170v-256h-256z"
        />
      </SvgIcon>
    );
  })
);
