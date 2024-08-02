import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Nfc'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 768v-512h-512v512h170v-86h-84v-340h340v340h-128v-96c26-14 44-42 44-74 0-46-40-86-86-86s-86 40-86 86c0 32 18 60 44 74v96c0 46 38 86 84 86h214zM854 170v684h-684v-684h684zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);

export const Nfc = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Nfc'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 768v-512h-512v512h170v-86h-84v-340h340v340h-128v-96c26-14 44-42 44-74 0-46-40-86-86-86s-86 40-86 86c0 32 18 60 44 74v96c0 46 38 86 84 86h214zM854 170v684h-684v-684h684zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);
