import React from 'react';
import { filtersSortByUiOrder } from '../../../../../../utils/filtersSortByUiOrder.Helper';
import { prepareMultiFields } from '../../../../../Events/utils';
import FilterName from './FilterName';
import FilterValue from './FilterValue';
import { IFilters } from '../SessionEvents.types';

interface Props {
  filters: IFilters;
}
const testId = 'inner-submenu-filter';
const Filters = (props: Props) => {
  const filters = prepareMultiFields(props.filters);

  return (
    <>
      {filtersSortByUiOrder(filters)?.map(([name, value]) => {
        return (
          <div key={`${testId}-${name}`} data-testid={testId}>
            <div>
              <FilterName filterName={name} />
              <FilterValue filterName={name} filterEntries={value} />
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Filters;
