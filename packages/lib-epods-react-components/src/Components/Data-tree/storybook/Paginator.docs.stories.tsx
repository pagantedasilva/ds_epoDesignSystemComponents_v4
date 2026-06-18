import React, { useState } from 'react';
import { Column, DataTree, Row, ColumnGroup as ColumnGroupComponent } from '..';
import { Button } from '../../Button';
import { OnChangeParams, Option } from '../../Select/types';
import { useStyletron } from 'styletron-react';
import { Badge, Input, Link, Select, Tag } from '../..';
import { data } from './exampleData';
import { TreeTableSelectionEvent } from 'primereact/treetable';

export default {
  title: 'Information/DataTree/Paginator',
  component: DataTree,
};

export const Paginator = () => {
  const paginatorOptions: Option[] = [
    { id: 'Label', label: 'Label' },
    { id: 'LabelBorder', label: 'LabelBorder' },
    { id: 'GoTo', label: 'GoTo' },
    { id: 'GoToBorder', label: 'GoToBorder' },
    { id: 'GoToLabel', label: 'GoToLabel' },
    { id: 'GoToLabelBorder', label: 'GoToLabelBorder' },
    { id: 'ButtonsItemsGoTo', label: 'ButtonsItemsGoTo' },
    { id: 'ButtonsItemsGoToBorder', label: 'ButtonsItemsGoToBorder' },
    { id: 'ItemsLabel', label: 'ItemsLabel' },
    { id: 'ItemsLabelBorder', label: 'ItemsLabelBorder' },
    { id: 'Toolbar', label: 'Toolbar' },
  ];

  const [globalFilter1, setGlobalFilter1] = useState<string | null>(null);
  const [selectedNodeKeys1, setSelectedNodeKeys1] = useState<any>(null);
  const [paginatorType, setPaginatorType] = useState<Option | undefined>(paginatorOptions[5]);
  const [useCss] = useStyletron();

  const treeTableFuncMap: Record<string, React.Dispatch<React.SetStateAction<string | null>>> = {
    globalFilter1: setGlobalFilter1,
  };

  const getHeader = (globalFilterKey: string) => {
    return (
      <div className="p-treetable-title p-treetable-divider">
        <h3>Table title</h3>
        <div className="p-treetable-search">
          <Input
            type="search"
            onChange={(e) => treeTableFuncMap[`${globalFilterKey}`](e.target.value)}
            placeholder="Global Search"
            aria-label="Real label"
            iconBefore="search"
          />
        </div>
      </div>
    );
  };

  let header1 = getHeader('globalFilter1');
  const placeholder = 'Placeholder';

  const textBodyTemplate = (value: (typeof data)[number]) => {
    return <p>{value.data.text}</p>;
  };

  const tagBodyTemplate = (value: (typeof data)[number]) => {
    return <Tag closeable={false}>{value.data.tag}</Tag>;
  };

  const linkBodyTemplate = (value: (typeof data)[number]) => {
    return <Link>{value.data.link}</Link>;
  };
  const descriptionBodyTemplate = (value: (typeof data)[number]) => {
    return <p>{value.data.description}</p>;
  };

  const badgeBodyTemplate = (value: (typeof data)[number]) => {
    return <Badge theme="grey">{value.data.badge}</Badge>;
  };

  const buttonBodyTemplate = (value: (typeof data)[number]) => {
    return <Button theme="tertiary">{value.data.button}</Button>;
  };

  const footerGroup = (
    <ColumnGroupComponent>
      <Row>
        <Column footer="Totals:" colSpan={6} />
        <Column footer="Button 5" />
      </Row>
    </ColumnGroupComponent>
  );

  return (
    <>
      <DataTree
        value={data}
        data-epo="epo-data-tree"
        selectionKeys={selectedNodeKeys1}
        globalFilter={globalFilter1}
        header={header1}
        selectionMode="checkbox"
        onSelectionChange={(e: TreeTableSelectionEvent) => setSelectedNodeKeys1(e.value)}
        paginatorTemplate={paginatorType?.id?.toString() || 'GoToLabelBorder'}
        paginator
        footerColumnGroup={footerGroup}
        rows={5}
        sortingIconHide={true}
        sortMode="multiple"
      >
        <Column
          field="title"
          header="title"
          expander
          filterPlaceholder={placeholder}
          filter
          filterMatchMode="contains"
          sortable
        ></Column>
        <Column
          field="text"
          header="Subtitle"
          body={textBodyTemplate}
          filter
          filterPlaceholder={placeholder}
          filterMatchMode="contains"
          sortable
        ></Column>
        <Column
          field="tag"
          header="Subtitle"
          body={tagBodyTemplate}
          filter
          filterPlaceholder={placeholder}
          filterMatchMode="contains"
          sortable
        ></Column>
        <Column
          field="description"
          header="Subtitle"
          body={descriptionBodyTemplate}
          filter
          filterPlaceholder={placeholder}
          filterMatchMode="contains"
          sortable
        ></Column>
        <Column
          field="link"
          header="Subtitle"
          body={linkBodyTemplate}
          filter
          filterPlaceholder={placeholder}
          filterMatchMode="contains"
          sortable
        ></Column>
        <Column
          filterMatchMode="contains"
          field="badge"
          header="Subtitle"
          body={badgeBodyTemplate}
          filter
          filterPlaceholder={placeholder}
          sortable
        ></Column>
        <Column
          filterMatchMode="contains"
          field="button"
          header="Subtitle"
          body={buttonBodyTemplate}
          filter
          filterPlaceholder={placeholder}
          sortable
        ></Column>
      </DataTree>
      <Select
        placeholder="Select a Paginator Type"
        className={`${useCss({ width: '300px', marginTop: '10px' })}`}
        options={paginatorOptions}
        onChange={(params: OnChangeParams) => setPaginatorType(params.option)}
      />
    </>
  );
};
