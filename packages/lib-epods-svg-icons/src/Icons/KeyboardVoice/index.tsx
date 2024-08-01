import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardVoice'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M738 512h72c0-146-116-266-256-286v-140h-84v140c-140 20-256 140-256 286h72c0-128 108-218 226-218s226 90 226 218zM512 384c-70 0-128 58-128 128v256c0 70 58 128 128 128s128-58 128-128v-256c0-70-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);

export const KeyboardVoice = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'KeyboardVoice'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M738 512h72c0-146-116-266-256-286v-140h-84v140c-140 20-256 140-256 286h72c0-128 108-218 226-218s226 90 226 218zM512 384c-70 0-128 58-128 128v256c0 70 58 128 128 128s128-58 128-128v-256c0-70-58-128-128-128z"
        />
      </SvgIcon>
    );
  })
);
