import React, { useRef, useState } from 'react';
import { DataTableCorporate } from '..';
import { Button } from '../../Button';
import { Column } from '../../../../../lib-epods-react-components/src/Components/Column'
import { Datepicker } from '../../../../../lib-epods-react-components/src/Components/Datepicker';
import { Dropdown } from '../../Dropdown';
import { Input } from '../../Input';
import { Tag } from '../../Tag';
import { CarsData, dataCars, leads, statuses } from './mockData/exampleData';
import { carBrands } from '../../../../../lib-epods-react-components/src/Components/Data-tree/storybook/exampleData';

interface Option {
  readonly id?: string | number;
  readonly label?: React.ReactNode;
  readonly disabled?: boolean;
  readonly clearableValue?: boolean;
  readonly isCreatable?: boolean;
  readonly __optgroup?: string;
  [others: string]: any;
}

type Value = ReadonlyArray<Option>;

export default {
  title: 'Information/DataTable',
  component: DataTableCorporate,
};

export const Info = () => {
  return (
    <DataTableCorporate value={dataCars} tableStyle={{ minWidth: '50rem' }}>
      <Column
        field="vin"
        header="Lorem Ipsum is simply dummy text of the printing and typesetting industry"
        style={{ width: '25%' }}
        sortable
      />
      <Column field="year" header="Year" style={{ width: '25%' }} sortable />
      <Column field="brand" header="Brand" style={{ width: '25%' }} sortable />
      <Column field="color" header="Color" style={{ width: '25%' }} sortable />
    </DataTableCorporate>
  );
};

export const Default = () => {
  const [selectedRows, setSelectedRows] = useState([]);
  const [globalFilter, setGlobalFilter] = useState<any>(null);

  const header = (
    <div className="p-datatable-title p-datatable-divider">
      <h3 style={{ fontWeight: 'bold' }}>Simple table</h3>
      <div style={{ width: '400px', marginLeft: '40px' }}>
        <Input
          placeholder="Global Search"
          //iconBefore="search"
          onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
        />
      </div>
    </div>
  );

  const actionTemplate = () => {
    return <Button iconBefore="more_vert" theme="minimal"></Button>;
  };
  const tagTemplate = (rowData: any) => {
    return (
      <Tag closeable={false} /* variant={'solid'}  kind="neutral"*/>
        {rowData['status']}
      </Tag>
    );
  };

  const dropdownTemplate = (props) => {
    const options = [
      { label: 'AntiqueWhite', id: '#FAEBD7' },
      { label: 'Aqua', id: '#00FFFF' },
      { label: 'Aquamarine', id: '#7FFFD4' },
      { label: 'Azure', id: '#F0FFFF' },
      { label: 'Beige', id: '#F5F5DC' },
    ];

    const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
    return (
      <div style={{ width: '120px' }}>
        <Dropdown
          key={props.id}
          value={value}
          onChange={(params) => setValue(params.value)}
          options={options}
          overrides={{
            DropdownContainer: {
              style: () => ({
                width: `400px`,
              }),
            },
          }}
        ></Dropdown>
      </div>
    );
  };

  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTableCorporate
          dataKey="id"
          value={leads}
          showGridlines
          header={header}
          globalFilter={globalFilter}
          emptyMessage="No records found"
          selectionMode="multiple"
          filterDisplay="row"
          selection={selectedRows}
          onSelectionChange={(e: any) => setSelectedRows(e.value)}
        >
          <Column field="status" header="Status" body={(data) => dropdownTemplate(data)} sortable={true} />
          <Column
            field="name"
            header="Name"
            sortable={true}
            filter
            showFilterMenu={false}
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
          />
          <Column
            field="country"
            header="Country"
            sortable={true}
            filter
            showFilterMenu={false}
            filterPlaceholder="Search by country"
            filterMatchMode="contains"
          />
          <Column
            field="representative"
            header="Representative"
            sortable={true}
            filter
            showFilterMenu={false}
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
          />
          <Column field="date" header="Date" sortable={true} filter filterPlaceholder="Search by date" />
          <Column
            field="status"
            header="Status"
            body={tagTemplate}
            sortable={true}
            filter
            showFilterMenu={false}
            filterPlaceholder="Search by country"
          />
          <Column
            field="phone"
            header="Phone"
            sortable={true}
            filter
            filterPlaceholder="Search by phone"
            showFilterMenu={false}
            filterMatchMode="contains"
          />
          <Column
            body={actionTemplate}
            align="center"
            bodyStyle={{ width: '8em' }}
            header={
              <div style={{ display: 'inline-block' }}>
                <Button iconBefore="settings" theme="minimal"></Button>
              </div>
            }
          />
        </DataTableCorporate>
      </div>
    </div>
  );
};

