import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ImportContacts'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 234v492c-46 14-98 20-150 20-72 0-176-28-234-64v-490c58 36 162 64 234 64 52 0 104-8 150-22zM746 832c88.409 0 181.498-22.075 236-64v-622c0-10-12-22-22-22-4 0-6 0-10 2-60 32-134 44-204 44-72 0-176-28-234-64-62 46-150 64-234 64-62 0-146-18-204-46-4 0-6-2-10-2-10 0-22 10-22 20v626c62 46 152 64 236 64s172-18 234-64c62 46 150 64 234 64z"
        />
      </SvgIcon>
    );
  })
);

export const ImportContacts = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ImportContacts'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 234v492c-46 14-98 20-150 20-72 0-176-28-234-64v-490c58 36 162 64 234 64 52 0 104-8 150-22zM746 832c88.409 0 181.498-22.075 236-64v-622c0-10-12-22-22-22-4 0-6 0-10 2-60 32-134 44-204 44-72 0-176-28-234-64-62 46-150 64-234 64-62 0-146-18-204-46-4 0-6-2-10-2-10 0-22 10-22 20v626c62 46 152 64 236 64s172-18 234-64c62 46 150 64 234 64z"
        />
      </SvgIcon>
    );
  })
);
