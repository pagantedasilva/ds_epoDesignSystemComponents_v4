import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '..';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Dropdown } from '../../Dropdown';
import { dataCars, data, leads, sales, scrollData } from '../exampleData';
import { useStyletron } from '../../../Themes';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, DocsStory, SourceContainer } from '@storybook/addon-docs/blocks';

export default {
  title: 'Information/DataTable/Beharvious/ColumnsReorder',
  component: DataTable,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
	const [css] = useStyletron();
	return (
		<div style={{ width: '500px' }}>
			<DataTable value={dataCars} resizableColumns={true} columnResizeMode="fit">
				<Column field="vin" header="Vin" style={{ width: '20%' }} />
				<Column field="year" header="Year" style={{ width: '40%' }} />
				<Column field="brand" header="Brand" style={{ width: '20%' }} />
				<Column field="color" header="Color" className={css({ width: 'auto !important' })} />
			</DataTable>
		</div>
	);
};`,
      },
    },
  },
};

const Example = (props: any) => {
  const [items, setItems] = useState(props.value);
  const [selectedRows, setSelectedRows] = useState(null);
  const [globalFilter, setGlobalFilter] = useState<any>(null);
  const toast = useRef<any>(null);
  const dt = useRef<any>(null);

  useEffect(() => {
    setItems(props.value);
  }, [props.value]);

  const onColReorder = () => {
    toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
  };

  const actionTemplate = () => {
    return (
      <div>
        <Button iconBefore="more_vert" theme="minimal"></Button>
      </div>
    );
  };

  const tagTemplate = (rowData: any) => {
    return (
      <Tag closeable={false} variant={'solid'} kind="neutral">
        {rowData['status']}
      </Tag>
    );
  };
  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTable
          forwardedRef={dt}
          value={items}
          //globalFilter={globalFilter}
          emptyMessage="No records found"
          className="p-datatable-responsive-demo"
          //onSelectionChange={(e: any) => setSelectedRows(e.value)}
          reorderableColumns
          onColReorder={onColReorder}
        >
          <Column field="name" header="Name" reorderable={false} />
          <Column field="country" header="Country" reorderable={false} />
          <Column field="representative" header="Representative" />
          <Column field="date" header="Date" />
          <Column field="status" header="Status" />
          <Column field="phone" header="Phone" />
        </DataTable>
      </div>
    </div>
  );
};

export const DragAndDrop = () => <Example value={leads} />;