export const Filter = () => {
  const [selectedBrand, setSelectedBrand] = useState<any>([]);
  const onBrandChange = (event: any, options) => {
    if (event.value.length == 0) {
      setSelectedBrand([]);
      options.filterApplyCallback([]);
    } else {
      setSelectedBrand([event.value[0]]);
      options.filterApplyCallback([event.value[0].label]);
    }
  };
  const brandFilter = (options) => {
    return (
      <Dropdown
        placeholder="Select a Brand"
        value={selectedBrand}
        options={carBrands}
        onChange={(e) => onBrandChange(e, options)}
        //clearable
      />
    );
  };
  return (
    <>
      <DataTableCorporate value={dataCars} emptyMessage="No records found" filterDisplay="row">
        <Column
          field="year"
          header="Year"
          filter
          showFilterMenu={false}
          showClearButton={false}
          filterMatchMode="contains"
          filterPlaceholder="Year contains"
          style={{ width: '33%' }}
        />
        <Column
          field="brand"
          filter
          filterElement={(options) => brandFilter(options)}
          header="Brand"
          showFilterMenu={false}
          showClearButton={false}
          filterMatchMode="contains"
          filterPlaceholder="Brand contains"
          style={{ width: '33%' }}
        />
        <Column
          field="color"
          filter
          header="Color"
          showFilterMenu={false}
          showClearButton={false}
          filterMatchMode="contains"
          filterPlaceholder="Color contains"
          style={{ width: '33%' }}
        />
      </DataTableCorporate>
    </>
  );
};

export const Template = () => {
  const [cars] = useState<CarsData[]>(dataCars);

  const colorTemplate = (data: CarsData) => <span style={{ color: data['color'] }}>{data['color']}</span>;

  const brandTemplate = (data: CarsData) => <strong>{data.brand}</strong>;

  const actionTemplate = () => <Button iconBefore="more_vert" theme="minimal" aria-label="row settings"></Button>;

  const carCount = cars ? cars.length : 0;

  const header = (
    <div className="p-datatable-title p-datatable-divider">
      <h3>List of cars</h3>
      <div>
        <Button iconBefore="mode_edit" aria-label="edit mode toggle"></Button>
      </div>
    </div>
  );

  const footer = <b>{`There are ${carCount} cars`}</b>;

  return (
    <DataTableCorporate value={cars} header={header} footer={footer} showGridlines>
      <Column field="vin" header="Vin" />
      <Column field="year" header="Year" />
      <Column field="brand" header="Brand" body={brandTemplate} align="center" />
      <Column field="color" header="Color" body={colorTemplate} />
      <Column
        body={actionTemplate}
        bodyStyle={{ textAlign: 'center', width: '8em' }}
        alignHeader="center"
        header={
          <div style={{ display: 'inline-block' }}>
            <Button iconBefore="settings" theme="secondary" aria-label="global settings"></Button>
          </div>
        }
      />
    </DataTableCorporate>
  );
};

