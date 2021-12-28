import React from 'react';
import { SvgIcon } from '../SvgIcon';



export const FilterFunnelOutline = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'FilterFunnelOutline'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="M639.996 175.787c1.707-12.8-2.56-26.453-12.373-35.413-16.64-16.64-43.52-16.64-60.16 0l-171.095 171.093c-9.813 9.813-14.080 23.040-12.373 35.413v218.453l-204.373 261.547c-14.507 18.347-11.093 45.227 7.253 59.733 8.107 5.973 17.067 9.387 26.453 9.387h597.335c9.387 0 18.347-3.413 26.453-9.387 18.347-14.507 21.76-41.387 7.253-59.733l-204.373-261.547v-389.547zM300.367 810.667l168.962-215.893v-235.52l85.333-85.333v321.28l168.96 215.467h-423.255z" />,
  </SvgIcon>;
}));
