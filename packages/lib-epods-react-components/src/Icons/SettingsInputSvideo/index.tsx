import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsInputSvideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M662 384c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM746 598c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM512 128c212 0 384 172 384 384s-172 384-384 384-384-172-384-384 172-384 384-384zM512 982c258 0 470-212 470-470s-212-470-470-470-470 212-470 470 212 470 470 470zM362 384c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM640 746c0-36-28-64-64-64h-128c-36 0-64 28-64 64s28 64 64 64h128c36 0 64-28 64-64zM342 534c0-36-28-64-64-64s-64 28-64 64 28 64 64 64 64-28 64-64z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsInputSvideo = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsInputSvideo'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M662 384c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM746 598c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM512 128c212 0 384 172 384 384s-172 384-384 384-384-172-384-384 172-384 384-384zM512 982c258 0 470-212 470-470s-212-470-470-470-470 212-470 470 212 470 470 470zM362 384c36 0 64-28 64-64s-28-64-64-64-64 28-64 64 28 64 64 64zM640 746c0-36-28-64-64-64h-128c-36 0-64 28-64 64s28 64 64 64h128c36 0 64-28 64-64zM342 534c0-36-28-64-64-64s-64 28-64 64 28 64 64 64 64-28 64-64z"
        />
      </SvgIcon>
    );
  })
);
