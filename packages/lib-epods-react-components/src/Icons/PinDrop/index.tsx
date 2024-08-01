import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PinDrop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 170h596v-84h-596v84zM426 682c0-46 40-84 86-84 48 0 86 38 86 84s-40 86-86 86-86-40-86-86zM768 682c0-192-256-468-256-468s-256 276-256 468c0 142 114 256 256 256s256-114 256-256z"
        />
      </SvgIcon>
    );
  })
);

export const PinDrop = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PinDrop'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M214 170h596v-84h-596v84zM426 682c0-46 40-84 86-84 48 0 86 38 86 84s-40 86-86 86-86-40-86-86zM768 682c0-192-256-468-256-468s-256 276-256 468c0 142 114 256 256 256s256-114 256-256z"
        />
      </SvgIcon>
    );
  })
);
