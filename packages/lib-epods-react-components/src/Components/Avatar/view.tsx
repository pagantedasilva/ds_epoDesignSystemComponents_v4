import { mergeOverrides } from 'baseui';
import { Avatar } from 'baseui/avatar';
import React from 'react';
import { overrides as customOverrides } from './overrides';
import { IDummyProps } from './types';

export const View = (props: IDummyProps, ref: any) => {
  const { overrides, size = 'default', ...rest } = props;

  const getFirstAndLastName = (name = '') => {
    const nameArr = name.split(' ');
    if (nameArr.length > 1) {
      return nameArr[0] + ' ' + nameArr[nameArr.length - 1];
    }
    return name;
  };

  return (
    <Avatar
      {...rest}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
      name={getFirstAndLastName(props.name)}
    />
  );
};
