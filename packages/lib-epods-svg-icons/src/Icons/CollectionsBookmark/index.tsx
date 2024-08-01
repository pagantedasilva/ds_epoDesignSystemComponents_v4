import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CollectionsBookmark'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 512v342h-214v-342l106 64zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512zM170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84z"
        />
      </SvgIcon>
    );
  })
);

export const CollectionsBookmark = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CollectionsBookmark'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 512v342h-214v-342l106 64zM854 938c46 0 84-38 84-84v-512c0-46-38-86-84-86h-512c-46 0-86 40-86 86v512c0 46 40 84 86 84h512zM170 768v-598h598v-84h-598c-46 0-84 38-84 84v598h84z"
        />
      </SvgIcon>
    );
  })
);
