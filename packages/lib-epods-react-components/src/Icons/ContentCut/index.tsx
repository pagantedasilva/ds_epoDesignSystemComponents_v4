import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContentCut'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896h128v-42l-298-300-86 86zM512 490c12 0 22 10 22 22s-10 22-22 22-22-10-22-22 10-22 22-22zM256 170c46 0 86 38 86 86s-40 86-86 86-86-38-86-86 40-86 86-86zM256 682c46 0 86 38 86 86s-40 86-86 86-86-38-86-86 40-86 86-86zM412 698l526-528v-42h-128l-298 298-100-100c10-22 14-44 14-70 0-94-76-170-170-170s-170 76-170 170 76 170 170 170c26 0 48-4 70-14l100 100-100 100c-22-10-44-14-70-14-94 0-170 76-170 170s76 170 170 170 170-76 170-170c0-26-4-48-14-70z"
        />
      </SvgIcon>
    );
  })
);

export const ContentCut = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContentCut'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 896h128v-42l-298-300-86 86zM512 490c12 0 22 10 22 22s-10 22-22 22-22-10-22-22 10-22 22-22zM256 170c46 0 86 38 86 86s-40 86-86 86-86-38-86-86 40-86 86-86zM256 682c46 0 86 38 86 86s-40 86-86 86-86-38-86-86 40-86 86-86zM412 698l526-528v-42h-128l-298 298-100-100c10-22 14-44 14-70 0-94-76-170-170-170s-170 76-170 170 76 170 170 170c26 0 48-4 70-14l100 100-100 100c-22-10-44-14-70-14-94 0-170 76-170 170s76 170 170 170 170-76 170-170c0-26-4-48-14-70z"
        />
      </SvgIcon>
    );
  })
);
