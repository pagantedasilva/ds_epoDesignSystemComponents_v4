import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Polymer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 854l192-342-192-342h-170l192 342-112 198-336-540h-170l-192 342 192 342h170l-192-342 112-198 336 540h170z"
        />
      </SvgIcon>
    );
  })
);

export const Polymer = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Polymer'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 854l192-342-192-342h-170l192 342-112 198-336-540h-170l-192 342 192 342h170l-192-342 112-198 336 540h170z"
        />
      </SvgIcon>
    );
  })
);
