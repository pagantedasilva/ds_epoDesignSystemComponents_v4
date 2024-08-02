import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatReclineExtra'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M692 384l246-192-64-64-162 128h-292c-62 0-114 44-126 104l-58 252c-8 52 26 102 78 112h2c30.359 4.337 56.628-4.102 74-18l70-54c54-42 130-68 200-54v-92c-80-14-152 14-220 52l44-174h208zM682 214v-86h-300c-106 0-196 76-212 180l-84 418h84l84-404c10-62 64-108 128-108h300zM228 784c-38 28-46 80-20 118s80 48 118 22c38-28 48-82 22-120-28-38-82-46-120-20z"
        />
      </SvgIcon>
    );
  })
);

export const AirlineSeatReclineExtra = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AirlineSeatReclineExtra'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M692 384l246-192-64-64-162 128h-292c-62 0-114 44-126 104l-58 252c-8 52 26 102 78 112h2c30.359 4.337 56.628-4.102 74-18l70-54c54-42 130-68 200-54v-92c-80-14-152 14-220 52l44-174h208zM682 214v-86h-300c-106 0-196 76-212 180l-84 418h84l84-404c10-62 64-108 128-108h300zM228 784c-38 28-46 80-20 118s80 48 118 22c38-28 48-82 22-120-28-38-82-46-120-20z"
        />
      </SvgIcon>
    );
  })
);
