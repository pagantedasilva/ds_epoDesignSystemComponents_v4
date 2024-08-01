import * as React from 'react';

import { View } from './view';
import { IDummyProps } from './types';

export type AppSwitcherProps = IDummyProps;

export const AppSwitcher = (props: AppSwitcherProps) => {
  return <View {...props} />;
};
