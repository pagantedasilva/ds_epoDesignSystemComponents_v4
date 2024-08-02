import React, { useState } from 'react';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { data2 as data } from '../exampleData';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { DataTree, DataTreeProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
  title: 'Drupal/Information/Datatree',
  component: DataTree,
  argTypes: {
    id: { table: { disable: true } },
    testId: { table: { disable: true } },
    value: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    tableStyle: { table: { disable: true } },
    tableClassName: { table: { disable: true } },
    //paginator: { table: { disable: false } },
    paginatorPosition: { table: { disable: true } },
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
    contextMenuSelectionKey: { table: { disable: true } },
    metaKeySelection: { table: { disable: true } },
    headerColumnGroup: { table: { disable: true } },
    footerColumnGroup: { table: { disable: true } },
    frozenHeaderColumnGroup: { table: { disable: true } },
    frozenFooterColumnGroup: { table: { disable: true } },
    rowExpansionTemplate: { table: { disable: true } },
    expandedRows: { table: { disable: true } },
    expandedKeys: { table: { disable: true } },
    responsive: { table: { disable: true } },
    resizableColumns: { table: { disable: true } },
    columnResizeMode: { table: { disable: true } },
    reorderableColumns: { table: { disable: true } },
    propagateSelectionUp: { table: { disable: true } },
    propagateSelectionDown: { table: { disable: true } },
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
    onSort: { table: { disable: true } },
    onPage: { table: { disable: true } },
    onFilter: { table: { disable: true } },
    onVirtualScroll: { table: { disable: true } },
    onRowClick: { table: { disable: true } },
    onExpand: { table: { disable: true } },
    onCollapse: { table: { disable: true } },
    onToggle: { table: { disable: true } },
    onSelect: { table: { disable: true } },
    onUnselect: { table: { disable: true } },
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
    filterMode: { table: { disable: true } },
    selectionKeys: { table: { disable: true } },
    header: { table: { category: 'Layout properties' }, type: 'boolean' },
    footer: { table: { category: 'Layout properties' }, type: 'boolean' },
    selectionMode: { table: { disable: true } },
    sortable: { table: { category: 'Column properties' }, type: 'boolean' },
    filter: { table: { category: 'Column properties' }, type: 'boolean' },
    //reordenable: { table: { category: 'Column properties' }, type: 'boolean' },
    paginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: false },
    alwaysShowPaginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: true },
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
      table: { disable: true, category: 'Experimental (non-validated)' },
      type: 'select',
      options: ['mini', 'compact', 'default'],
      defaultValue: 'default',
    },
    stripped: { table: { disable: true, category: 'Experimental (non-validated)' }, type: 'boolean' },
    bordered: { table: { disable: true, category: 'Experimental (non-validated)' }, type: 'boolean' },
    verticalHeaderAlignment: {
      table: { category: 'Custom properties' },
      control: { type: 'select', options: ['bottom', 'middle', 'top'], defaultValue: 'middle' },
    },
    verticalCellAligment: {
      table: { category: 'Custom properties' },
      control: { type: 'select', options: ['bottom', 'middle', 'top'], defaultValue: 'middle' },
    },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      source: {
        // 				type: 'code',
        // 				code: `export const PlaygroundLite = ({ header, footer, ...args }: any) => {
        // 	const [globalFilter1, setGlobalFilter1] = useState(null);
        // 	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);
        // 	const treeTableFuncMap = {
        // 		globalFilter1: setGlobalFilter1,
        // 	};
        // 	const getHeader = globalFilterKey => {
        // 		return (
        // 			<>
        // 				<div className="d-flex align-items-center justify-content-between border-bottom border-light">
        // 					<h3 className="my-m">Data tree title</h3>
        // 					<div className="p-treetable-search">
        // 						<Input
        // 							type="search"
        // 							onChange={e => treeTableFuncMap[\`\${globalFilterKey}\`](e.target.value)}
        // 							placeholder="Global Search"
        // 							aria-label="Real label"
        // 							iconBefore="search"
        // 						/>
        // 					</div>
        // 				</div>
        // 			</>
        // 		);
        // 	};
        // 	let header1 = getHeader('globalFilter1');
        // 	const footerBar = <h6 className="my-s">Showing {rowsPerPage} items</h6>;
        // 	const placeholder = 'Placeholder';
        // 	const textBodyTemplate = value => {
        // 		return <p>{value.data.text}</p>;
        // 	};
        // 	const contactBodyTemplate = value => {
        // 		return <p>{value.data.name}: {value.data.email}</p>;
        // 	};
        // 	const linkBodyTemplate = value => {
        // 		return <Link>{value.data.link}</Link>;
        // 	};
        // 	return (
        // 		<DataTree
        // 			{...args}
        // 			value={data}
        // 			data-epo="epo-data-tree"
        // 			selectionKeys={selectedNodeKeys1}
        // 			globalFilter={globalFilter1}
        // 			header={header && header1}
        // 			footer={footer && footerBar}
        // 			/* data-epo="epo-table" */
        // 			/* selectionMode="checkbox" */
        // 			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
        // 		>
        // 			<Column
        // 				field="title"
        // 				header="Product name"
        // 				filter={filter}
        // 				filterPlaceholder={placeholder}
        // 				filterMatchMode="contains"
        // 				filterField="data.title"
        // 				sortable={sortable}
        // 				expander
        // 				style={{ width: '15%' }}>
        // 			</Column>
        // 			<Column
        // 				field="text"
        // 				header="Description"
        // 				filter={filter}
        // 				filterPlaceholder={placeholder}
        // 				filterMatchMode="contains"
        // 				filterField="data.text"
        // 				sortable={sortable}
        // 				body={textBodyTemplate}>
        // 			</Column>
        // 			<Column
        // 				field="link"
        // 				header="More info"
        // 				filter={filter}
        // 				filterPlaceholder={placeholder}
        // 				filterMatchMode="contains"
        // 				filterField="data.link"
        // 				sortable={sortable}
        // 				body={linkBodyTemplate}
        // 				style={{ width: '150px' }}>
        // 			</Column>
        // 			<Column
        // 				field="name"
        // 				header="Contact"
        // 				filter={filter}
        // 				filterPlaceholder={placeholder}
        // 				filterMatchMode="contains"
        // 				filterField="data.name"
        // 				sortable={sortable}
        // 				body={contactBodyTemplate}>
        // 			</Column>
        // 		</DataTree>
        // 	);
        // };`,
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

export const PlaygroundLite = ({
  header,
  footer,
  sortable,
  bordered,
  stripped,
  filter,
  size,
  verticalHeaderAlignment,
  verticalCellAligment,
  paginatorTemplate,
  rowsPerPage,
  alwaysShowPaginator,
  paginator,
}: any) => {
  const [globalFilter1, setGlobalFilter1] = useState(null);

  const treeTableFuncMap = {
    globalFilter1: setGlobalFilter1,
  };

  const globalSearchPlaceholder = 'Search';

  const getHeader = (globalFilterKey) => {
    return (
      <>
        <div className="d-flex align-items-center justify-content-between px-l mt-n-s2">
          <h3 className="my-m">Data tree title</h3>
          <div className="p-treetable-search">
            <Input
              type="search"
              onChange={(e) => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
              placeholder={globalSearchPlaceholder}
              aria-label="Real label"
              iconBefore="search"
            />
          </div>
        </div>
        <span className="hr mx-n-s d-block my-0" />
      </>
    );
  };

  let headerBar = getHeader('globalFilter1');

  const footerBar = <h6 className="my-s">Showing {rowsPerPage} items</h6>;

  const placeholder = 'Filtered by...';

  const textBodyTemplate = (value) => {
    return <p>{value.data.text}</p>;
  };

  const contactBodyTemplate = (value) => {
    return (
      <p>
        {value.data.name}: {value.data.email}
      </p>
    );
  };

  const linkBodyTemplate = (value) => {
    return <Link>{value.data.link}</Link>;
  };

  return (
    <DataTree
      rootProps={{
        testId: `asdf-filter`,
        className: 'test-props-root',
      }}
      value={data}
      data-epo="epo-data-tree"
      globalFilter={globalFilter1}
      paginatorTemplate={paginatorTemplate}
      rowsPerPage={rowsPerPage}
      alwaysShowPaginator={alwaysShowPaginator}
      paginator={paginator}
      header={header && headerBar}
      footer={footer && footerBar}
      bordered={bordered}
      stripped={stripped}
      verticalHeaderAlignment={verticalHeaderAlignment}
      verticalCellAligment={verticalCellAligment}
      size={size}
    >
      <Column
        field="title"
        header="Product name"
        filter={filter}
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        filterField="data.title"
        sortable={sortable}
        expander
        style={{ width: '15%' }}
      ></Column>
      <Column
        field="text"
        header="Description"
        filter={filter}
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        filterField="data.text"
        sortable={sortable}
        body={textBodyTemplate}
      ></Column>
      <Column
        field="link"
        header="More info"
        filter={filter}
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        filterField="data.link"
        sortable={sortable}
        body={linkBodyTemplate}
        style={{ width: '150px' }}
      ></Column>
      <Column
        field="name"
        header="Contact"
        filter={filter}
        filterPlaceholder={placeholder}
        filterMatchMode="contains"
        filterField="data.name"
        sortable={sortable}
        body={contactBodyTemplate}
      ></Column>
    </DataTree>
  );
};
