import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Asterisk'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 469.333h-281.6l200.533-200.533-59.733-59.733-200.533 200.533v-281.6h-85.333v285.867l-200.533-200.533-59.733 59.733 192 196.267h-273.067v85.333h281.6l-200.533 200.533 59.733 59.733 200.533-200.533v281.6h85.333v-273.067l196.267 196.267 59.733-64-200.533-200.533h285.867v-85.333z"
        />
      </SvgIcon>
    );
  })
);

export const Asterisk = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'Asterisk'}Icon`} ref={ref} {...props}>
        <path
          style={{ color: 'inherit' }}
          transform="scale(1,1)"
          d="M896 469.333h-281.6l200.533-200.533-59.733-59.733-200.533 200.533v-281.6h-85.333v285.867l-200.533-200.533-59.733 59.733 192 196.267h-273.067v85.333h281.6l-200.533 200.533 59.733 59.733 200.533-200.533v281.6h85.333v-273.067l196.267 196.267 59.733-64-200.533-200.533h285.867v-85.333z"
        />
      </SvgIcon>
    );
  })
);
