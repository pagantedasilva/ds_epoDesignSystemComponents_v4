import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MailboxOpenOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 554.667h256v-170.667h-85.333v85.333h-170.667v85.333zM768 853.333h-426.667c-117.821 0-213.333-95.513-213.333-213.333v0-384h-85.333v-85.333h853.333c47.128 0 85.333 38.205 85.333 85.333v0 384c0 117.821-95.513 213.333-213.333 213.333v0zM469.333 256h-256v384c0 70.692 57.308 128 128 128v0c70.692 0 128-57.308 128-128v0-384zM896 256h-341.333v384c0 46.080-14.933 91.307-42.667 128h256c70.692 0 128-57.308 128-128v0-384z"
        />
      </SvgIcon>
    );
  })
);

export const MailboxOpenOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MailboxOpenOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M597.333 554.667h256v-170.667h-85.333v85.333h-170.667v85.333zM768 853.333h-426.667c-117.821 0-213.333-95.513-213.333-213.333v0-384h-85.333v-85.333h853.333c47.128 0 85.333 38.205 85.333 85.333v0 384c0 117.821-95.513 213.333-213.333 213.333v0zM469.333 256h-256v384c0 70.692 57.308 128 128 128v0c70.692 0 128-57.308 128-128v0-384zM896 256h-341.333v384c0 46.080-14.933 91.307-42.667 128h256c70.692 0 128-57.308 128-128v0-384z"
        />
      </SvgIcon>
    );
  })
);
