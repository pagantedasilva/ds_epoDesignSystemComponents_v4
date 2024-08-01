import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NoteAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 640h236l-236 234v-234zM682 342v84h-128v128h-84v-128h-128v-84h128v-128h84v128h128zM598 938l256-256v-512c0-46-40-84-86-84h-512c-46 0-86 38-86 84l2 684c0 46 38 84 84 84h342z"
        />
      </SvgIcon>
    );
  })
);

export const NoteAdd = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NoteAdd'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M554 640h236l-236 234v-234zM682 342v84h-128v128h-84v-128h-128v-84h128v-128h84v128h128zM598 938l256-256v-512c0-46-40-84-86-84h-512c-46 0-86 38-86 84l2 684c0 46 38 84 84 84h342z"
        />
      </SvgIcon>
    );
  })
);
