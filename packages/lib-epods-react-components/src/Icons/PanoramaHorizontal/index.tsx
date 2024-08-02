import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanoramaHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M914 854c14 0 24-10 24-28v-628c0-18-10-28-24-28-4 0-8 2-12 4-126 46-258 70-390 70s-264-24-390-70c-4-2-8-4-12-4-14 0-24 12-24 28v628c0 18 10 28 24 28 4 0 8-2 12-4 126-46 258-70 390-70s264 24 390 70c4 2 8 4 12 4zM854 744c-110-34-226-48-342-48s-232 16-342 48v-464c110 32 226 48 342 48s232-16 342-48v464z"
        />
      </SvgIcon>
    );
  })
);

export const PanoramaHorizontal = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanoramaHorizontal'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M914 854c14 0 24-10 24-28v-628c0-18-10-28-24-28-4 0-8 2-12 4-126 46-258 70-390 70s-264-24-390-70c-4-2-8-4-12-4-14 0-24 12-24 28v628c0 18 10 28 24 28 4 0 8-2 12-4 126-46 258-70 390-70s264 24 390 70c4 2 8 4 12 4zM854 744c-110-34-226-48-342-48s-232 16-342 48v-464c110 32 226 48 342 48s232-16 342-48v464z"
        />
      </SvgIcon>
    );
  })
);
