import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Opacity'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 426h512c0 86-28 138-76 186l-180 188-180-186c-48-48-76-102-76-188zM754 682c66-66 100-154 100-240s-34-176-100-242-154-100-242-100-176 34-242 100-100 156-100 242 34 174 100 240l242 242z"
        />
      </SvgIcon>
    );
  })
);

export const Opacity = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Opacity'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 426h512c0 86-28 138-76 186l-180 188-180-186c-48-48-76-102-76-188zM754 682c66-66 100-154 100-240s-34-176-100-242-154-100-242-100-176 34-242 100-100 156-100 242 34 174 100 240l242 242z"
        />
      </SvgIcon>
    );
  })
);
