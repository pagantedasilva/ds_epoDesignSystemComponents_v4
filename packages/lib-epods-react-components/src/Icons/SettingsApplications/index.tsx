import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsApplications'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M736 512c0 10 0 20-2 30l64 48c6 4 6 14 2 20l-60 104c-4 6-12 8-18 6l-74-30c-16 12-32 22-50 30l-12 78c-2 6-6 12-14 12h-120c-8 0-12-4-14-12l-12-80c-18-8-34-16-50-28l-74 30c-6 2-14-2-18-8l-60-102c-4-6-4-16 2-20l64-48c-2-10-2-20-2-30s0-20 2-30l-64-48c-6-4-6-14-2-20l60-104c4-6 12-8 18-6l74 30c16-12 32-22 50-30l12-78c2-6 6-12 14-12h120c8 0 12 4 14 12l12 80c18 8 34 16 50 28l74-30c6-2 14 2 18 8l60 102c4 6 4 16-2 20l-64 48c2 10 2 20 2 30zM810 896c48 0 86-40 86-86v-596c0-46-38-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h596zM512 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86z"
        />
      </SvgIcon>
    );
  })
);

export const SettingsApplications = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SettingsApplications'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M736 512c0 10 0 20-2 30l64 48c6 4 6 14 2 20l-60 104c-4 6-12 8-18 6l-74-30c-16 12-32 22-50 30l-12 78c-2 6-6 12-14 12h-120c-8 0-12-4-14-12l-12-80c-18-8-34-16-50-28l-74 30c-6 2-14-2-18-8l-60-102c-4-6-4-16 2-20l64-48c-2-10-2-20-2-30s0-20 2-30l-64-48c-6-4-6-14-2-20l60-104c4-6 12-8 18-6l74 30c16-12 32-22 50-30l12-78c2-6 6-12 14-12h120c8 0 12 4 14 12l12 80c18 8 34 16 50 28l74-30c6-2 14 2 18 8l60 102c4 6 4 16-2 20l-64 48c2 10 2 20 2 30zM810 896c48 0 86-40 86-86v-596c0-46-38-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h596zM512 598c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86z"
        />
      </SvgIcon>
    );
  })
);
