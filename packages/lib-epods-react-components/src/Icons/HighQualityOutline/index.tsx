import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HighQualityOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 853.333h-597.335c-47.36 0-85.333-38.4-85.333-85.333v-512c0-46.933 37.973-85.333 85.333-85.333h597.335c46.933 0 85.333 38.4 85.333 85.333v512c0 46.933-38.4 85.333-85.333 85.333zM810.667 256h-597.335v512h597.335v-512zM319.998 469.333h85.335v-85.333h64v256h-64v-106.667h-85.335v106.667h-64v-256h64v85.333zM597.333 384h32v-64h64v64h32c23.467 0 42.667 19.2 42.667 42.667v170.667c0 23.467-19.2 42.667-42.667 42.667h-128c-23.467 0-42.667-19.2-42.667-42.667v-170.667c0-23.467 19.2-42.667 42.667-42.667zM618.667 576h85.333v-128h-85.333v128z"
        />
      </SvgIcon>
    );
  })
);

export const HighQualityOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'HighQualityOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M810.667 853.333h-597.335c-47.36 0-85.333-38.4-85.333-85.333v-512c0-46.933 37.973-85.333 85.333-85.333h597.335c46.933 0 85.333 38.4 85.333 85.333v512c0 46.933-38.4 85.333-85.333 85.333zM810.667 256h-597.335v512h597.335v-512zM319.998 469.333h85.335v-85.333h64v256h-64v-106.667h-85.335v106.667h-64v-256h64v85.333zM597.333 384h32v-64h64v64h32c23.467 0 42.667 19.2 42.667 42.667v170.667c0 23.467-19.2 42.667-42.667 42.667h-128c-23.467 0-42.667-19.2-42.667-42.667v-170.667c0-23.467 19.2-42.667 42.667-42.667zM618.667 576h85.333v-128h-85.333v128z"
        />
      </SvgIcon>
    );
  })
);
