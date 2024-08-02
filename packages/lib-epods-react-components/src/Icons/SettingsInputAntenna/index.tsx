import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsInputAntenna'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 982c258 0 470-212 470-470h-86c0 212-172 384-384 384s-384-172-384-384h-86c0 258 212 470 470 470zM554 414v-140l146-146-60-60-128 128-128-128-60 60 146 146v140c-38 16-64 54-64 98 0 58 48 106 106 106s106-48 106-106c0-44-26-82-64-98zM512 810c166 0 298-132 298-298h-84c0 118-96 214-214 214s-214-96-214-214h-84c0 166 132 298 298 298z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsInputAntenna = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsInputAntenna'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 982c258 0 470-212 470-470h-86c0 212-172 384-384 384s-384-172-384-384h-86c0 258 212 470 470 470zM554 414v-140l146-146-60-60-128 128-128-128-60 60 146 146v140c-38 16-64 54-64 98 0 58 48 106 106 106s106-48 106-106c0-44-26-82-64-98zM512 810c166 0 298-132 298-298h-84c0 118-96 214-214 214s-214-96-214-214h-84c0 166 132 298 298 298z"
        />
      </SvgIcon>
    );
  })
);
