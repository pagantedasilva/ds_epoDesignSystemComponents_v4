import React from 'react';
import { filterRadioItems } from '../helpers/mockData';
import { Filter, useFilter } from '../index';
import { Datepicker } from '@epo/epods-react-components/lib/Components/Datepicker';
import { useStyletron } from 'styletron-react';

export default {
  title: 'Forms/Filter/Variants',
  component: Filter,
};

export const DatePicker = (props: any) => {
  const { items, toggleItem } = useFilter(filterRadioItems);

  const [css] = useStyletron();

  const datePickerItems = [
    { id: '1', label: 'Label' },
    { id: '2', label: 'Label' },
  ];

  return (
    <Filter items={items} type="radio" onItemSelect={({ item: { id } }) => toggleItem(id, 'radio')} {...props}>
      <div
        className={css({
          borderTop: '1px solid var(--epods--color-border)',
          display: 'flex',
          flexDirection: 'column',
          paddingTop: 'var(--epods--space-inset-s2)',
          gap: 'var(--epods--space-inset-s2)',
        })}
      >
        {datePickerItems.map(({ id, label }) => (
          <div
            key={id}
            className={css({
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--epods--space-inset-xs)',
              fontSize: 'var(--epods--font-size-h6)',
              color: 'var(--epods--color-text-label)',
            })}
          >
            {label}
            <Datepicker />
          </div>
        ))}
      </div>
    </Filter>
  );
};
