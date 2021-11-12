import React from 'react';
import { SvgIcon } from '../SvgIcon';



export const FilterFunnel = React.memo(React.forwardRef((props: any, ref: any) => {
  return <SvgIcon data-testid={`${'FilterFunnel'}Icon`} ref={ref} {...props}>
    <path transform="scale(1,1)" d="M597.334 512.053v-336.213c1.707-12.8-2.56-26.453-12.373-35.413-16.64-16.64-43.52-16.64-60.16 0l-85.76 85.76c-9.813 9.813-14.082 23.040-12.375 35.413v250.453h-1.28l-245.76 314.88c-14.507 18.347-11.093 45.227 7.253 59.733 8.107 5.973 17.067 9.387 26.453 9.387h597.335c9.387 0 18.347-3.413 26.453-9.387 18.347-14.507 21.76-41.387 7.253-59.733l-245.76-314.88h-1.28z" />,
  </SvgIcon>;
}));
