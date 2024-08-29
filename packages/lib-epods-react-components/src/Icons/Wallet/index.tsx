import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wallet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 342v340h426v-340h-426zM896 256v-42c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h596c46 0 86-40 86-86v-42h-384c-48 0-86-40-86-86v-340c0-46 38-86 86-86h384z"
        />
      </SvgIcon>
    );
  })
);

export const Wallet = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Wallet'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 448c36 0 64 28 64 64s-28 64-64 64-64-28-64-64 28-64 64-64zM512 342v340h426v-340h-426zM896 256v-42c0-46-40-86-86-86h-596c-48 0-86 40-86 86v596c0 46 38 86 86 86h596c46 0 86-40 86-86v-42h-384c-48 0-86-40-86-86v-340c0-46 38-86 86-86h384z"
        />
      </SvgIcon>
    );
  })
);
