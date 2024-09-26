import { Paginator as NeutralPaginator } from '@epo/epods-react-components/lib/Components/Paginator';
import React from 'react';
import { PaginatorProps } from './types';

export const Paginator = React.forwardRef((props: PaginatorProps, ref) => {
  const { ...rest } = props;

  return (
    <div className="corporate-paginator">
      <NeutralPaginator {...rest} ref={ref} paginatorTemplate="ButtonsItemsGoToCorporate" />
    </div>
  );
});
