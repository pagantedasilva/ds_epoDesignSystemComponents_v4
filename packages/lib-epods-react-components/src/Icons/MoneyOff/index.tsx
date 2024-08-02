import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MoneyOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M228 850l622-624-54-54-94 96c-26-24-64-40-104-48v-92h-128v92c-82 18-152 70-158 164h94c4-50 40-90 128-90 58 0 88 20 102 40l-150 148c-100 30-166 80-166 168l-146 146zM534 730c-26 0-48-4-66-12l-62 62c20 10 42 18 64 24v92h128v-94c90-22 134-88 136-162h-94c-2 54-30 90-106 90z"
        />
      </SvgIcon>
    );
  })
);

export const MoneyOff = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MoneyOff'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M228 850l622-624-54-54-94 96c-26-24-64-40-104-48v-92h-128v92c-82 18-152 70-158 164h94c4-50 40-90 128-90 58 0 88 20 102 40l-150 148c-100 30-166 80-166 168l-146 146zM534 730c-26 0-48-4-66-12l-62 62c20 10 42 18 64 24v92h128v-94c90-22 134-88 136-162h-94c-2 54-30 90-106 90z"
        />
      </SvgIcon>
    );
  })
);
