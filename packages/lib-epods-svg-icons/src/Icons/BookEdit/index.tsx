import React from 'react';
import { SvgIcon } from '../SvgIcon';

export const BookEdit = React.memo(
  React.forwardRef((props: any, ref: any) => {
    return (
      <SvgIcon data-testid={`${'BookEdit'}Icon`} ref={ref} {...props}>
        <path style={{ color: 'inherit' }} transform="scale(1,1)" d="M827.307 565.76l-357.973-357.973v-122.453h-213.333c-47.36 0-85.333 37.973-85.333 85.333v682.667c0 46.933 37.973 85.333 85.333 85.333h42.667v-298.667l106.667 64 106.667-64v298.667h256c46.933 0 85.333-37.973 85.333-85.333v-268.8c-9.387-5.12-18.347-11.093-26.027-18.773zM554.667 172.373v-87.040h87.040l261.547 261.12-87.040 87.467-261.547-261.547zM974.933 449.28l-56.32 56.32c-8.533 8.533-22.613 8.533-30.72 0l-41.813-41.813 87.040-87.040 41.813 41.813c8.533 8.107 8.533 22.187 0 30.72z" />
      </SvgIcon>
    );
  })
);
