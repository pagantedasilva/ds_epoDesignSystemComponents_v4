import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatListNumbered'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 470v84h598v-84h-598zM298 214v84h598v-84h-598zM298 810h598v-84h-598v84zM86 554v44h128v-40l-78-88h78v-44h-128v40l76 88h-76zM128 682v128h-42v44h84v-172h-42zM86 298v44h128v-172h-128v44h84v20h-42v44h42v20h-84z"
        />
      </SvgIcon>
    );
  })
);

export const FormatListNumbered = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'FormatListNumbered'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M298 470v84h598v-84h-598zM298 214v84h598v-84h-598zM298 810h598v-84h-598v84zM86 554v44h128v-40l-78-88h78v-44h-128v40l76 88h-76zM128 682v128h-42v44h84v-172h-42zM86 298v44h128v-172h-128v44h84v20h-42v44h42v20h-84z"
        />
      </SvgIcon>
    );
  })
);
