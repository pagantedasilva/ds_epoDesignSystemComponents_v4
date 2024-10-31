import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Contributions = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Contributions'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M707.849 793.173l-60.587 60.16-135.253-135.253-135.255 135.253-60.587-60.16 195.842-195.84 195.84 195.84zM316.167 230.827l60.587-60.16 135.255 135.253 135.253-135.253 60.16 60.16-195.413 195.84-195.842-195.84zM230.827 707.833l195.84-195.842-195.84-195.84-60.16 60.587 135.253 135.253-135.253 135.255 60.16 60.587zM793.173 316.151l-195.84 195.84 195.84 195.415 60.16-60.16-135.253-135.255 135.253-135.253-60.16-60.587z" />
      </SvgIcon>
    );
  })
);
