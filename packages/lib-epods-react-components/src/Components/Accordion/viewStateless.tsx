import React from 'react';
import { StatelessAccordion, StatelessAccordionProps } from 'baseui/accordion';
import { IDummyProps } from './types';

export const StatelessView = React.forwardRef((props: IDummyProps & StatelessAccordionProps, ref: any) => {
  const { children, accordion = false, ...rest } = props;

  const getItems = () => {
    return React.Children.map(children, (child: any, index) => {
      if (!child) return;

      const itemRef = React.createRef();

      // If there is no key provided use the panel order as a default key
      const key = child.key || String(index);

      const props = {
        key,
        ref: itemRef,
        'data-key': index,
        ...child.props,
      };
      return React.cloneElement(child, props);
    });
  };

  return (
    <div ref={ref} data-epo="epo-accordion" data-testid="epo-accordion" className={props.wrapperClassName}>
      <StatelessAccordion {...rest}>{getItems()}</StatelessAccordion>
    </div>
  );
});