export const MultipleFilters = () => {
  const items = leads;
  const [selectedRows, setSelectedRows] = useState([]);
  const [globalFilter, setGlobalFilter] = useState<any>(null);
  const [selectedStatus, setSelectedStatus] = useState<any>(null);

  const dt = useRef<any>(null);

  const header = (
    <div style={{ textAlign: 'left', display: 'flex', justifyContent: 'space-between' }}>
      <h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
      <div style={{ width: '400px', marginLeft: '40px' }}>
        <Input
          clearable
          placeholder="Global Search"
         // iconBefore="search"
          onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
        />
      </div>
    </div>
  );
  const actionTemplate = () => {
    return (
      <div>
        <Button iconBefore="more_vert" theme="minimal"></Button>
      </div>
    );
  };
  const tagTemplate = (rowData: any) => {
    return (
      <Tag closeable={false} /* variant={'solid'} kind="neutral" */>
        {rowData['status']}
      </Tag>
    );
  };
  const onStatusChange = (event: any) => {
    if (event.value.length) {
      setSelectedStatus([event.value[0]]);
    }
  };
  const statusFilter = (
    <Dropdown
      placeholder="Select a Status"
      value={selectedStatus}
      options={statuses}
      onChange={onStatusChange}
      //clearable
    />
  );
  const formatDate = (date: any) => {
    return date.toLocaleDateString().replace(/\//g, '.');
  };
  const filterDate = (value: any, filter: any) => {
    if (filter === undefined || filter === null) {
      return true;
    }

    if (value === undefined || value === null) {
      return false;
    }
    return value === filter;
  };
  const onDateChange = (event: any) => {
    if (event.date instanceof Date) {
      const date = formatDate(event.date);
      dt?.current?.filter(date, 'date', 'custom');
    } else {
      dt?.current?.filter([], 'date', 'custom');
    }
  };
  const dateFilter = (
    <Datepicker
      clearable
      onChange={(change: any) => onDateChange(change)}
      onClose={() => console.log('Datepicker - onClose is called')}
    />
  );
  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTableCorporate
          value={items}
          showGridlines
          header={header}
          globalFilter={globalFilter}
          emptyMessage="No records found"
          className="p-datatable-responsive-demo"
          selectionMode="multiple"
          selection={selectedRows}
          onSelectionChange={(e: any) => setSelectedRows(e.value)}
        >
          <Column selectionMode="multiple" style={{ width: '3em', borderRight: 'none' }} />
          <Column
            field="name"
            header="Name"
            sortable={true}
            filter
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
            style={{ borderLeft: 'none' }}
          />
          <Column
            field="country"
            header="Country"
            sortable={true}
            filter
            filterPlaceholder="Search by country"
            filterMatchMode="contains"
          />
          <Column
            field="representative"
            header="Representative"
            sortable={true}
            filter
            filterPlaceholder="Search by name"
            filterMatchMode="contains"
          />
          <Column
            field="date"
            header="Date"
            sortable={true}
            filter
            filterElement={dateFilter}
            filterFunction={filterDate}
          />
          <Column
            field="status"
            header="Status"
            body={tagTemplate}
            sortable={true}
            filter
            filterElement={statusFilter}
          />
          <Column
            field="phone"
            header="Phone"
            sortable={true}
            filter
            filterPlaceholder="Search by phone"
            filterMatchMode="contains"
          />
          <Column
            body={actionTemplate}
            align="center"
            style={{ width: '8em' }}
            header={
              <div style={{ display: 'inline-block' }}>
                <Button iconBefore="settings" theme="minimal" aria-label="global settings"></Button>
              </div>
            }
          />
        </DataTableCorporate>
      </div>
    </div>
  );
};

