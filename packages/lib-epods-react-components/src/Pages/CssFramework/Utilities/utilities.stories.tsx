import React from 'react';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Column, DataTable } from '../../../Components/Data-table';
import { dataClasses } from './utilities_table.min';
import { Input } from '../../../Components/Input';
import { Button } from '../../../Components/Button';
export default {
  title: 'CssFramework/Utilities',
  parameters: {
    docs: {
      page: () => (
        <div className="">
          <style>
            {`
                        .bd-example-border-utils [class^="border"] {
                            display: inline-block;
                            width: 50px;
                            height: 50px;
                            margin: 2px;
                            background-color: #f5f5f5;
                        }
                        `}
          </style>
          <Utilities />
        </div>
      ),
    },
  },
};

const CodeTemplate = (props) => {
  const [openDetail, setOpenDetail] = React.useState<any>(false);
  return (
    <>
      <span className="p-column-title">Definition</span>
      <div
        onClick={() => {
          setOpenDetail(true);
        }}
        onMouseLeave={() => {
          //setOpenDetail(false)
        }}
      >
        {!openDetail ? (
          <p className="text-regular w-100 text-ellipsis-1 text-wrap rounded hoverable">{props.value.definition}</p>
        ) : (
          <pre className="text-break-spaces">{props.value.definition}</pre>
        )}
      </div>
    </>
  );
};

export const Utilities = () => {
  const [globalFilter, setGlobalFilter] = React.useState<any>(null);
  const header = (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: 'var(--epods--space-inset-base-m)',
          alignItems: 'center',
        }}
      >
        <h2 style={{ fontWeight: 'bold' }}>CSS utilities</h2>
        <div style={{ width: '400px', marginLeft: '40px' }}>
          <Input
            placeholder="Global Search"
            iconBefore="search"
            onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
          />
        </div>
      </div>
    </>
  );

  const nameTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Name</span>
        <p className="text-semibold mr-l" style={{ whiteSpace: 'break-spaces' }}>
          {value.label}
        </p>
      </>
    );
  };

  return (
    <DataTable
      value={dataClasses}
      header={header}
      globalFilter={globalFilter}
      emptyMessage="No classnames found"
      paginatorTemplate={'Label'}
      rowsPerPage={25}
      alwaysShowPaginator={true}
      paginator={true}
      tableClassName="table-layout-auto"
      className="w-auto"
    >
      <Column field="label" header="Class name" body={nameTemplate} />
      <Column field="definition" header="Class definition" body={(value) => <CodeTemplate value={value} />} />
    </DataTable>
  );
};
