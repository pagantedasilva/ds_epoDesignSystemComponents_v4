import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BubbleChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M444 648c0 114 90 206 204 206s206-92 206-206-92-204-206-204-204 90-204 204zM546 256c0 48 38 86 86 86s84-38 84-86-36-86-84-86-86 38-86 86zM170 410c0 76 62 136 138 136s136-60 136-136-60-136-136-136-138 60-138 136z"
        />
      </SvgIcon>
    );
  })
);

export const BubbleChart = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BubbleChart'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M444 648c0 114 90 206 204 206s206-92 206-206-92-204-206-204-204 90-204 204zM546 256c0 48 38 86 86 86s84-38 84-86-36-86-84-86-86 38-86 86zM170 410c0 76 62 136 138 136s136-60 136-136-60-136-136-136-138 60-138 136z"
        />
      </SvgIcon>
    );
  })
);
