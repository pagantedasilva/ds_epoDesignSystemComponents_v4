import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AttachFile'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 768h64v-490c0-130-104-236-234-236s-236 106-236 236v532c0 94 78 172 172 172s170-78 170-172v-448c0-58-48-106-106-106s-108 48-108 106v406h64v-406c0-24 20-42 44-42s42 18 42 42v448c0 58-48 108-106 108s-108-50-108-108v-532c0-94 78-172 172-172s170 78 170 172v490z"
        />
      </SvgIcon>
    );
  })
);

export const AttachFile = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AttachFile'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M704 768h64v-490c0-130-104-236-234-236s-236 106-236 236v532c0 94 78 172 172 172s170-78 170-172v-448c0-58-48-106-106-106s-108 48-108 106v406h64v-406c0-24 20-42 44-42s42 18 42 42v448c0 58-48 108-106 108s-108-50-108-108v-532c0-94 78-172 172-172s170 78 170 172v490z"
        />
      </SvgIcon>
    );
  })
);
