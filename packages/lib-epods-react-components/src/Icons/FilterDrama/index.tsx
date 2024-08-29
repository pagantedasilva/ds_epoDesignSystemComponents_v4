import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterDrama'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256c70 0 128 58 128 128s-58 128-128 128h-64v22c0 130-104 234-234 234-76 0-144-36-188-94 108-30 188-130 188-248h-86c0 94-76 172-170 172s-170-78-170-172 76-170 170-170h554zM826 596c110-8 198-100 198-212 0-118-96-214-214-214h-554c-142 0-256 114-256 256 0 132 100 240 228 254 54 102 160 174 284 174 156 0 284-110 314-258z"
        />
      </SvgIcon>
    );
  })
);

export const FilterDrama = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FilterDrama'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 256c70 0 128 58 128 128s-58 128-128 128h-64v22c0 130-104 234-234 234-76 0-144-36-188-94 108-30 188-130 188-248h-86c0 94-76 172-170 172s-170-78-170-172 76-170 170-170h554zM826 596c110-8 198-100 198-212 0-118-96-214-214-214h-554c-142 0-256 114-256 256 0 132 100 240 228 254 54 102 160 174 284 174 156 0 284-110 314-258z"
        />
      </SvgIcon>
    );
  })
);
