import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LinkedCamera'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768c48 0 86-38 86-86h56c0 78-64 142-142 142v-56zM512 214c118 0 214 94 214 212s-96 214-214 214-214-96-214-214 96-212 214-212zM726 640h212v-470c0-46-38-84-84-84h-684c-46 0-84 38-84 84v512c0 46 38 86 84 86h136l78 86h256v-128c48 0 86-38 86-86zM682 882v56c142 0 256-114 256-256h-56c0 110-90 200-200 200zM376 426c0 76 60 138 136 138s136-62 136-138-60-136-136-136-136 60-136 136z"
        />
      </SvgIcon>
    );
  })
);

export const LinkedCamera = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'LinkedCamera'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M682 768c48 0 86-38 86-86h56c0 78-64 142-142 142v-56zM512 214c118 0 214 94 214 212s-96 214-214 214-214-96-214-214 96-212 214-212zM726 640h212v-470c0-46-38-84-84-84h-684c-46 0-84 38-84 84v512c0 46 38 86 84 86h136l78 86h256v-128c48 0 86-38 86-86zM682 882v56c142 0 256-114 256-256h-56c0 110-90 200-200 200zM376 426c0 76 60 138 136 138s136-62 136-138-60-136-136-136-136 60-136 136z"
        />
      </SvgIcon>
    );
  })
);
