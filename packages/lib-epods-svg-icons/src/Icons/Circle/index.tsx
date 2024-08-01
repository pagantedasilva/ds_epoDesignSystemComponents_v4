import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Circle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M511.999 256c-141.385 0-255.999 114.617-255.999 256.001s114.617 255.999 255.999 255.999c141.385 0 256.001-114.617 256.001-255.999s-114.617-256.001-256.001-256.001zM511.999 170.664c188.516 0 341.337 152.82 341.337 341.337 0 188.513-152.82 341.335-341.337 341.335-188.513 0-341.335-152.824-341.335-341.335 0-188.516 152.822-341.337 341.335-341.337z"
        />
      </SvgIcon>
    );
  })
);

export const Circle = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Circle'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M511.999 256c-141.385 0-255.999 114.617-255.999 256.001s114.617 255.999 255.999 255.999c141.385 0 256.001-114.617 256.001-255.999s-114.617-256.001-256.001-256.001zM511.999 170.664c188.516 0 341.337 152.82 341.337 341.337 0 188.513-152.82 341.335-341.337 341.335-188.513 0-341.335-152.824-341.335-341.335 0-188.516 152.822-341.337 341.335-341.337z"
        />
      </SvgIcon>
    );
  })
);
