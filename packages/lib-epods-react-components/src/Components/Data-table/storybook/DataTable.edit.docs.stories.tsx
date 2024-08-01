import { OptionListProps, StyledList, StyledEmptyState } from 'baseui/menu';
import { StyledDropdownListItem } from 'baseui/select';
import React, { useEffect, useState } from 'react';
import { FixedSizeList } from 'react-window';
import { withStyle } from 'styletron-react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Dropdown } from '../../Dropdown';
import { optionContentStyle } from '../../Dropdown/styles';
import { Input } from '../../Input';
import { editData } from '../exampleData';
import { documentCodes } from './DFR_DOC_CODES';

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

  const docCodeBodyTemplate = (rowData) => {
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
        onClick={(e) => onCellClickAltCheck(e)}
      >
        {getDocCodeLabel(rowData.docCode)}
      </div>
    );
  };

  const nameBodyTempalte = (rowData) => {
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
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => {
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
