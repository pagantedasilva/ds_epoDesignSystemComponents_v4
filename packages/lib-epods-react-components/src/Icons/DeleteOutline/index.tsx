import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeleteOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 213.333c0-22.63 8.99-44.335 24.994-60.339s37.708-24.994 60.34-24.994h341.333c22.63 0 44.335 8.99 60.339 24.994s24.994 37.709 24.994 60.339v512h-512v-512zM341.333 640h341.333v-426.667h-341.333v426.667zM661.333 853.333l-42.667 42.667h-213.333l-42.667-42.667h-149.333v-85.333h597.333v85.333h-149.333z"
        />
      </SvgIcon>
    );
  })
);

export const DeleteOutline = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'DeleteOutline'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M256 213.333c0-22.63 8.99-44.335 24.994-60.339s37.708-24.994 60.34-24.994h341.333c22.63 0 44.335 8.99 60.339 24.994s24.994 37.709 24.994 60.339v512h-512v-512zM341.333 640h341.333v-426.667h-341.333v426.667zM661.333 853.333l-42.667 42.667h-213.333l-42.667-42.667h-149.333v-85.333h597.333v85.333h-149.333z"
        />
      </SvgIcon>
    );
  })
);
