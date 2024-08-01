import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneIphone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 256v598h-384v-598h384zM490 86c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM662 982c58 0 106-50 106-108v-724c0-58-48-108-106-108h-342c-58 0-106 50-106 108v724c0 58 48 108 106 108h342z"
        />
      </SvgIcon>
    );
  })
);

export const PhoneIphone = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneIphone'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 256v598h-384v-598h384zM490 86c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM662 982c58 0 106-50 106-108v-724c0-58-48-108-106-108h-342c-58 0-106 50-106 108v724c0 58 48 108 106 108h342z"
        />
      </SvgIcon>
    );
  })
);
