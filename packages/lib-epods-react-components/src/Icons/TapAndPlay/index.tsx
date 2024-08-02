import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TapAndPlay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 980c46 0 84-38 84-84v-726c0-46-38-84-84-84h-90c-4 60-18 116-40 170h130v554h-428v-256c-28 12-54 22-84 28v314c0 46 38 86 84 86zM86 512c260 0 468-210 468-470h-84c0 212-172 384-384 384v86zM86 170c70 0 128-58 128-128h-128v128zM86 342c166 0 298-134 298-300h-86c0 118-94 214-212 214v86z"
        />
      </SvgIcon>
    );
  })
);

export const TapAndPlay = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'TapAndPlay'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 980c46 0 84-38 84-84v-726c0-46-38-84-84-84h-90c-4 60-18 116-40 170h130v554h-428v-256c-28 12-54 22-84 28v314c0 46 38 86 84 86zM86 512c260 0 468-210 468-470h-84c0 212-172 384-384 384v86zM86 170c70 0 128-58 128-128h-128v128zM86 342c166 0 298-134 298-300h-86c0 118-94 214-212 214v86z"
        />
      </SvgIcon>
    );
  })
);
