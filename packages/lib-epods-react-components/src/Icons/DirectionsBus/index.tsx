import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsBus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 554v214h-512v-214h512zM704 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM320 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM170 342v426c0 150 154 170 342 170s342-20 342-170v-426c0-38-18-72-44-96v-76c0-24-18-42-42-42h-42c-24 0-44 18-44 42v44h-340v-44c0-24-20-42-44-42h-42c-24 0-42 18-42 42v76c-26 24-44 58-44 96z"
        />
      </SvgIcon>
    );
  })
);

export const DirectionsBus = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DirectionsBus'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 554v214h-512v-214h512zM704 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM320 298c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM170 342v426c0 150 154 170 342 170s342-20 342-170v-426c0-38-18-72-44-96v-76c0-24-18-42-42-42h-42c-24 0-44 18-44 42v44h-340v-44c0-24-20-42-44-42h-42c-24 0-42 18-42 42v76c-26 24-44 58-44 96z"
        />
      </SvgIcon>
    );
  })
);
