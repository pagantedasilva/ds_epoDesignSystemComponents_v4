import { View } from './view';
import { StatelessView } from './viewStateless';
import { ISmartProps } from './types';
import React from 'react';
import { StatelessAccordionProps } from 'baseui/accordion/types';

export type AccordionProps = Omit<ISmartProps, 'css'>;

export const Accordion = React.forwardRef((props: AccordionProps, ref: any) => {
  return <View {...props} ref={ref} />;
});

export const StatelessAccordion = React.forwardRef((props: AccordionProps & StatelessAccordionProps, ref: any) => {
  return <StatelessView {...props} ref={ref} />;
});
