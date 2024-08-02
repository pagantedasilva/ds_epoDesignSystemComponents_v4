import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WifiTethering'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896c236 0 426-190 426-426 0-158-84-296-212-370l-44 74c102 60 172 170 172 296 0 188-154 340-342 340s-342-152-342-340c0-126 68-236 170-296l-42-74c-128 74-212 212-212 370 0 236 190 426 426 426zM768 470c0-94-52-178-128-222l-42 74c50 30 84 84 84 148 0 94-76 170-170 170s-170-76-170-170c0-64 34-118 84-148l-42-74c-76 44-128 128-128 222 0 142 114 256 256 256s256-114 256-256zM512 554c46 0 86-38 86-84s-40-86-86-86-86 40-86 86 40 84 86 84z"
        />
      </SvgIcon>
    );
  })
);

export const WifiTethering = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'WifiTethering'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 896c236 0 426-190 426-426 0-158-84-296-212-370l-44 74c102 60 172 170 172 296 0 188-154 340-342 340s-342-152-342-340c0-126 68-236 170-296l-42-74c-128 74-212 212-212 370 0 236 190 426 426 426zM768 470c0-94-52-178-128-222l-42 74c50 30 84 84 84 148 0 94-76 170-170 170s-170-76-170-170c0-64 34-118 84-148l-42-74c-76 44-128 128-128 222 0 142 114 256 256 256s256-114 256-256zM512 554c46 0 86-38 86-84s-40-86-86-86-86 40-86 86 40 84 86 84z"
        />
      </SvgIcon>
    );
  })
);
