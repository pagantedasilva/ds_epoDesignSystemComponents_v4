import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CollapsedArea'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M785.604 324.704l-57.538-57.538-244.834 244.834 244.834 244.836 57.538-57.538-186.891-187.297 186.891-187.295zM540.77 324.704l-57.538-57.538-244.836 244.834 244.836 244.836 57.538-57.538-186.891-187.297 186.891-187.295z"
        />
      </SvgIcon>
    );
  })
);

export const CollapsedArea = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CollapsedArea'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M785.604 324.704l-57.538-57.538-244.834 244.834 244.834 244.836 57.538-57.538-186.891-187.297 186.891-187.295zM540.77 324.704l-57.538-57.538-244.836 244.834 244.836 244.836 57.538-57.538-186.891-187.297 186.891-187.295z"
        />
      </SvgIcon>
    );
  })
);
