import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContentPaste'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 127v684h-84v-128h-428v128h-84v-684h596zM512 895c-24 0-42-18-42-42s18-42 42-42 42 18 42 42-18 42-42 42zM810 895c46 0 86-38 86-84v-684c0-46-40-84-86-84h-596c-46 0-86 38-86 84v684c0 46 40 84 86 84h178c18 50 64 86 120 86s102-36 120-86h178z"
        />
      </SvgIcon>
    );
  })
);

export const ContentPaste = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContentPaste'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 127v684h-84v-128h-428v128h-84v-684h596zM512 895c-24 0-42-18-42-42s18-42 42-42 42 18 42 42-18 42-42 42zM810 895c46 0 86-38 86-84v-684c0-46-40-84-86-84h-596c-46 0-86 38-86 84v684c0 46 40 84 86 84h178c18 50 64 86 120 86s102-36 120-86h178z"
        />
      </SvgIcon>
    );
  })
);
