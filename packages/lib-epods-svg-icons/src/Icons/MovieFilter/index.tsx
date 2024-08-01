import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MovieFilter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M722 514l88 40-88 40-40 88-40-88-88-40 88-40 40-88zM480 374l118 52-118 54-54 118-52-118-118-54 118-52 52-118zM768 854h170v-598c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h44l84-128h128l-84 128h84l86-128h128l-86 128h86l86-128h128z"
        />
      </SvgIcon>
    );
  })
);

export const MovieFilter = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'MovieFilter'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M722 514l88 40-88 40-40 88-40-88-88-40 88-40 40-88zM480 374l118 52-118 54-54 118-52-118-118-54 118-52 52-118zM768 854h170v-598c0-46-38-86-84-86h-684c-46 0-84 40-84 86v512c0 46 38 86 84 86h44l84-128h128l-84 128h84l86-128h128l-86 128h86l86-128h128z"
        />
      </SvgIcon>
    );
  })
);
