import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotesOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 874.667l-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64v-853.333l64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64v853.333l-64-64zM213.333 209.493v605.013h597.333v-605.013h-597.333zM597.333 384h-341.333v-85.333h341.333v85.333zM256 554.667h512v-85.333h-512v85.333zM768 725.333h-512v-85.333h512v85.333z"
        />
      </SvgIcon>
    );
  })
);

export const NotesOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'NotesOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M832 874.667l-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64-64-64-64 64v-853.333l64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64 64 64 64-64v853.333l-64-64zM213.333 209.493v605.013h597.333v-605.013h-597.333zM597.333 384h-341.333v-85.333h341.333v85.333zM256 554.667h512v-85.333h-512v85.333zM768 725.333h-512v-85.333h512v85.333z"
        />
      </SvgIcon>
    );
  })
);
