import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatUnderlined'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 214h596v-86h-596v86zM512 298c-142 0-256 114-256 256v342h106v-342c0-82 68-148 150-148s150 66 150 148v342h106v-342c0-142-114-256-256-256z"
        />
      </SvgIcon>
    );
  })
);

export const FormatUnderlined = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatUnderlined'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 214h596v-86h-596v86zM512 298c-142 0-256 114-256 256v342h106v-342c0-82 68-148 150-148s150 66 150 148v342h106v-342c0-142-114-256-256-256z"
        />
      </SvgIcon>
    );
  })
);
