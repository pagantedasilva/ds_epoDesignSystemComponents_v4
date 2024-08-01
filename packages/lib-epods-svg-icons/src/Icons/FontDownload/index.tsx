import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FontDownload'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M680 234h90l-218 556h-80l-218-556h90l48 128h240zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684zM424 448l88 236 88-236h-176z"
        />
      </SvgIcon>
    );
  })
);

export const FontDownload = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FontDownload'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M680 234h90l-218 556h-80l-218-556h90l48 128h240zM854 938c46 0 84-38 84-84v-684c0-46-38-84-84-84h-684c-46 0-84 38-84 84v684c0 46 38 84 84 84h684zM424 448l88 236 88-236h-176z"
        />
      </SvgIcon>
    );
  })
);
