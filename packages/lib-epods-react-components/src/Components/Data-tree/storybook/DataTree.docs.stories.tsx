import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import React, { useState } from 'react';
import { DataTree } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { data2 as data } from './exampleData';

export default {
  title: 'Information/DataTree',
  component: DataTree,
  argTypes: {
    header: { table: { category: 'Layout properties' }, type: 'boolean' },
    footer: { table: { category: 'Layout properties' }, type: 'boolean' },
    sortable: { table: { category: 'Column properties' }, type: 'boolean' },
    filter: { table: { category: 'Column properties' }, type: 'boolean' },
    paginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: false },
    alwaysShowPaginator: { table: { category: 'Pagination' }, type: 'boolean', defaultValue: true },
    rows: { table: { category: 'Pagination' }, type: 'number', defaultValue: 5 },
    paginatorTemplate: {
      table: { category: 'Pagination' },
      control: {
        type: 'select',
        options: ['Label', 'LabelBorder', 'GoTo', 'GoToBorder', 'GoToLabel', 'GoToLabelBorder'],
        defaultValue: 'Label',
      },
    },
    size: {
      table: { category: 'Layout properties' },
      type: 'select',
      options: ['mini', 'compact', 'default', 'large'],
      defaultValue: 'default',
    },
    sortingIconHide: {
      table: { category: 'Custom properties' },
      type: 'boolean',
      defaultValue: false,
    },
  },
  parameters: {
    epo: 'playground',
    docs: {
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
  paginatorTemplate,
  rows,
  alwaysShowPaginator,
  paginator,
  sortingIconHide,
}: any) => {
  const [globalFilter1, setGlobalFilter1] = useState<string | null>(null);

  const treeTableFuncMap: Record<string, React.Dispatch<React.SetStateAction<string | null>>> = {
    globalFilter1: setGlobalFilter1,
  };

  const globalSearchPlaceholder = 'Search';

  const getHeader = (globalFilterKey: string) => {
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

  const footerBar = <h6 className="my-s">Showing {rows} items</h6>;

  const placeholder = 'Filtered by...';

  const textBodyTemplate = (value: (typeof data)[number]) => {
    return <p>{value.data.text}</p>;
  };

  const contactBodyTemplate = (value: (typeof data)[number]) => {
    return (
      <p>
        {value.data.name}: {value.data.email}
      </p>
    );
  };

  const linkBodyTemplate = (value: (typeof data)[number]) => {
    return <Link>{value.data.link}</Link>;
  };

  return (
    <DataTree
      className="test-props-root"
      value={data}
      globalFilter={globalFilter1}
      paginatorTemplate={paginatorTemplate}
      rows={rows}
      alwaysShowPaginator={alwaysShowPaginator}
      paginator={paginator}
      header={header && headerBar}
      footer={footer && footerBar}
      showGridlines={bordered}
      stripedRows={stripped}
      size={size}
      sortingIconHide={sortingIconHide}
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