export const Actions = () => {
  const items = leads;
  const [selectedRows, setSelectedRows] = useState([]);
  const [globalFilter, setGlobalFilter] = useState<any>(null);

  const displaySelection = (data: any) => {
    if (!data || data.length === 0) {
      return <div style={{ textAlign: 'left' }}>No Selection</div>;
    } else {
      if (data instanceof Array)
        return (
          <div style={{ textAlign: 'left' }}>
            {data.length + (data.length === 1 ? ' row selected' : ' rows selected')}
          </div>
        );
      else return <div style={{ textAlign: 'left' }}>{data.length + 'row selected'}</div>;
    }
  };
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
        <h2 style={{ fontWeight: 'bold' }}>Simple table</h2>
        <div style={{ width: '400px', marginLeft: '40px' }}>
          <Input
            placeholder="Global Search"
            //iconBefore="search"
            onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
          />
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          borderTop: '1px solid var(--epods--color-border)',
          padding: 'var(--epods--space-inset-base-m)',
          alignItems: 'center',
        }}
      >
        {displaySelection(selectedRows)}
        <Button iconBefore="open_in_browser" theme="tertiary">
          Open in browser
        </Button>
        <Button iconBefore="get_app" theme="tertiary">
          Download
        </Button>
        <Button iconBefore="print" theme="tertiary">
          Print
        </Button>
        <Button iconBefore="share" theme="tertiary">
          Share
        </Button>
      </div>
    </>
  );
  const actionTemplate = () => {
    return (
      <div>
        <Button iconBefore="more_vert" theme="minimal"></Button>
      </div>
    );
  };
  const tagTemplate = (rowData: any) => {
    return (
      <Tag closeable={false}/*  kind={rowData.status === 'Qualified' ? 'positive' : 'negative'} */>
        {rowData['status']}
      </Tag>
    );
  };
  return (
    <div className="datatable-responsive-demo">
      <div className="card">
        <DataTableCorporate
          value={items}
          showGridlines
          header={header}
          globalFilter={globalFilter}
          emptyMessage="No records found"
          className="p-datatable-responsive-demo"
          selectionMode="multiple"
          selection={selectedRows}
          onSelectionChange={(e: any) => setSelectedRows(e.value)}
        >
          <Column selectionMode="multiple" style={{ width: '3em', borderRight: 'none' }} />
          <Column field="name" header="Name" sortable={true} style={{ borderLeft: 'none' }} />
          <Column field="country" header="Country" sortable={true} />
          <Column field="representative" header="Representative" sortable={true} />
          <Column field="date" header="Date" sortable={true} />
          <Column field="status" header="Status" body={tagTemplate} sortable={true} />
          <Column field="phone" header="Phone" sortable={true} />
          <Column
            body={actionTemplate}
            align="center"
            style={{ width: '8em' }}
            header={
              <div style={{ display: 'inline-block' }}>
                <Button iconBefore="settings" theme="minimal"></Button>
              </div>
            }
          />
        </DataTableCorporate>
      </div>
    </div>
  );
};

const DragAndDropDemo = (props: any) => {
  const [items, setItems] = useState(props.value);
  const [globalFilter, setGlobalFilter] = useState<any>(null);

  const header = (
    <>
      <div className="p-datatable-title p-datatable-divider">
        <h3 style={{ fontWeight: 'bold' }}>Simple table</h3>
        <div style={{ width: '400px', marginLeft: '40px' }}>
          <Input
            placeholder="Global Search"
           // iconBefore="search"
            onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
          />
        </div>
      </div>
    </>
  );

  const actionTemplate = () => <Button iconBefore="more_vert" theme="minimal" aria-label="row settings" />;

  const tagTemplate = (rowData: any) => {
    return (
      <Tag closeable={false} /* variant={'solid'} kind="neutral" */>
        {rowData['status']}
      </Tag>
    );
  };
  return (
    <DataTableCorporate
      value={items}
      header={header}
      globalFilter={globalFilter}
      emptyMessage="No records found"
      reorderableRows
      reorderableColumns
      onRowReorder={(e) => setItems(e.value)}
    >
      <Column rowReorder style={{ width: '3em' }} reorderable={false} />
      <Column field="name" header="Name" sortable={true} />
      <Column field="country" header="Country" sortable={true} />
      <Column field="representative" header="Representative" sortable={true} />
      <Column field="date" header="Date" sortable={true} />
      <Column field="status" header="Status" body={tagTemplate} sortable={true} />
      <Column field="phone" header="Phone" style={{ width: '8em' }} sortable={true} />
      <Column
        columnKey="id"
        align="center"
        body={actionTemplate}
        style={{ width: '8em' }}
        reorderable={false}
        header={<Button iconBefore="settings" theme="minimal" aria-label="global settings" />}
      />
    </DataTableCorporate>
  );
};

export const DragAndDrop = () => <DragAndDropDemo value={leads} />;
