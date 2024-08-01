import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RestorePage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 256c118 0 214 96 214 214s-96 212-214 212c-76 0-142-40-180-98l-54 56v-170h170l-68 68c24 48 74 80 132 80 82 0 150-66 150-148s-68-150-150-150c-50 0-96 26-122 64h-74c32-76 108-128 196-128zM598 938l256-256v-512c0-46-40-84-86-84h-512c-46 0-86 38-86 84l2 684c0 46 38 84 84 84h342z"
        />
      </SvgIcon>
    );
  })
);

export const RestorePage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'RestorePage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 256c118 0 214 96 214 214s-96 212-214 212c-76 0-142-40-180-98l-54 56v-170h170l-68 68c24 48 74 80 132 80 82 0 150-66 150-148s-68-150-150-150c-50 0-96 26-122 64h-74c32-76 108-128 196-128zM598 938l256-256v-512c0-46-40-84-86-84h-512c-46 0-86 38-86 84l2 684c0 46 38 84 84 84h342z"
        />
      </SvgIcon>
    );
  })
);
