import * as React from 'react';

import { View } from './view';
import { IDummyProps } from './types';

export type ApplicationNumberProps = IDummyProps;

export const ApplicationNumber = (props: IDummyProps) => {
  return <View {...props} />;
};
