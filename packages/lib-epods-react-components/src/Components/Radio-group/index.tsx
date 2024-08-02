import React from 'react';
import { Radio } from '../Radio';
import { IItemType, ISmartProps } from './types';
import { View } from './view';

export type RadioGroupProps = Omit<ISmartProps, 'css'>;

export const RadioGroup = React.forwardRef((props: RadioGroupProps, ref: any) => {
  const { items, size, textDisplayMode, ...rest } = props;
  return (
    <View {...rest} ref={ref}>
      {items?.map((item: IItemType, _index: number) => (
        <Radio key={_index} size={size} textDisplayMode={textDisplayMode} {...item}>
          {item.label}
        </Radio>
      ))}
      {props.children}
    </View>
  );
});
