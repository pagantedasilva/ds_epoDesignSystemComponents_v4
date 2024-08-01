import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SubdirectoryArrowLeft'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 640l60-60-154-154h392v428h86v-512h-478l154-154-60-60-256 256z"
        />
      </SvgIcon>
    );
  })
);

export const SubdirectoryArrowLeft = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SubdirectoryArrowLeft'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M470 640l60-60-154-154h392v428h86v-512h-478l154-154-60-60-256 256z"
        />
      </SvgIcon>
    );
  })
);
