import React, { useState } from 'react';

import { Paginator } from '../../index';
import { PaginatorProps as IDummyProps } from '../../types';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/Paginator',
  component: Paginator,
  argTypes: argTypes,
  args: {
    story: 'prod',
  },
};

export const PlaygroundLite = ({ rows = 10, ...args }: IDummyProps) => {
  const [customFirst, setCustomFirst] = useState(0);
  const [customRows, setCustomRows] = useState(rows | 10);
  const [currentPage, setCurrentPage] = useState(1);
  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage(event.page + 1);
  };

  return (
    <div className="p-m" style={{ height: '220px' }}>
      <Paginator
        totalRecords={args.totalRecords}
        first={customFirst}
        page={currentPage}
        rows={customRows}
        setCurrentPage={setCurrentPage}
        setCustomFirst={setCustomFirst}
        onPageChange={onCustomPageChange}
      />
    </div>
  );
};
