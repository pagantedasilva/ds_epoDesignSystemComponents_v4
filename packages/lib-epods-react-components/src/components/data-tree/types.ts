
import TreeNode from 'primereact/components/treenode/TreeNode';

export const TYPE = {
	select: 'select',
	search: 'search',
};

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

// export interface ISmartProps {
// 	smartProp1: boolean;
// }

export interface ISmartState {}

// export interface IDummyProps {
// 	dummyProp1: ISmartProps['smartProp1'];
// 	dummyProp2: ISmartState['smartState1'];
// 	dummyProp3: boolean;
// }

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	// label: string;
	// items: { label: string; value: string }[];
	// Custom props shared between smart and dummy
	// dossierCodesResult: string[];
	// lastDossierCodesOpened: string[];
	// onOpen: React.MouseEventHandler<HTMLButtonElement>;
	// onSearchInputChanged: (dossierCode: string) => any;
}

export interface ISharedExternalProps {
	id?: string;
	value?: TreeNode[];
	header?: any;
	footer?: any;
	style?: object;
	className?: string;
	tableStyle?: object;
	tableClassName?: string;
	expandedKeys?: any;
	paginator?: boolean;
	paginatorPosition?: string;
	alwaysShowPaginator?: boolean;
	paginatorTemplate?: string;
	paginatorLeft?: any;
	paginatorRight?: any;
	pageLinkSize?: number;
	rowsPerPageOptions?: number[];
	currentPageReportTemplate?: string;
	first?: number;
	rows?: number;
	totalRecords?: number;
	lazy?: boolean;
	sortField?: string;
	sortOrder?: number;
	multiSortMeta?: any[];
	sortMode?: string;
	defaultSortOrder?: number;
	selectionMode?: string;
	selectionKeys?: any;
	contextMenuSelectionKey?: any;
	metaKeySelection?: boolean;
	propagateSelectionUp?: boolean;
	propagateSelectionDown?: boolean;
	autoLayout?: boolean;
	rowClassName?(rowData: any): object;
	loading?: boolean;
	loadingIcon?: string;
	tabIndex?: string;
	scrollable?: boolean;
	scrollHeight?: string;
	reorderableColumns?: boolean;
	headerColumnGroup?: any;
	footerColumnGroup?: any;
	frozenHeaderColumnGroup?: any;
	frozenFooterColumnGroup?: any;
	frozenWidth?: string;
	resizableColumns?: boolean;
	columnResizeMode?: string;
	emptyMessage?: string;
	filters?: object;
	globalFilter?: any;
	filterMode?: string;
	filterLocale?: string;
	onFilter?(filters: any[]): void;
	onExpand?(e: { originalEvent: Event; node: TreeNode }): void;
	onCollapse?(e: { originalEvent: Event; node: TreeNode }): void;
	onToggle?(e: { originalEvent: Event; value: any }): void;
	onPage?(e: { first: number; rows: number }): void;
	onSort?(e: { sortField: string; sortOrder: number; multiSortMeta: any }): void;
	onSelect?(e: { originalEvent: Event; node: TreeNode }): void;
	onUnselect?(e: { originalEvent: Event; node: TreeNode }): void;
	onRowClick?(e: { originalEvent: Event; node: TreeNode }): void;
	onSelectionChange?(e: { originalEvent: Event; value: any }): void;
	onContextMenuSelectionChange?(e: { originalEvent: Event; value: any }): void;
	onColumnResizeEnd?(e: { element: HTMLElement; delta: number }): void;
	onColReorder?(e: { dragIndex: number; dropIndex: number; columns: any }): void;
	onContextMenu?(e: { originalEvent: Event; node: any }): void;
} // = DataTreeProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	// engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
	space?:
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
