import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Traffic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 640c48 0 86 40 86 86 0 48-40 84-86 84-48 0-86-36-86-84 0-46 38-86 86-86zM512 426c48 0 86 40 86 86s-40 86-86 86c-48 0-86-40-86-86s38-86 86-86zM512 214c48 0 86 38 86 84s-40 86-86 86c-48 0-86-40-86-86s38-84 86-84zM854 598c0-80-54-146-128-166v-48h128c0-80-54-144-128-164v-50c0-24-20-42-44-42h-340c-24 0-44 18-44 42v50c-74 20-128 84-128 164h128v48c-74 20-128 86-128 166h128v48c-74 20-128 84-128 164h128v44c0 24 20 42 44 42h340c24 0 44-18 44-42v-44h128c0-80-54-144-128-164v-48h128z"
        />
      </SvgIcon>
    );
  })
);

export const Traffic = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Traffic'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M512 640c48 0 86 40 86 86 0 48-40 84-86 84-48 0-86-36-86-84 0-46 38-86 86-86zM512 426c48 0 86 40 86 86s-40 86-86 86c-48 0-86-40-86-86s38-86 86-86zM512 214c48 0 86 38 86 84s-40 86-86 86c-48 0-86-40-86-86s38-84 86-84zM854 598c0-80-54-146-128-166v-48h128c0-80-54-144-128-164v-50c0-24-20-42-44-42h-340c-24 0-44 18-44 42v50c-74 20-128 84-128 164h128v48c-74 20-128 86-128 166h128v48c-74 20-128 84-128 164h128v44c0 24 20 42 44 42h340c24 0 44-18 44-42v-44h128c0-80-54-144-128-164v-48h128z"
        />
      </SvgIcon>
    );
  })
);
