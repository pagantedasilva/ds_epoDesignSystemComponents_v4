import React from 'react';
import { Radio } from '../Radio';
import { IItemType, ISmartProps } from './types';
import { View } from './view';

export type RadioGroupProps = Omit<ISmartProps, 'css'>;

export const RadioGroup = React.forwardRef((props: RadioGroupProps, ref: any) => {
  const { items, size, textDisplayMode, warning, ...rest } = props;
  return (
    <View {...rest} ref={ref}>
      {items?.map((item: IItemType) => (
        <Radio key={`radio-${item.value}`} size={size} textDisplayMode={textDisplayMode} warning={warning} {...item}>
          {item.label}
        </Radio>
      ))}
      {React.Children.map(props.children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { warning: (child.props as any).warning ?? warning } as any)
          : child
      )}
    </View>
  );
});
