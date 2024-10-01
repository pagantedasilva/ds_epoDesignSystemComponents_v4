import { Paginator as NeutralPaginator } from '@epo/epods-react-components/lib/Components/Paginator';
import React from 'react';
import { PaginatorProps } from './types';
import * as meta from '../../meta-data.json';

export const Paginator = React.forwardRef((props: PaginatorProps, ref) => {
  const { ...rest } = props;

  return (
    <div
      className="corporate-paginator"
      data-epo={`epo-paginator-${meta.version}`}
      {...{ part: `epo-paginator-${meta.version}` }}
    >
      <NeutralPaginator {...rest} ref={ref} paginatorTemplate="ButtonsItemsGoToCorporate" />
    </div>
  );
});
