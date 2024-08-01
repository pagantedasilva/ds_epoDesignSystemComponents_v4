import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlashOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 598l-66-114-362 362v92h428l-172-340h172zM140 896l670-672-54-54-176 178-154-262v384h-128v158l-212 214z"
        />
      </SvgIcon>
    );
  })
);

export const FlashOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FlashOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M726 598l-66-114-362 362v92h428l-172-340h172zM140 896l670-672-54-54-176 178-154-262v384h-128v158l-212 214z"
        />
      </SvgIcon>
    );
  })
);
