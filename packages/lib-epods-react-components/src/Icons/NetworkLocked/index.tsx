import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NetworkLocked'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342v64c0 36-28 64-64 64s-64-28-64-64v-64h128zM938 342c24 0 44-20 44-44v-170c0-24-20-42-44-42h-212c-24 0-44 18-44 42v170c0 24 20 44 44 44v64c0 58 48 106 106 106s106-48 106-106v-64zM832 598c-106 0-192-86-192-192v-12c-26-24-42-58-42-96v-128h-556l812 812v-386c-8 0-14 2-22 2z"
        />
      </SvgIcon>
    );
  })
);

export const NetworkLocked = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NetworkLocked'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 342v64c0 36-28 64-64 64s-64-28-64-64v-64h128zM938 342c24 0 44-20 44-44v-170c0-24-20-42-44-42h-212c-24 0-44 18-44 42v170c0 24 20 44 44 44v64c0 58 48 106 106 106s106-48 106-106v-64zM832 598c-106 0-192-86-192-192v-12c-26-24-42-58-42-96v-128h-556l812 812v-386c-8 0-14 2-22 2z"
        />
      </SvgIcon>
    );
  })
);
