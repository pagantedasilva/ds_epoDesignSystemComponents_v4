import React from 'react';
import { Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { children, accordion = false, onExpand, ...rest } = props;

  const getItems = () => {
    return React.Children.map(children, (child: any, index) => {
      if (!child) return;

      const itemRef = React.createRef();

      // If there is no key provided use the panel order as a default key
      const key = child.key || String(index);

      let _rounded = 'rounded-0';

      if (index === 0) {
        _rounded = rest.rounded ? rest.rounded + '-first' : _rounded;
      }

      if (index === React.Children.toArray(children).length - 1) {
        _rounded = rest.rounded ? rest.rounded + '-last' : _rounded;
      }

      let _hideBorderBottom = false;

      if (index !== React.Children.toArray(children).length - 1) {
        _hideBorderBottom = true;
      }

      const props = {
        ...rest,
        key,
        ref: itemRef,
        'data-key': index,
        size: rest.size,
        theme: rest.theme,
        rounded: _rounded,
        hideBorderBottom: _hideBorderBottom,
        ...child.props,
      };
      return React.cloneElement(child, props);
    });
  };

  const myRef = React.useRef<any>();

  return (
    <div ref={ref} data-epo="epo-accordion" data-testid="epo-accordion" className={props.wrapperClassName}>
      <Accordion
        {...rest}
        ref={myRef}
        accordion={accordion}
        onChange={({ expanded }) => {
          if (onExpand) {
            onExpand(expanded);
          }
        }}
      >
        {getItems()}
      </Accordion>
    </div>
  );
});
