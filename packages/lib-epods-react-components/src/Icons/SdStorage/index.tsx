import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SdStorage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682v172h-86v-172h86zM640 682v172h-86v-172h86zM512 682v172h-86v-172h86zM768 938c46 0 86-38 86-84v-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84l2 512 254 256h342z"
        />
      </SvgIcon>
    );
  })
);

export const SdStorage = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'SdStorage'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M768 682v172h-86v-172h86zM640 682v172h-86v-172h86zM512 682v172h-86v-172h86zM768 938c46 0 86-38 86-84v-684c0-46-40-84-86-84h-512c-46 0-86 38-86 84l2 512 254 256h342z"
        />
      </SvgIcon>
    );
  })
);
