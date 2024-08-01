import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Whatshot'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M500 214c114 0 204 90 204 204 0 60-8 116-24 172-44-58-122-94-198-110s-120-62-120-132c0-74 62-134 138-134zM576 996c166-134 278-340 278-570 0-188-154-340-342-340s-342 152-342 340c0 144 52 278 138 380v-16c0-88 66-158 154-158s146 70 146 158c0 92-32 206-32 206z"
        />
      </SvgIcon>
    );
  })
);

export const Whatshot = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Whatshot'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M500 214c114 0 204 90 204 204 0 60-8 116-24 172-44-58-122-94-198-110s-120-62-120-132c0-74 62-134 138-134zM576 996c166-134 278-340 278-570 0-188-154-340-342-340s-342 152-342 340c0 144 52 278 138 380v-16c0-88 66-158 154-158s146 70 146 158c0 92-32 206-32 206z"
        />
      </SvgIcon>
    );
  })
);
