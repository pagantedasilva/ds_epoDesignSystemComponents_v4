import React from 'react';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { Tag } from '../../Tag';

export const DemoTableTitleWithSearch = ({ setGlobalFilter }: { setGlobalFilter: (filter: string) => void }) => {
  return (
    <div className="p-datatable-title d-md-flex justify-content-md-between align-items-md-center ">
      <h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
      <div className="ml-l" style={{ width: '400px' }}>
        <Input
          placeholder="Global Search"
          iconBefore="search"
          onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            setGlobalFilter((e.target as HTMLInputElement).value)
          }
        />
      </div>
    </div>
  );
};

export const renderDemoAction = () => {
  return (
    <div>
      <Button iconBefore="more_vert" theme="minimal" aria-label="settings" />
    </div>
  );
};

export const actionsColumnProps = {
  body: renderDemoAction,
  align: 'center' as const,
  className: 'px-0',
  bodyStyle: { width: '48px' },
  header: (
    <div style={{ display: 'inline-block' }}>
      <Button iconBefore="settings" theme="minimal" aria-label="Table settings" />
    </div>
  ),
};

export const tagTemplate = (rowData) => {
  return (
    <Tag closeable={false} variant={'solid'} kind="neutral">
      {rowData['status']}
    </Tag>
  );
};
