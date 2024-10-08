import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const AccountStar = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountStar'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M640 426.667c-113.92 0-341.333-56.747-341.333-170.667v-85.333h682.667v85.333c0 113.92-227.413 170.667-341.333 170.667zM640 512c94.257 0 170.667 76.41 170.667 170.667v0c0 94.257-76.41 170.667-170.667 170.667v0c-94.257 0-170.667-76.41-170.667-170.667v0c0-94.257 76.41-170.667 170.667-170.667v0zM213.333 457.387l104.533-63.573-27.733 119.893 93.867 80.213-123.307 10.667-47.36 112.64-48.213-112.64-122.453-10.667 93.013-80.213-29.013-119.893 106.667 63.573z" />
      </SvgIcon>
    );
  })
);
