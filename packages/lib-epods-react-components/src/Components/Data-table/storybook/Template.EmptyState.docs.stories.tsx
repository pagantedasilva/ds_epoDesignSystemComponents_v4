import React from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Feedback } from '../../Feedback';

export default {
  title: 'Information/DataTable/Template',
  component: DataTable,
};

export const EmptyState = () => {
  const emptyMessage = (
    <Feedback
      text={
        <span>
          Please add at least one <b>signature</b>
        </span>
      }
      kind="info"
      phantom
      closeable={false}
      displayTitleOnTooltip
      className="w-100"
    />
  );

  return (
    <DataTable emptyMessage={emptyMessage}>
      <Column header="Signature" />
      <Column header="Function of person signing" />
      <Column header="Date" />
      <Column header="Action" />
    </DataTable>
  );
};
