import { OptionListProps, StyledList, StyledEmptyState } from 'baseui/menu';
import { StyledDropdownListItem } from 'baseui/select';
import React, { useEffect, useState } from 'react';
import { List, type RowComponentProps } from 'react-window';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Select } from '../../Select';
import { optionContentStyle } from '../../Select/styles';
import { Input } from '../../Input';
import { EditData, editData } from './mockData/exampleData';
import { documentCodes } from './mockData/DFR_DOC_CODES';
import { ColumnEditorOptions, ColumnEvent } from 'primereact/column';
import { isPositiveInteger } from './utils';

export default {
  title: 'Information/DataTable/Edit',
  component: DataTable,
};

type VirtualRows = { rows: { props: OptionListProps }[] };

const FixedSizeListItem = ({ index, style, rows }: RowComponentProps<VirtualRows>) => {
  const { item, overrides, getItemLabel, getChildMenu, renderHrefAsAnchor, resetMenu, ...restChildProps } =
    rows[index].props;
  return (
    <StyledDropdownListItem
      key={item.id}
      style={{
        boxSizing: 'border-box',
        ...style,
        width: '98%',
        ...(optionContentStyle(false, !!rows[index].props.$isHighlighted, rows[index].props) as React.CSSProperties),
      }}
      className="pt-0 pb-0 d-flex align-items-center"
      {...restChildProps}
    >
      {item.label}
    </StyledDropdownListItem>
  );
};

const VirtualDropdown = React.forwardRef(
  (props: { children?: React.ReactNode }, ref: React.ForwardedRef<HTMLUListElement>) => {
    const children = React.Children.toArray(props.children) as React.ReactElement<OptionListProps>[];

    const LIST_ITEM_HEIGHT = 36;
    const MAX_LIST_HEIGHT = 300;
    const EMPTY_LIST_HEIGHT = 86;

    if (!children[0]?.props.item) {
      return (
        <StyledList $style={{ height: EMPTY_LIST_HEIGHT + 'px' }} ref={ref}>
          <StyledEmptyState {...children[0].props} />
        </StyledList>
      );
    }

    const height = Math.min(MAX_LIST_HEIGHT, children.length * LIST_ITEM_HEIGHT);

    return (
      <StyledList ref={ref}>
        <List
          rowComponent={FixedSizeListItem}
          rowCount={children.length}
          rowHeight={LIST_ITEM_HEIGHT}
          rowProps={{ rows: children as { props: OptionListProps }[] }}
          defaultHeight={height}
          style={{ height, width: '100%' }}
        />
      </StyledList>
    );
  }
);

export const Cells = () => {
  const [products, setProducts] = useState<EditData[] | undefined>(undefined);

  const docCodes: { label: string; id: number }[] = documentCodes.map((code, index) => ({ id: index, label: code }));

  useEffect(() => {
    setProducts(editData);
  }, []);

  const inputTextEditor = (props: ColumnEditorOptions, field: string) => {
    return (
      <Input
        type="text"
        value={props.rowData[field]}
        onChange={(e) => props.editorCallback?.(e.target.value)}
        onKeyDown={(e) => e.stopPropagation()}
      />
    );
  };

  const getDocCodeLabel = (docCode: { id: number; label: string }) => {
    return docCode?.label || 'NA';
  };

  const docCodeEditor = (props: ColumnEditorOptions, field: string) => {
    return (
      <Select
        value={[props.rowData['docCode'] || { id: '', label: undefined }]}
        options={docCodes}
        onChange={(e) => {
          props.rowData[field] = e.value[0];
          props?.editorCallback?.(e.value[0]);
        }}
        overrides={{ Dropdown: { component: VirtualDropdown } }}
      />
    );
  };

  const codeEditor = (props: ColumnEditorOptions) => {
    return inputTextEditor(props, 'code');
  };

  const nameEditor = (props: ColumnEditorOptions) => {
    return inputTextEditor(props, 'name');
  };

  const priceEditor = (props: ColumnEditorOptions) => {
    return inputTextEditor(props, 'price');
  };

  const docCodeBodyTemplate = (rowData: EditData) => {
    return <div>{getDocCodeLabel(rowData.docCode)}</div>;
  };

  const nameBodyTemplate = (rowData: EditData) => {
    return (
      <div
        onClick={(e) => {
          ((e.target as HTMLElement).parentElement?.children[0] as HTMLElement).click();
        }}
      >
        {rowData.name}
      </div>
    );
  };

  const onCellEditComplete = (e: ColumnEvent) => {
    let { rowData, newValue, field, originalEvent: event } = e;

    switch (field) {
      case 'price':
        if (isPositiveInteger(newValue)) {
          rowData[field] = newValue;
        } else {
          event.preventDefault();
        }
        break;
      case 'docCode':
        rowData[field] = newValue;
        break;
      default:
        if (newValue.trim().length > 0) {
          rowData[field] = newValue;
        } else event.preventDefault();
        break;
    }
  };

  return (
    <DataTable value={products} editMode="cell">
      <Column
        field="code"
        header="Code"
        editor={codeEditor}
        style={{ width: '25%' }}
        onCellEditComplete={onCellEditComplete}
      ></Column>
      <Column
        key="name"
        field="name"
        header="Name"
        body={nameBodyTemplate}
        editor={nameEditor}
        style={{ width: '25%' }}
        onCellEditComplete={onCellEditComplete}
      ></Column>
      <Column
        field="docCode"
        header="Doc code"
        body={docCodeBodyTemplate}
        editor={(props) => docCodeEditor(props, 'docCode')}
        style={{ width: '25%' }}
        onCellEditComplete={onCellEditComplete}
      ></Column>
      <Column
        field="price"
        header="Price"
        editor={priceEditor}
        style={{ width: '25%' }}
        onCellEditComplete={onCellEditComplete}
      ></Column>
    </DataTable>
  );
};
