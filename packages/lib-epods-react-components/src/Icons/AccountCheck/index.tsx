import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountCheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M900.267 490.667l59.733-60.16-278.613-281.173-148.053 149.333 59.733 60.16 88.32-88.747 218.88 220.587zM426.667 298.667l128-128h-426.667v85.333c0 94.293 152.747 170.667 341.333 170.667l80.64-4.693-123.307-123.307zM469.333 853.333c94.257 0 170.667-76.41 170.667-170.667v0c0-94.257-76.41-170.667-170.667-170.667v0c-94.257 0-170.667 76.41-170.667 170.667v0c0 94.257 76.41 170.667 170.667 170.667v0z"
        />
      </SvgIcon>
    );
  })
);

export const AccountCheck = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountCheck'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M900.267 490.667l59.733-60.16-278.613-281.173-148.053 149.333 59.733 60.16 88.32-88.747 218.88 220.587zM426.667 298.667l128-128h-426.667v85.333c0 94.293 152.747 170.667 341.333 170.667l80.64-4.693-123.307-123.307zM469.333 853.333c94.257 0 170.667-76.41 170.667-170.667v0c0-94.257-76.41-170.667-170.667-170.667v0c-94.257 0-170.667 76.41-170.667 170.667v0c0 94.257 76.41 170.667 170.667 170.667v0z"
        />
      </SvgIcon>
    );
  })
);
