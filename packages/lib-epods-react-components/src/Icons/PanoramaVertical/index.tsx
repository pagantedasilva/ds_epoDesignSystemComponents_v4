import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanoramaVertical'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M280 170h464c-32 110-48 226-48 342s16 232 48 342h-464c32-110 48-226 48-342s-16-232-48-342zM850 122c2-4 4-8 4-12 0-14-12-24-28-24h-628c-18 0-28 10-28 24 0 4 2 8 4 12 46 126 70 258 70 390s-24 264-70 390c-2 4-4 8-4 12 0 14 10 24 28 24h628c18 0 28-10 28-24 0-4-2-8-4-12-46-126-70-258-70-390s24-264 70-390z"
        />
      </SvgIcon>
    );
  })
);

export const PanoramaVertical = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PanoramaVertical'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M280 170h464c-32 110-48 226-48 342s16 232 48 342h-464c32-110 48-226 48-342s-16-232-48-342zM850 122c2-4 4-8 4-12 0-14-12-24-28-24h-628c-18 0-28 10-28 24 0 4 2 8 4 12 46 126 70 258 70 390s-24 264-70 390c-2 4-4 8-4 12 0 14 10 24 28 24h628c18 0 28-10 28-24 0-4-2-8-4-12-46-126-70-258-70-390s24-264 70-390z"
        />
      </SvgIcon>
    );
  })
);
