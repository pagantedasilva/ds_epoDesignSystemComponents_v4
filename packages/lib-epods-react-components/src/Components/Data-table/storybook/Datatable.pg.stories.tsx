import React, { useRef, useEffect, useState, createRef } from 'react';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Badge } from '../../Badge';
import { data2 as data } from '../../Data-tree/exampleData';
import { DataTable, DataTableProps } from '..';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Input } from '../../Input';
import { useStyletron } from '../../../Themes';
export default {
  title: 'Drupal/Information/Datatable',
  component: DataTable,
  argTypes: {
    id: { table: { disable: true } },
    value: { table: { disable: true } },
    //header: { table: { disable: true } },
    //footer: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    tableStyle: { table: { disable: true } },
    tableClassName: { table: { disable: true } },
    //paginator: { table: { disable: false } },
    //alwaysShowPaginator: { table: { disable: false } },
    //paginatorTemplate: { table: { disable: false } },
    paginatorLeft: { table: { disable: true } },
    paginatorRight: { table: { disable: true } },
    pageLinkSize: { table: { disable: true } },
    rowsPerPageOptions: { table: { disable: true } },
    currentPageReportTemplate: { table: { disable: true } },
    first: { table: { disable: true } },
    rows: { table: { disable: true } },
    totalRecords: { table: { disable: true } },
    lazy: { table: { disable: true } },
    sortField: { table: { disable: true } },
    sortOrder: { table: { disable: true } },
    multiSortMeta: { table: { disable: true } },
    sortMode: { table: { disable: true } },
    defaultSortOrder: { table: { disable: true } },
    removableSort: { table: { disable: true } },
    emptyMessage: { table: { disable: true } },
    //selectionMode: { table: { disable: true } },
    selection: { table: { disable: true } },
    contextMenuSelection: { table: { disable: true } },
    compareSelectionBy: { table: { disable: true } },
    dataKey: { table: { disable: true } },
    metaKeySelection: { table: { disable: true } },
    headerColumnGroup: { table: { disable: true } },
    footerColumnGroup: { table: { disable: true } },
    frozenHeaderColumnGroup: { table: { disable: true } },
    frozenFooterColumnGroup: { table: { disable: true } },
    rowExpansionTemplate: { table: { disable: true } },
    expandedRows: { table: { disable: true } },
    responsive: { table: { disable: true } },
    resizableColumns: { table: { disable: true } },
    columnResizeMode: { table: { disable: true } },
    reorderableColumns: { table: { disable: true } },
    filters: { table: { disable: true } },
    globalFilter: { table: { disable: true } },
    filterLocale: { table: { disable: true } },
    scrollable: { table: { disable: true } },
    scrollHeight: { table: { disable: true } },
    virtualScroll: { table: { disable: true } },
    virtualScrollDelay: { table: { disable: true } },
    virtualRowHeight: { table: { disable: true } },
    frozenWidth: { table: { disable: true } },
    frozenValue: { table: { disable: true } },
    csvSeparator: { table: { disable: true } },
    exportFilename: { table: { disable: true } },
    rowGroupMode: { table: { disable: true } },
    autoLayout: { table: { disable: true } },
    rowClassName: { table: { disable: true } },
    rowGroupHeaderTemplate: { table: { disable: true } },
    rowGroupFooterTemplate: { table: { disable: true } },
    loading: { table: { disable: true } },
    loadingIcon: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    stateKey: { table: { disable: true } },
    stateStorage: { table: { disable: true } },
    editMode: { table: { disable: true } },
    exportFunction: { table: { disable: true } },
    expandableRowGroups: { table: { disable: true } },
    groupField: { table: { disable: true } },
    rowHover: { table: { disable: true } },
    showSelectionElement: { table: { disable: true } },
    showReorderElement: { table: { disable: true } },
    onSelectionChange: { table: { disable: true } },
    onContextMenuSelectionChange: { table: { disable: true } },
    onRowToggle: { table: { disable: true } },
    onColumnResizeEnd: { table: { disable: true } },
    onAllRowsSelect: { table: { disable: true } },
    onSort: { table: { disable: true } },
    onPage: { table: { disable: true } },
    onFilter: { table: { disable: true } },
    onVirtualScroll: { table: { disable: true } },
    onRowClick: { table: { disable: true } },
    onRowDoubleClick: { table: { disable: true } },
    onRowSelect: { table: { disable: true } },
    onRowUnselect: { table: { disable: true } },
    onRowExpand: { table: { disable: true } },
    onRowCollapse: { table: { disable: true } },
    onContextMenu: { table: { disable: true } },
    onColReorder: { table: { disable: true } },
    onRowReorder: { table: { disable: true } },
    onValueChange: { table: { disable: true } },
    rowEditorValidator: { table: { disable: true } },
    onRowEditInit: { table: { disable: true } },
    onRowEditSave: { table: { disable: true } },
    onRowEditCancel: { table: { disable: true } },
    customSaveState: { table: { disable: true } },
    customRestoreState: { table: { disable: true } },
    onStateSave: { table: { disable: true } },
    onStateRestore: { table: { disable: true } },
    forwardedRef: { table: { disable: true } },
    greyHeader: { table: { disable: true } },
    columns: { table: { disable: true } },
    hideColumns: { table: { disable: true } },
    justifyCenterHeader: { table: { disable: true } },
    header: { table: { category: 'Layout properties' }, type: 'boolean' },
    footer: { table: { category: 'Layout properties' }, type: 'boolean' },
    selectionMode: { table: { disable: true } },
    sortable: { table: { category: 'Column properties' }, type: 'boolean' },
    filter: { table: { category: 'Column properties' }, type: 'boolean' },
    reordenable: { table: { disable: true, category: 'Column properties' }, type: 'boolean' },
    selectable: { table: { disable: true, category: 'Column properties' }, type: 'boolean' },
    paginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: true },
    alwaysShowPaginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: true },
    paginatorPosition: {
      table: { category: 'Pagination' },
      control: { type: 'select', options: ['top', 'bottom', 'both'], defaultValue: 'bottom' },
    },
    fixedPaginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: false },
    rowsPerPage: { table: { category: 'Pagination' }, type: 'number', defaultValue: 5 },
    paginatorTemplate: {
      table: { category: 'Pagination' },
      control: {
        type: 'select',
        options: ['Label', 'LabelBorder', 'GoTo', 'GoToBorder', 'GoToLabel', 'GoToLabelBorder'],
        defaultValue: 'Label',
      },
    },
    size: {
      table: { category: 'Experimental (non-validated)' },
      control: { type: 'select', options: ['mini', 'compact', 'default', 'large'], defaultValue: 'default' },
    },
    stripped: { table: { disable: true, category: 'Experimental (non-validated)' }, type: 'boolean' },
    bordered: { table: { disable: true, category: 'Experimental (non-validated)' }, type: 'boolean' },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        type: 'code',
        code: `export const PlagroundLite = (args: any) => {
	const [items, setItems] = useState([]);
	const [globalFilterValue, setGlobalFilter] = useState<any>(null);
	const toast = useRef<any>(null);
	const dt = createRef();

	useEffect(() => {
		setItems(data);
	}, []);

	const headerBar = (
		<>
			<div className="d-flex align-items-center justify-content-between border-bottom border-light">
				<h3 className="my-m">Table title</h3>
				<div className="p-datatable-search">
					<Input
						type="search"
						onChange={(e: any) => {
							setGlobalFilter((e.target as HTMLInputElement).value);
						}}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
				</div>
			</div>
		</>
	);

	const footerBar = <h6 className="my-s">Showing {rowsPerPage} items</h6>;

	const onColReorder = () => {
		toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
	};

	const onRowReorder = (e: any) => {
		setItems(e.value);
	};

	const textBodyTemplate = value => {
		return <p className="text-semibold" style={{ whiteSpace: 'break-spaces' }}>{value.data.text}</p>;
	};

	const descriptionBodyTemplate = value => {
		return <p style={{ whiteSpace: 'break-spaces' }}>{value.data.description.substring(0, 150)}</p>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return (
			<Button onClick={() => console.log(dt)} theme="tertiary">
				{value.data.button}
			</Button>
		);
	};

	const placeholder = 'Placeholder';
	const [css] = useStyletron();

	return (
		<div style={{ minHeight: '350px' }}>
			<DataTable
				{...args}
				header={header && headerBar}
				footer={footer && footerBar}
				ref={dt}
				value={items}
				emptyMessage="No records found."
				onColReorder={onColReorder}
				globalFilter={globalFilterValue}
				onRowReorder={onRowReorder}
			>
				{reordenable && <Column rowReorder style={{ width: '0em', paddingRight: '0' }} />}

				<Column
					field="text"
					header="Title"
					body={textBodyTemplate}
					sortable={sortable}
					sortField="data.text"
					filterPlaceholder={placeholder}
					filter={filter}
					filterMatchMode="contains"
					filterField="data.text"
					/* className={css({ verticalAlign: 'top' })} */
					style={{ width: '25%', minWidth: '250px' }}
				/>
				<Column
					field="description"
					header="Description"
					body={descriptionBodyTemplate}
					sortable={sortable}
					sortField="data.description"
					filterPlaceholder={placeholder}
					filter={filter}
					filterMatchMode="contains"
					filterField="data.tag"
					style={{ width: '55%', minWidth: '300px' }}
				/>
				<Column
					field="badge"
					header="Number"
					body={badgeBodyTemplate}
					sortable={sortable}
					sortField="data.badge"
					filterPlaceholder={placeholder}
					filter={filter}
					filterMatchMode="contains"
					filterField="data.badge"
					style={{ width: '120px' }}
				/>
				<Column
					field="button"
					header="Action"
					body={buttonBodyTemplate}
					filterPlaceholder={placeholder}
					filter={filter}
					filterMatchMode="contains"
					filterField="data.button"
					style={{ width: '120px' }}
				/>
			</DataTable>
		</div>
	);
};`,
      },
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlagroundLite = ({
  header,
  footer,
  reordenable,
  sortable,
  bordered,
  stripped,
  filter,
  selectable,
  size,
  verticalHeaderAlignment,
  verticalCellAligment,
  paginatorTemplate,
  paginatorPosition,
  fixedPaginator,
  rowsPerPage,
  alwaysShowPaginator,
  paginator,
}: any) => {
  const [items, setItems] = useState([]);

  const [globalFilterValue, setGlobalFilter] = useState<any>(null);
  const toast = useRef<any>(null);
  const dt = createRef();

  const [selectedCars3, setSelectedCars3] = useState(null);
  const [_selectable, _setSelectable] = useState(true);

  const globalSearchPlaceholder = 'Search';

  useEffect(() => {
    setItems(data);
  }, []);

  const headerBar = (
    <>
      <div className="mt-n-s2">
        <div className="d-flex align-items-center justify-content-between px-l">
          <h3 className="my-m">Table title</h3>
          <div className="p-datatable-search">
            <Input
              type="search"
              onChange={(e: any) => {
                setGlobalFilter((e.target as HTMLInputElement).value);
              }}
              placeholder={globalSearchPlaceholder}
              aria-label="Real label"
              iconBefore="search"
            />
          </div>
        </div>
        <span className="hr mx-n-s d-block my-0" />
        <div className="py-s  px-l">
          <b>{selectedCars3?.length || 0} Selected </b>
          <Button size={size} className="ml-m" shape="first" disabled={!_selectable} theme="secondary">
            Bulk action
          </Button>
          <Button size={size} shape="last" disabled={!_selectable} theme="secondary">
            Bulk action
          </Button>
          <Button
            size={size}
            className="ml-m"
            theme="toggle"
            isSelected={!_selectable}
            onClick={() => {
              _setSelectable(!_selectable);
            }}
          >
            Reordenable
          </Button>
        </div>
        <span className="hr mx-n-s d-block my-0" />
      </div>
    </>
  );

  const displaySelection = (data: any) => {
    if (!data || data.length === 0) {
      return <div style={{ textAlign: 'left' }}>No Selection</div>;
    } else {
      if (data instanceof Array) {
        return (
          <>
            {data.map((car, _i) => (
              <Tag closeable={false}>{car?.data?.tag}</Tag>
            ))}
          </>
        );
      } else {
        return <Tag closeable={false}>{data?.data?.tag}</Tag>;
      }
    }
  };

  const footerBar = <h6 className="my-s">{displaySelection(selectedCars3)}</h6>;

  const onColReorder = () => {
    toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
  };

  const onRowReorder = (e: any) => {
    setItems(e.value);
  };

  const textBodyTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Title</span>
        <p className="text-semibold" style={{ whiteSpace: 'break-spaces' }}>
          {value.data.text}
        </p>
      </>
    );
  };

  const descriptionBodyTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Description</span>
        <p style={{ whiteSpace: 'break-spaces' }}>{value.data.description.substring(0, 150)}</p>
      </>
    );
  };

  const badgeBodyTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Number</span>
        <Badge theme="grey">{value.data.badge}</Badge>
      </>
    );
  };

  const buttonBodyTemplate = (value) => {
    return (
      <>
        <span className="p-column-title">Action</span>
        <Button onClick={() => console.log(dt)} theme="tertiary">
          {value.data.button}
        </Button>
      </>
    );
  };

  const placeholder = 'Filtered by...';

  return (
    <div style={{ minHeight: '350px', height: '800px' }}>
      <DataTable
        paginatorTemplate={paginatorTemplate}
        rowsPerPage={rowsPerPage}
        alwaysShowPaginator={alwaysShowPaginator}
        paginator={paginator}
        paginatorPosition={paginatorPosition}
        fixedPaginator={fixedPaginator}
        header={header && headerBar}
        footer={footer && footerBar}
        bordered={bordered}
        stripped={stripped}
        verticalHeaderAlignment={verticalHeaderAlignment}
        verticalCellAligment={verticalCellAligment}
        size={size}
        ref={dt}
        value={items}
        emptyMessage="No records found."
        onColReorder={onColReorder}
        globalFilter={globalFilterValue}
        onRowReorder={onRowReorder}
        selection={selectedCars3}
        onSelectionChange={(e: any) => setSelectedCars3(e.value)}
      >
        {!_selectable && <Column rowReorder style={{ width: '0em', paddingRight: '0' }} />}
        {_selectable && <Column selectionMode="multiple" style={{ width: '3em' }} />}

        <Column
          field="text"
          header="Title"
          body={textBodyTemplate}
          sortable={sortable}
          sortField="data.text"
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.text"
          /* className={css({ verticalAlign: 'top' })} */
          style={{ width: '25%' }}
        />
        <Column
          field="description"
          header="Description"
          body={descriptionBodyTemplate}
          sortable={sortable}
          sortField="data.description"
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.tag"
          style={{ width: '55%' }}
        />
        <Column
          field="badge"
          header="Number"
          body={badgeBodyTemplate}
          sortable={sortable}
          sortField="data.badge"
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.badge"
          style={{ width: '120px' }}
        />
        <Column
          field="button"
          header="Action"
          body={buttonBodyTemplate}
          filterPlaceholder={placeholder}
          filter={filter}
          filterMatchMode="contains"
          filterField="data.button"
          style={{ width: '120px' }}
        />
      </DataTable>
    </div>
  );
};
