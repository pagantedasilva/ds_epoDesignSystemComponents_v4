import React from 'react';
import { FilterProps } from './types';
import { useFilter as BaseUseFilter } from './helpers/useFilter';
import { View } from './view';

export const useFilter = BaseUseFilter;

export const Filter = React.forwardRef((props: FilterProps, ref) => {
  return <View {...props} ref={ref} />;
});
