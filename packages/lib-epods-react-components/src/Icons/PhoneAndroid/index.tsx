import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneAndroid'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M736 256v598h-448v-598h448zM598 128v42h-172v-42h172zM682 982c70 0 128-58 128-128v-684c0-70-58-128-128-128h-340c-70 0-128 58-128 128v684c0 70 58 128 128 128h340z"
        />
      </SvgIcon>
    );
  })
);

export const PhoneAndroid = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'PhoneAndroid'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M736 256v598h-448v-598h448zM598 128v42h-172v-42h172zM682 982c70 0 128-58 128-128v-684c0-70-58-128-128-128h-340c-70 0-128 58-128 128v684c0 70 58 128 128 128h340z"
        />
      </SvgIcon>
    );
  })
);
