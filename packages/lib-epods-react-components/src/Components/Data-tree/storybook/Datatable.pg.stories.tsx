import React, { useState } from 'react';
//import { DocDataTree as DataTree, IPropTypes } from './DataTreeDoc';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Tag } from '../../Tag';
import { Badge } from '../../Badge';
import { data } from '../exampleData';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { DataTree, DataTreeProps } from '..';
export default {
	title: 'Drupal/Information/Datatree',
	component: DataTree,
	argTypes: {
		id: { table: { disable: true } },
		value: { table: { disable: true } },
		header: { table: { disable: true } },
		footer: { table: { disable: true } },
		style: { table: { disable: true } },
		className: { table: { disable: true } },
		tableStyle: { table: { disable: true } },
		tableClassName: { table: { disable: true } },
		paginator: { table: { disable: true } },
		paginatorPosition: { table: { disable: true } },
		alwaysShowPaginator: { table: { disable: true } },
		paginatorTemplate: { table: { disable: true } },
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
		selectionMode: { table: { disable: true } },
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
		stripped: { table: { disable: true } },
		greyHeader: { table: { disable: true } },
		columns: { table: { disable: true } },
		hideColumns: { table: { disable: true } },
		justifyCenterHeader: { table: { disable: true } },
	},
	parameters: {
		docs: {
			source: {
				// TODO: need to make a decission abou this
				type: 'code', // It shows all code of story not only the button definition
			},
			page: () => (
				<div className="docstable">
					<style>
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
    border-radius: 0.4rem;
    height: 3rem;
    margin-top: -0.6rem;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333 !important;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						 .sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table .docblock-argstable tr th:not(:first-child):not(:last-child), .docstable table.docblock-argstable tr td:not(:first-child):not(:last-child) { display: none }
						`}
					</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					{/* <ArgsTable story={PRIMARY_STORY} /> */}
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlagroundLite = (args: DataTreeProps) => {
	const [globalFilter1, setGlobalFilter1] = useState(null);
	const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);

	const treeTableFuncMap = {
		globalFilter1: setGlobalFilter1,
	};

	const getHeader = globalFilterKey => {
		console.log('selection', setSelectedNodeKeys1);

		return (
			<>
				<div className="p-treetable-title p-treetable-divider">
					<h3>Table title</h3>
					<div className="p-treetable-search">
						<Input
							type="search"
							onChange={e => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
							placeholder="Global Search"
							aria-label="Real label"
							iconBefore="search"
						/>
					</div>
				</div>
				<div className="p-treetable-buttons p-treetable-divider flex">
					<h5 className="mr-m">3 Selected</h5>
					<Button theme="tertiary" className="mr-m">
						Button
					</Button>
					<Button theme="tertiary" className="mr-m">
						Button
					</Button>
					<Button theme="tertiary" className="mr-m">
						Button
					</Button>
					<Button theme="tertiary" className="mr-m">
						Button
					</Button>
					<Link className="mr-m">This is a link</Link>
					<Link className="mr-m">This is a link</Link>
					<Link className="mr-m">This is a link</Link>
				</div>
			</>
		);
	};

	let header1 = getHeader('globalFilter1');
	const placeholder = 'Placeholder';

	const textBodyTemplate = value => {
		return <p>{value.data.text}</p>;
	};

	const tagBodyTemplate = value => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};

	const linkBodyTemplate = value => {
		return <Link>{value.data.link}</Link>;
	};
	const descriptionBodyTemplate = value => {
		return <p>{value.data.description}</p>;
	};

	const badgeBodyTemplate = value => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};

	const buttonBodyTemplate = value => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	return (
		<DataTree
			value={data}
			data-epo="epo-table"
			selectionKeys={selectedNodeKeys1}
			//globalFilter={globalFilter1}
			//header={header1}
			selectionMode="checkbox"
			onSelectionChange={(e: any) => setSelectedNodeKeys1(e.value)}
		>
			<Column field="title" header="title" expander filterMatchMode="contains" sortable></Column>
			<Column field="text" header="Subtitle" body={textBodyTemplate} sortable></Column>
			<Column field="link" header="Subtitle" body={linkBodyTemplate} sortable></Column>
			<Column filterMatchMode="contains" field="button" header="Subtitle" body={buttonBodyTemplate}></Column>
		</DataTree>
	);
};
