import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subway'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 346v294c0 112-114 128-256 128-128 0-256-16-256-128v-294c0-62 50-112 112-112l-48-48v-16h72l64 64h120l64-64h64v16l-48 48c62 0 112 50 112 112zM760 904c114-44 178-138 178-258v-560h-852v560c0 120 64 214 178 258 76 30 168 34 248 34s172-4 248-34zM300 640h426v-214h-426v214zM320 342c0 24 18 42 42 42s44-18 44-42-20-44-44-44-42 20-42 44zM618 342c0 24 20 42 44 42s42-18 42-42-18-44-42-44-44 20-44 44z"
        />
      </SvgIcon>
    );
  })
);

export const Subway = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Subway'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 346v294c0 112-114 128-256 128-128 0-256-16-256-128v-294c0-62 50-112 112-112l-48-48v-16h72l64 64h120l64-64h64v16l-48 48c62 0 112 50 112 112zM760 904c114-44 178-138 178-258v-560h-852v560c0 120 64 214 178 258 76 30 168 34 248 34s172-4 248-34zM300 640h426v-214h-426v214zM320 342c0 24 18 42 42 42s44-18 44-42-20-44-44-44-42 20-42 44zM618 342c0 24 20 42 44 42s42-18 42-42-18-44-42-44-44 20-44 44z"
        />
      </SvgIcon>
    );
  })
);
