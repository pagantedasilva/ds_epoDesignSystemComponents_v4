import React from 'react';
import { StyleObject, useStyletron } from 'styletron-react';
import { ComponentWrapper, ComponentWrapperTag } from './ComponentWrapper';

export type WrapperTag = ComponentWrapperTag;

export type WrapperRef<T extends WrapperTag> = T extends keyof HTMLElementTagNameMap
  ? HTMLElementTagNameMap[T]
  : HTMLElement;

export type StyledWrapperProps<T extends WrapperTag> = React.HTMLAttributes<WrapperRef<T>>;

export interface WithStyletronConfig<T extends WrapperTag, P = {}> {
  tag: T;
  styles: StyleObject | ((props: P & StyledWrapperProps<T>) => StyleObject);
  baseClassName?: string;
  displayName?: string;
}

export const createStyledWrapper = <T extends WrapperTag, P = {}>(
  config: WithStyletronConfig<T, P>
): React.ForwardRefExoticComponent<
  React.PropsWithoutRef<StyledWrapperProps<T> & P> & React.RefAttributes<WrapperRef<T>>
> => {
  // named function component with uppercase letter, required for React Hook rules (Sonarqube compliance)
  function StyledComponent(props: StyledWrapperProps<T> & P, ref: React.ForwardedRef<WrapperRef<T>>) {
    const { className = '', children, ...rest } = props;
    const [css] = useStyletron();

    const computedStyles = typeof config.styles === 'function' ? config.styles(props) : config.styles;

    return (
      <ComponentWrapper
        $as={config.tag}
        ref={ref as React.ForwardedRef<HTMLElement>}
        className={[config.baseClassName, css(computedStyles), className].filter(Boolean).join(' ')}
        {...rest}
      >
        {children}
      </ComponentWrapper>
    );
  }

  const Component = React.forwardRef(StyledComponent);
  Component.displayName = config.displayName || `Styled${config.tag}`;

  return Component;
};
