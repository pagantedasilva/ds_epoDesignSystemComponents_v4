import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposureNegA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256h-84v454l-128-44v72l200 72h12v-554zM170 554h342v-84h-342v84z"
        />
      </SvgIcon>
    );
  })
);

export const ExposureNegA = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposureNegA'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256h-84v454l-128-44v72l200 72h12v-554zM170 554h342v-84h-342v84z"
        />
      </SvgIcon>
    );
  })
);
