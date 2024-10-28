import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const PortableWifiOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PortableWifiOff'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M140 918l42-44 714-714-54-54-320 322h-2l-8-2c-46 0-86 40-86 86l2 8-68 68c-12-24-18-48-18-76 0-64 34-118 84-148l-42-74c-76 44-128 128-128 222 0 52 14 98 40 138l-60 62c-40-56-66-124-66-200 0-126 68-236 170-296l-42-74c-128 74-212 212-212 370 0 98 32 190 88 262l-88 90zM512 854c-58 0-112-14-160-40l-62 62c64 40 140 62 222 62 236 0 426-190 426-426 0-82-22-158-62-222l-64 62c26 48 42 102 42 160 0 188-154 342-342 342zM750 416l-70 70c2 8 2 18 2 26 0 94-76 170-170 170-8 0-18 0-26-2l-70 70c30 12 62 18 96 18 142 0 256-114 256-256 0-34-6-66-18-96z" />
      </SvgIcon>
    );
  })
);
