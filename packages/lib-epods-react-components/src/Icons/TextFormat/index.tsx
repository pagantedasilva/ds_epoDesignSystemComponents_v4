import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TextFormat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768l-80-214h160zM406 478l-40-94h-88l202 470h64l202-470h-88l-40 94h-212zM214 298h596v-84h-596v84z"
        />
      </SvgIcon>
    );
  })
);

export const TextFormat = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TextFormat'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 768l-80-214h160zM406 478l-40-94h-88l202 470h64l202-470h-88l-40 94h-212zM214 298h596v-84h-596v84z"
        />
      </SvgIcon>
    );
  })
);
