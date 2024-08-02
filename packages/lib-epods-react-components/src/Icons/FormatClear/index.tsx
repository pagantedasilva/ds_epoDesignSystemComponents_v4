import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatClear'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 810h598v-128h-248l-68-160-90 88 30 72h-102l-120 120v8zM140 810l12-10 616-618-54-54-242 242-66-156h-128l104 246-296 296z"
        />
      </SvgIcon>
    );
  })
);

export const FormatClear = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatClear'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 810h598v-128h-248l-68-160-90 88 30 72h-102l-120 120v8zM140 810l12-10 616-618-54-54-242 242-66-156h-128l104 246-296 296z"
        />
      </SvgIcon>
    );
  })
);
