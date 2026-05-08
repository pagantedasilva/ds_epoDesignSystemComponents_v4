import { OptionListProps, StyledList, StyledEmptyState } from 'baseui/menu';
import { StyledDropdownListItem } from 'baseui/select';
import React, { ReactElement, useEffect, useState } from 'react';
import { List, type RowComponentProps } from 'react-window';
import { DataTable } from '..';
import { Column } from '../../Column';
import { optionContentStyle } from '../../Select/styles';
import { Input } from '../../Input';
import { EditData, editData } from './mockData/exampleData';
import { documentCodes } from './mockData/DFR_DOC_CODES';
import { ColumnEditorOptions, ColumnEvent } from 'primereact/column';
import { Select } from '../../Select';
import { isPositiveInteger } from './utils';

export default {
  title: 'Information/DataTable/ThemeAndLayout/Hover',
  id: 'information-datatable-theme-and-layout-hover',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

type VirtualRows = { rows: { props: OptionListProps }[] };

const FixedSizeListItem = (props: RowComponentProps<VirtualRows>): ReactElement => {
  const { rows, style, index } = props;
  const { item, overrides, getItemLabel, getChildMenu, renderHrefAsAnchor, resetMenu, renderAll, ...restChildProps } =
    rows[index].props;

  return (
    <StyledDropdownListItem
      key={item.id}
      style={{
        boxSizing: 'border-box',
        ...style,
        width: '98%',
        ...(optionContentStyle(
          false,
          rows[index].props.$isHighlighted || false,
          rows[index].props
        ) as React.CSSProperties),
      }}
      className="py-0 d-flex align-items-center"
      {...restChildProps}
    >
      {item.label}
    </StyledDropdownListItem>
  );
};

const VirtualDropdown = React.forwardRef(
  (props: React.HTMLAttributes<HTMLUListElement>, ref: React.ForwardedRef<HTMLUListElement>) => {
    const children: any = React.Children.toArray(props.children);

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

const HoverCell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hover, setHover] = React.useState(false);

  return (
    <div
      style={{
        background: hover ? 'rgba(0,0,0,0.08)' : 'transparent',
        cursor: 'pointer',
      }}
      className="px-s py-s2 h-100"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      role="none"
    >
      {children}
    </div>
  );
};

export const Hover = () => {
  const [products, setProducts] = useState<EditData[]>([]);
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

  const docCodeEditor = (props: ColumnEditorOptions) => {
    return (
      <Select
        value={[props.rowData['docCode'] || { id: '', label: undefined }]}
        options={docCodes}
        onChange={(e) => {
          props.rowData[props.field] = e.value[0];
          props.editorCallback?.(e.value[0]);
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

  const codeBodyTemplate = (rowData: EditData) => <HoverCell>{rowData.code}</HoverCell>;

  const nameBodyTemplate = (rowData: EditData) => <HoverCell>{rowData.name}</HoverCell>;

  const docCodeBodyTemplate = (rowData: EditData) => <HoverCell>{getDocCodeLabel(rowData.docCode)}</HoverCell>;

  const priceBodyTemplate = (rowData: EditData) => <HoverCell>{rowData.price}</HoverCell>;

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
        body={codeBodyTemplate}
        editor={codeEditor}
        onCellEditComplete={onCellEditComplete}
      />
      <Column
        field="name"
        header="Name"
        body={nameBodyTemplate}
        editor={nameEditor}
        onCellEditComplete={onCellEditComplete}
      />
      <Column
        field="docCode"
        header="Doc code"
        body={docCodeBodyTemplate}
        editor={docCodeEditor}
        onCellEditComplete={onCellEditComplete}
      />
      <Column
        field="price"
        header="Price"
        body={priceBodyTemplate}
        editor={priceEditor}
        onCellEditComplete={onCellEditComplete}
      />
    </DataTable>
  );
};
