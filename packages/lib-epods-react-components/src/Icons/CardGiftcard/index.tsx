import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CardGiftcard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 426v256h-218l90-120-70-50c-48.076 65.258-96.637 130.029-144 196-47.366-65.967-95.923-130.744-144-196l-70 50 90 120h-218v-256h684zM854 214v84h-684v-84h684zM384 854c-24 0-42-20-42-44s18-42 42-42 42 18 42 42-18 44-42 44zM640 854c-24 0-42-20-42-44s18-42 42-42 42 18 42 42-18 44-42 44zM854 768c48 0 84-38 84-86v-468c0-48-36-86-84-86h-684c-48 0-84 38-84 86v468c0 48 36 86 84 86h94c-4 14-8 28-8 42 0 70 58 128 128 128 44 0 82-22 106-56l22-30 22 30c24 34 62 56 106 56 70 0 128-58 128-128 0-14-4-28-8-42h94z"
        />
      </SvgIcon>
    );
  })
);

export const CardGiftcard = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'CardGiftcard'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M854 426v256h-218l90-120-70-50c-48.076 65.258-96.637 130.029-144 196-47.366-65.967-95.923-130.744-144-196l-70 50 90 120h-218v-256h684zM854 214v84h-684v-84h684zM384 854c-24 0-42-20-42-44s18-42 42-42 42 18 42 42-18 44-42 44zM640 854c-24 0-42-20-42-44s18-42 42-42 42 18 42 42-18 44-42 44zM854 768c48 0 84-38 84-86v-468c0-48-36-86-84-86h-684c-48 0-84 38-84 86v468c0 48 36 86 84 86h94c-4 14-8 28-8 42 0 70 58 128 128 128 44 0 82-22 106-56l22-30 22 30c24 34 62 56 106 56 70 0 128-58 128-128 0-14-4-28-8-42h94z"
        />
      </SvgIcon>
    );
  })
);
