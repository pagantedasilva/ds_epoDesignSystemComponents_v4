import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContactMail'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 512v256h-340v-256h340zM598 256v42c0 86-170 132-256 132s-256-46-256-132v-42h512zM342 768c-70 0-128-58-128-128s58-128 128-128 128 58 128 128-58 128-128 128zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-852c-46 0-86 40-86 86v596c0 46 40 86 86 86h852zM896 682l-128-84-128 84v44l128-86 128 86v-44z"
        />
      </SvgIcon>
    );
  })
);

export const ContactMail = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'ContactMail'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M938 512v256h-340v-256h340zM598 256v42c0 86-170 132-256 132s-256-46-256-132v-42h512zM342 768c-70 0-128-58-128-128s58-128 128-128 128 58 128 128-58 128-128 128zM938 896c46 0 86-40 86-86v-596c0-46-40-86-86-86h-852c-46 0-86 40-86 86v596c0 46 40 86 86 86h852zM896 682l-128-84-128 84v44l128-86 128 86v-44z"
        />
      </SvgIcon>
    );
  })
);
