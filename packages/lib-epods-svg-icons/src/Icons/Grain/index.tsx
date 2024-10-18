import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const Grain = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Grain'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M426 854c46 0 86-40 86-86s-40-86-86-86-84 40-84 86 38 86 84 86zM598 682c46 0 84-38 84-84s-38-86-84-86-86 40-86 86 40 84 86 84zM768 512c46 0 86-40 86-86s-40-84-86-84-86 38-86 84 40 86 86 86zM598 342c46 0 84-40 84-86s-38-86-84-86-86 40-86 86 40 86 86 86zM768 682c-46 0-86 40-86 86s40 86 86 86 86-40 86-86-40-86-86-86zM256 342c46 0 86-40 86-86s-40-86-86-86-86 40-86 86 40 86 86 86zM256 682c46 0 86-38 86-84s-40-86-86-86-86 40-86 86 40 84 86 84zM426 512c46 0 86-40 86-86s-40-84-86-84-84 38-84 84 38 86 84 86z" />
      </SvgIcon>
    );
  })
);
