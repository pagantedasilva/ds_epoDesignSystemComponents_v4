import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Keyboard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 598v84h-84v-84h84zM810 470v84h-84v-84h84zM682 598v84h-84v-84h84zM682 470v84h-84v-84h84zM682 298v86h-340v-86h340zM298 598v84h-84v-84h84zM298 470v84h-84v-84h84zM342 554v-84h84v84h-84zM342 682v-84h84v84h-84zM470 554v-84h84v84h-84zM470 682v-84h84v84h-84zM854 810c46 0 84-38 84-84v-428c0-46-38-84-84-84h-684c-46 0-84 38-84 84v428c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);

export const Keyboard = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Keyboard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810 598v84h-84v-84h84zM810 470v84h-84v-84h84zM682 598v84h-84v-84h84zM682 470v84h-84v-84h84zM682 298v86h-340v-86h340zM298 598v84h-84v-84h84zM298 470v84h-84v-84h84zM342 554v-84h84v84h-84zM342 682v-84h84v84h-84zM470 554v-84h84v84h-84zM470 682v-84h84v84h-84zM854 810c46 0 84-38 84-84v-428c0-46-38-84-84-84h-684c-46 0-84 38-84 84v428c0 46 38 84 84 84h684z"
        />
      </SvgIcon>
    );
  })
);
