import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Streetview'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490 768c0-76 32-146 82-196l-418-418c-16 16-26 36-26 60v596c0 46 40 86 86 86h308c-20-38-32-82-32-128zM554 768c0 118 96 214 214 214s214-96 214-214-96-214-214-214-214 96-214 214zM536 412c64 48 146 78 232 78 44 0 88-8 128-22v-254c0-46-40-86-86-86h-298v234c0 20 10 38 24 50z"
        />
      </SvgIcon>
    );
  })
);

export const Streetview = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Streetview'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M490 768c0-76 32-146 82-196l-418-418c-16 16-26 36-26 60v596c0 46 40 86 86 86h308c-20-38-32-82-32-128zM554 768c0 118 96 214 214 214s214-96 214-214-96-214-214-214-214 96-214 214zM536 412c64 48 146 78 232 78 44 0 88-8 128-22v-254c0-46-40-86-86-86h-298v234c0 20 10 38 24 50z"
        />
      </SvgIcon>
    );
  })
);
