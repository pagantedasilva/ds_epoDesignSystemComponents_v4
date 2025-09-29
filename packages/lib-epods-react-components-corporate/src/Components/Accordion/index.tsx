import React, { ReactElement, Children, cloneElement } from 'react';
export { Accordion as BaseAccordion } from '@epo/epods-react-components/lib/Components/Accordion';
import {
  Accordion as BaseAccordion,
  AccordionProps as AccordionPropsBase,
} from '@epo/epods-react-components/lib/Components/Accordion';

export type AccordionProps = Omit<
  AccordionPropsBase,
  'theme' | 'rounded' | 'contentBackground' | 'secondLevel' | 'transparentContent'
> & {
  children: React.ReactNode;
};

export const Accordion = ({ children, ...rest }: AccordionProps) => {
  const enhancedChildren = Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      return cloneElement(child as ReactElement, {
        rounded: 'rounded',
      });
    }
    return child;
  });

  return <BaseAccordion {...rest}>{enhancedChildren}</BaseAccordion>;
};
