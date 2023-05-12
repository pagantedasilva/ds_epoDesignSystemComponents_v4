import React, { useEffect, useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Dropdown } from '../../Dropdown';
import { Input } from '../../Input';
import { editData } from '../exampleData';
import { documentCodes } from './DFR_DOC_CODES';
import { withStyle } from 'styletron-react';
import { StyledDropdownListItem } from 'baseui/select';
import { OptionListProps, StyledList, StyledEmptyState } from 'baseui/menu';
import { optionContentStyle } from '../../Dropdown/styles';
import { FixedSizeList } from 'react-window';

export default {
	title: 'Information/DataTable',
	component: DataTable,
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Edit = () => {
	const [products, setProducts] = useState<any>(null);

	const docCodes: { label: string; id: number }[] = documentCodes.map((code, index) => ({ id: index, label: code }));

	useEffect(() => {
		setProducts(editData);
	}, []); // eslint-disable-line react-hooks/exhaustive-deps

	const onCellClickAltCheck = event => {
		if (!event?.altKey) {
			event.stopPropagation();
		}
	};

	const onEditorValueChange = (props, value) => {
		let updatedProducts = [...props.value];
		updatedProducts[props.rowIndex][props.field] = value;
		setProducts(updatedProducts);
	};

	const onEditorDropdownValueChange = (props, value) => {
		let updatedProducts = [...props.value];
		updatedProducts[props.rowIndex][props.field] = value;
		setProducts(updatedProducts);
	};

	const inputTextEditor = (props, field) => {
		return (
			<Input
				type="text"
				value={props.rowData[field]}
				onChange={e => onEditorValueChange(props, e.target.value)}
			/>
		);
	};
	const getDocCodeLabel = docCode => {
		return docCode?.label || 'NA';
	};

	const LIST_ITEM_HEIGHT = 36;
	const MAX_LIST_HEIGHT = 300;

	const ListItem = withStyle(StyledDropdownListItem, {
		paddingTop: 0,
		paddingBottom: 0,
		display: 'flex',
		alignItems: 'center',
	});

	const FixedSizeListItem = ({
		data,
		index,
		style,
	}: {
		data: { props: OptionListProps }[];
		index: number;
		style: React.CSSProperties;
	}) => {
		const { item, overrides, ...restChildProps } = data[index].props;

		return (
			<ListItem
				overrides={{}}
				key={item.id}
				style={{
					boxSizing: 'border-box',
					...style,
					width: '98%',
					...optionContentStyle({}, false, data[index].props.$isHighlighted, data[index].props),
				}}
				{...restChildProps}
			>
				{item.label}
			</ListItem>
		);
	};

	const VirtualDropdown = React.forwardRef((props: any, ref) => {
		const children = React.Children.toArray(props.children);

		const height = Math.min(MAX_LIST_HEIGHT, children.length * LIST_ITEM_HEIGHT);
		return (
			<StyledList ref={ref}>
				<FixedSizeList
					width="100%"
					height={height}
					itemCount={children.length}
					itemData={children}
					itemKey={(index: number, data: { props: OptionListProps }[]) => data[index].props.item.id}
					itemSize={LIST_ITEM_HEIGHT}
				>
					{FixedSizeListItem}
				</FixedSizeList>
			</StyledList>
		);
	});

	const docCodeEditor = props => {
		return (
			<Dropdown
				value={[props.rowData['docCode'] || { id: '', label: undefined }]}
				options={docCodes}
				onChange={e => onEditorDropdownValueChange(props, e.value[0])}
				overrides={{ Dropdown: { component: VirtualDropdown } }}
			/>
		);
	};

	const codeEditor = props => {
		return inputTextEditor(props, 'code');
	};

	const nameEditor = props => {
		return inputTextEditor(props, 'name');
	};

	const priceEditor = props => {
		return inputTextEditor(props, 'price');
	};

	const docCodeBodyTemplate = rowData => {
		return (
			<div
				style={{
					position: 'absolute',
					top: 0,
					bottom: 0,
					left: 0,
					right: 0,
					border: '1px sold transparent',
					zIndex: 2,
					padding:
						'var(--epods--space-inset-s2) var(--epods--space-inset-s) var(--epods--space-inset-s2) var(--epods--space-inset-s)',
				}}
				onClick={e => onCellClickAltCheck(e)}
			>
				{getDocCodeLabel(rowData.docCode)}
			</div>
		);
	};

	const nameBodyTempalte = rowData => {
		return (
			<div
				style={{
					position: 'absolute',
					top: 0,
					bottom: 0,
					left: 0,
					right: 0,
					border: '1px sold transparent',
					zIndex: 2,
					padding:
						'var(--epods--space-inset-s2) var(--epods--space-inset-s) var(--epods--space-inset-s2) var(--epods--space-inset-s)',
				}}
				onClick={e => e.stopPropagation()}
				onDoubleClick={e => {
					((e.target as HTMLElement).parentElement?.children[0] as HTMLElement).click();
				}}
			>
				{rowData.name}
			</div>
		);
	};

	return (
		<>
			<DataTable value={products} editMode="cell">
				<Column field="code" header="Code" editor={codeEditor}></Column>
				<Column field="name" header="Name" body={nameBodyTempalte} editor={nameEditor}></Column>
				<Column field="docCode" header="Doc code" body={docCodeBodyTemplate} editor={docCodeEditor}></Column>
				<Column field="price" header="Price" editor={priceEditor}></Column>
			</DataTable>
		</>
	);
};
