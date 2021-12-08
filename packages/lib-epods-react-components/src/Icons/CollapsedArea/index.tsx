import React from 'react';
import { SvgIcon } from '../SvgIcon';



export const CollapsedArea = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'CollapsedArea'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="M786.637 323.994l-57.754-57.754-245.76 245.76 245.76 245.761 57.754-57.754-187.597-188.007 187.597-188.006zM540.877 323.994l-57.754-57.754-245.761 245.76 245.761 245.761 57.754-57.754-187.598-188.007 187.598-188.006z" />,
  </SvgIcon>;
}));
