import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const AccountOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'AccountOutline'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 772.267c49.493 0 89.6-40.107 89.6-89.6s-40.107-89.6-89.6-89.6c-49.493 0-89.6 40.107-89.6 89.6s40.107 89.6 89.6 89.6zM512 388.267c126.72 0 260.267-62.293 260.267-89.6v-46.933h-520.533v46.933c0 27.307 133.547 89.6 260.267 89.6zM512 853.333c-94.293 0-170.667-76.373-170.667-170.667s76.373-170.667 170.667-170.667c94.293 0 170.667 76.373 170.667 170.667s-76.373 170.667-170.667 170.667zM512 469.333c-113.92 0-341.333-57.173-341.333-170.667v-128h682.667v128c0 113.493-227.413 170.667-341.333 170.667z" />
      </SvgIcon>
    );
  })
);
