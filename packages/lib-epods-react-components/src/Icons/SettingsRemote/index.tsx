import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsRemote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 1024c130 0 248-52 332-138l-60-60c-70 70-166 112-272 112s-202-42-272-112l-60 60c84 84 202 138 332 138zM300 766c54 54 130 88 212 88s158-34 212-88l-60-60c-38 38-94 62-152 62s-114-24-152-62zM512 384c46 0 86 40 86 86s-40 84-86 84-86-38-86-84 40-86 86-86zM640 640c24 0 42-18 42-42v-512c0-24-18-44-42-44h-256c-24 0-42 20-42 44v512c0 24 18 42 42 42h256z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsRemote = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsRemote'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 1024c130 0 248-52 332-138l-60-60c-70 70-166 112-272 112s-202-42-272-112l-60 60c84 84 202 138 332 138zM300 766c54 54 130 88 212 88s158-34 212-88l-60-60c-38 38-94 62-152 62s-114-24-152-62zM512 384c46 0 86 40 86 86s-40 84-86 84-86-38-86-84 40-86 86-86zM640 640c24 0 42-18 42-42v-512c0-24-18-44-42-44h-256c-24 0-42 20-42 44v512c0 24 18 42 42 42h256z"
        />
      </SvgIcon>
    );
  })
);
