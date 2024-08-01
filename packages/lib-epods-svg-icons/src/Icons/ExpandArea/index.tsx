import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExpandArea'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M237.362 700.007l57.754 57.754 245.76-245.76-245.76-245.761-57.754 57.754 187.597 188.007-187.597 188.006zM483.122 700.007l57.754 57.754 245.761-245.76-245.761-245.761-57.754 57.754 187.598 188.007-187.598 188.006z"
        />
      </SvgIcon>
    );
  })
);

export const ExpandArea = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ExpandArea'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M237.362 700.007l57.754 57.754 245.76-245.76-245.76-245.761-57.754 57.754 187.597 188.007-187.597 188.006zM483.122 700.007l57.754 57.754 245.761-245.76-245.761-245.761-57.754 57.754 187.598 188.007-187.598 188.006z"
        />
      </SvgIcon>
    );
  })
);
