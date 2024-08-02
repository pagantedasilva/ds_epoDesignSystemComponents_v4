import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LightbulbOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M634 466c58 40 92 104 92 174 0 118-96 214-214 214s-214-96-214-214c0-70 34-134 92-174l36-26v-98h172v98zM512 938c164 0 298-134 298-298 0-102-50-190-128-244v-98c0-24-18-42-42-42h-256c-24 0-42 18-42 42v98c-78 54-128 142-128 244 0 164 134 298 298 298zM384 128v42h256v-42c0-24-18-42-42-42h-172c-24 0-42 18-42 42z"
        />
      </SvgIcon>
    );
  })
);

export const LightbulbOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LightbulbOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M634 466c58 40 92 104 92 174 0 118-96 214-214 214s-214-96-214-214c0-70 34-134 92-174l36-26v-98h172v98zM512 938c164 0 298-134 298-298 0-102-50-190-128-244v-98c0-24-18-42-42-42h-256c-24 0-42 18-42 42v98c-78 54-128 142-128 244 0 164 134 298 298 298zM384 128v42h256v-42c0-24-18-42-42-42h-172c-24 0-42 18-42 42z"
        />
      </SvgIcon>
    );
  })
);
