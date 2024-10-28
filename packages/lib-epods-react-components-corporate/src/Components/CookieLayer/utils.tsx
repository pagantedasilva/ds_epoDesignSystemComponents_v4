import React, { ForwardedRef } from 'react';
import { StyleObject } from 'styletron-react';
import { useStyletron } from '@epo/epods-react-components';

export type GenericSubcomponentProps<T extends React.ElementType = 'div'> = {
  children?: React.ReactNode;
  as?: T;
  styleObject?: StyleObject;
  className?: string;
} & React.ComponentPropsWithRef<T>;

const GenericSubcomponent = <T extends React.ElementType = 'div'>(
  { as, className = '', styleObject, children, ...rest }: GenericSubcomponentProps<T>,
  ref: ForwardedRef<T>
) => {
  const [css] = useStyletron();
  const Element = as || 'div';

  return (
    <Element className={`${className} ${css(styleObject)}`} {...rest} ref={ref}>
      {children}
    </Element>
  );
};

export const ForwardedGenericSubcomponent = React.forwardRef(GenericSubcomponent) as <T extends React.ElementType>(
  props: GenericSubcomponentProps<T> & { ref?: ForwardedRef<React.ElementType> }
) => React.ReactElement | null;
