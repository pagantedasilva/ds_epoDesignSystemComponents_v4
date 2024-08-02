import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LinearScale'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 618c58 0 106-48 106-106s-48-106-106-106c-44 0-82 26-98 64h-124c-16-38-54-64-98-64s-82 26-98 64h-124c-16-38-54-64-98-64-58 0-106 48-106 106s48 106 106 106c44 0 82-26 98-64h124c16 38 54 64 98 64s82-26 98-64h124c16 38 54 64 98 64z"
        />
      </SvgIcon>
    );
  })
);

export const LinearScale = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LinearScale'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 618c58 0 106-48 106-106s-48-106-106-106c-44 0-82 26-98 64h-124c-16-38-54-64-98-64s-82 26-98 64h-124c-16-38-54-64-98-64-58 0-106 48-106 106s48 106 106 106c44 0 82-26 98-64h124c16 38 54 64 98 64s82-26 98-64h124c16 38 54 64 98 64z"
        />
      </SvgIcon>
    );
  })
);
