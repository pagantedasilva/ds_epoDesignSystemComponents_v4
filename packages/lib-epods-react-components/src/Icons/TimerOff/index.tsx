import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TimerOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c54 0 106 16 150 42l-408 408c-26-44-40-96-40-150 0-166 132-300 298-300zM128 854l758-758-54-54-108 108c-62-40-134-64-212-64-212 0-384 172-384 384 0 78 24 152 64 212l-118 118zM470 622v60h84v-146zM640 982v-86h-256v86h256zM812 830l60-60-60-62c52-66 84-148 84-238 0-78-24-152-64-212l-62 62c26 44 40 96 40 150 0 166-132 298-298 298-54 0-104-14-148-40l-64 62c60 40 134 64 212 64 90 0 174-32 240-84z"
        />
      </SvgIcon>
    );
  })
);

export const TimerOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TimerOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 170c54 0 106 16 150 42l-408 408c-26-44-40-96-40-150 0-166 132-300 298-300zM128 854l758-758-54-54-108 108c-62-40-134-64-212-64-212 0-384 172-384 384 0 78 24 152 64 212l-118 118zM470 622v60h84v-146zM640 982v-86h-256v86h256zM812 830l60-60-60-62c52-66 84-148 84-238 0-78-24-152-64-212l-62 62c26 44 40 96 40 150 0 166-132 298-298 298-54 0-104-14-148-40l-64 62c60 40 134 64 212 64 90 0 174-32 240-84z"
        />
      </SvgIcon>
    );
  })
);
