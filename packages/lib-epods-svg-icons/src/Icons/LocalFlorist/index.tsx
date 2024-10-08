import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const LocalFlorist = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LocalFlorist'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M512 790c-58 0-106-50-106-108s48-106 106-106 106 48 106 106-48 108-106 108zM238 586c0 42 26 78 62 96-36 18-62 54-62 96 0 58 50 108 108 108 22 0 42-8 60-20v8c0 58 48 108 106 108s106-50 106-108v-8c18 12 38 20 60 20 58 0 108-50 108-108 0-42-26-78-62-96 36-18 62-54 62-96 0-58-50-106-108-106-22 0-42 6-60 18v-8c0-58-48-106-106-106s-106 48-106 106v8c-18-12-38-18-60-18-58 0-108 48-108 106zM512 86c-212 0-384 172-384 384 212 0 384-172 384-384zM512 86c0 212 172 384 384 384 0-212-172-384-384-384z" />
      </SvgIcon>
    );
  })
);
