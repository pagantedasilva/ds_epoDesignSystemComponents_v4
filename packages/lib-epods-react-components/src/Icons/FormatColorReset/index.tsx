import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatColorReset'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M224 800l624-624-54-54-114 112c-46-40-104-64-168-64-142 0-256 114-256 256 0 52 24 114 56 176l-142 142zM768 426c0-20-2-38-6-56l-366 368c60 86 116 150 116 150s256-292 256-462z"
        />
      </SvgIcon>
    );
  })
);

export const FormatColorReset = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatColorReset'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M224 800l624-624-54-54-114 112c-46-40-104-64-168-64-142 0-256 114-256 256 0 52 24 114 56 176l-142 142zM768 426c0-20-2-38-6-56l-366 368c60 86 116 150 116 150s256-292 256-462z"
        />
      </SvgIcon>
    );
  })
);
