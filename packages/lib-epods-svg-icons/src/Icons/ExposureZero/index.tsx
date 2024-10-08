import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const ExposureZero = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExposureZero'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M598 592c0 51.604-2.887 85.33-22 114-8 12-18 18-28 24s-22 8-36 8-26-2-36-8-20-12-28-24c-19.070-28.606-22-62.453-22-114v-114c0-68.64 9.322-117.593 50-142 10-6 22-8 36-8 33.536 0 49.61 12.416 64 34 17.74 26.61 24 68.817 24 116v114h-2zM336 578c0 137.059 42.756 232 176 232 93.018 0 143.69-47.837 164-124 8-30 14-64 14-108v-88h-2c0-79.48-15.373-138.051-48-180-16-18-34-34-56-42s-46-12-72-12-50 4-72 12-40 24-56 42c-34.893 39.254-48 102.511-48 180v88z" />
      </SvgIcon>
    );
  })
);
