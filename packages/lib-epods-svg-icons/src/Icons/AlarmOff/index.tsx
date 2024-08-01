import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AlarmOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 884l-36-30-62 60 38 30zM702 240l-420 420c-42-52-68-118-68-190 0-166 132-300 298-300 72 0 138 28 190 70zM124 926c262.552-262.114 525.354-523.98 788-786l-54-54-94 94c-68-58-156-94-252-94-212 0-384 172-384 384 0 96 36 182 94 250l-34 34-48-40-60 62 48 38-58 58zM938 780l-54-66-196 166 54 64zM512 768c-36 0-70-6-102-18l-66 64c50 24 108 40 168 40 212 0 384-172 384-384 0-60-14-118-38-168l-66 64c12 32 18 68 18 104 0 166-132 298-298 298z"
        />
      </SvgIcon>
    );
  })
);

export const AlarmOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AlarmOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M342 884l-36-30-62 60 38 30zM702 240l-420 420c-42-52-68-118-68-190 0-166 132-300 298-300 72 0 138 28 190 70zM124 926c262.552-262.114 525.354-523.98 788-786l-54-54-94 94c-68-58-156-94-252-94-212 0-384 172-384 384 0 96 36 182 94 250l-34 34-48-40-60 62 48 38-58 58zM938 780l-54-66-196 166 54 64zM512 768c-36 0-70-6-102-18l-66 64c50 24 108 40 168 40 212 0 384-172 384-384 0-60-14-118-38-168l-66 64c12 32 18 68 18 104 0 166-132 298-298 298z"
        />
      </SvgIcon>
    );
  })
);
