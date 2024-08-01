import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InvertColors'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 188v618l-180-180c-48-48-76-114-76-182 0-137.583 118.4-256 256-256zM754 686c134-134 134-348 0-482-66-66-154-100-242-100s-176 34-242 100c-134 134-134 348 0 482l242 242z"
        />
      </SvgIcon>
    );
  })
);

export const InvertColors = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'InvertColors'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 188v618l-180-180c-48-48-76-114-76-182 0-137.583 118.4-256 256-256zM754 686c134-134 134-348 0-482-66-66-154-100-242-100s-176 34-242 100c-134 134-134 348 0 482l242 242z"
        />
      </SvgIcon>
    );
  })
);
