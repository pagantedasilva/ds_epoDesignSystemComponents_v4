import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'School'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896l470-256v-342h-86v296l-384-210-470 256zM214 462l298-164 298 164v-172l-298-162-298 162v172z"
        />
      </SvgIcon>
    );
  })
);

export const School = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'School'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896l470-256v-342h-86v296l-384-210-470 256zM214 462l298-164 298 164v-172l-298-162-298 162v172z"
        />
      </SvgIcon>
    );
  })
);
