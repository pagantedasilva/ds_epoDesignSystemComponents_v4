import React from 'react';
import { filterRadioItems } from '../helpers/mockData';
import { Filter, useFilter } from '../index';

export default {
  title: 'Forms/Filter/Variants',
  component: Filter,
};

export const Radio = (props: any) => {
  const { items, toggleItem } = useFilter(filterRadioItems);

  return <Filter items={items} type="radio" onItemSelect={({ item: { id } }) => toggleItem(id, 'radio')} {...props} />;
};
