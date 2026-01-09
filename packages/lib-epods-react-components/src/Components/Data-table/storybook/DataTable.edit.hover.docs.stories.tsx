import { OptionListProps, StyledList, StyledEmptyState } from 'baseui/menu';
import { StyledDropdownListItem } from 'baseui/select';
import React, { useEffect, useState } from 'react';
import { FixedSizeList } from 'react-window';
import { withStyle } from 'styletron-react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Dropdown } from '../../Dropdown';
import { optionContentStyle } from '../../Select/styles';
import { Input } from '../../Input';
import { editData } from './mockData/exampleData';
import { documentCodes } from './mockData/DFR_DOC_CODES';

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

export const CellDoubleHover = () => {
  const [products, setProducts] = useState<any>(null);

  const docCodes: { label: string; id: number }[] = documentCodes.map((code, index) => ({ id: index, label: code }));

  useEffect(() => {
    setProducts(editData);
  }, []);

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
      <Input type="text" value={props.rowData[field]} onChange={(e) => onEditorValueChange(props, e.target.value)} />
    );
  };

  const getDocCodeLabel = (docCode) => {
    return docCode?.label || 'NA';
  };

  const onCellClickAltCheck = (event) => {
    if (!event?.altKey) {
      event.stopPropagation();
    }
  };

  const LIST_ITEM_HEIGHT = 36;
  const MAX_LIST_HEIGHT = 300;
  const EMPTY_LIST_HEIGHT = 86;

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
    const children: any = React.Children.toArray(props.children);

    if (!children[0] || !children[0].props.item) {
      return (
        <StyledList $style={{ height: EMPTY_LIST_HEIGHT + 'px' }} ref={ref}>
          <StyledEmptyState {...children[0].props} />
        </StyledList>
      );
    }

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

  const docCodeEditor = (props) => {
    return (
      <Dropdown
        value={[props.rowData['docCode'] || { id: '', label: undefined }]}
        options={docCodes}
        onChange={(e) => onEditorDropdownValueChange(props, e.value[0])}
        overrides={{ Dropdown: { component: VirtualDropdown } }}
      />
    );
  };

  const codeEditor = (props) => {
    return inputTextEditor(props, 'code');
  };

  const nameEditor = (props) => {
    return inputTextEditor(props, 'name');
  };

  const priceEditor = (props) => {
    return inputTextEditor(props, 'price');
  };

  const HoverCell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [hover, setHover] = React.useState(false);

    return (
      <div
        style={{
          background: hover ? 'rgba(0,0,0,0.08)' : 'transparent',
          cursor: 'pointer',
          padding:
            'var(--epods--space-inset-s2) var(--epods--space-inset-s) var(--epods--space-inset-s2) var(--epods--space-inset-s)',
          height: '100%',
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {children}
      </div>
    );
  };

  const codeBodyTemplate = (rowData) => <HoverCell>{rowData.code}</HoverCell>;

  const nameBodyTemplate = (rowData) => <HoverCell>{rowData.name}</HoverCell>;

  const docCodeBodyTemplate = (rowData) => <HoverCell>{getDocCodeLabel(rowData.docCode)}</HoverCell>;

  const priceBodyTemplate = (rowData) => <HoverCell>{rowData.price}</HoverCell>;

  return (
    <>
      <DataTable value={products} editMode="cell">
        <Column field="code" header="Code" body={codeBodyTemplate} editor={codeEditor} />
        <Column field="name" header="Name" body={nameBodyTemplate} editor={nameEditor} />
        <Column field="docCode" header="Doc code" body={docCodeBodyTemplate} editor={docCodeEditor} />
        <Column field="price" header="Price" body={priceBodyTemplate} editor={priceEditor} />
      </DataTable>
    </>
  );
};
