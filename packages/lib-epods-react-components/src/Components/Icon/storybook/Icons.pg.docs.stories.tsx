import React, { ReactElement, useEffect, useRef, useState } from 'react';
import { Column } from '../../Column';
import { DataTable } from '../../Data-table';

import { Verified } from '@epo/epods-svg-icons/lib/Icons/Verified';
import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Input } from '../../Input';
import { data as svgData } from './Data';
import ligature_list from '../utils/ligature_list';
import { MIcon } from '..';

export default {
  title: 'Basics/Iconography/Icons',
  component: Verified,
  argTypes: {
    size: {
      description: 'Defines the size of the icon',
      control: {
        type: 'select',
        options: ['x-small', 'small', 'medium', 'large', 'x-large'],
      },
      type: {
        required: false,
      },
      table: {
        category: 'Appearance',
        type: {
          summary: "'x-small' | 'small' | 'medium' | 'large' | 'x-large' | String",
        },
        defaultValue: {
          summary: 'medium',
        },
      },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const Example = ({ size = 'medium' }) => {
  const [items, setItems] = useState<any>([]);
  const [_, setSelectedRows] = useState(null);
  const [globalFilter, setGlobalFilter] = useState<any>(null);
  const toast = useRef<any>(null);
  const dt = useRef<any>(null);

  useEffect(() => {
    setItems(updateWithBase64Icons(svgData));
  }, []);

  const header = (
    <>
      <div className="p-datatable-title p-datatable-divider d-flex justify-content-between">
        <h3 className="m-0">Iconography</h3>
        <div className="p-datatable-search">
          <Input
            type="search"
            onChange={(e: any) => setGlobalFilter((e.target as HTMLInputElement).value)}
            placeholder="Global Search"
            aria-label="Real label"
            iconBefore="search"
          />
        </div>
      </div>
    </>
  );
  const onColReorder = () => {
    toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
  };

  const onRowReorder = (e: any) => {
    setItems(e.value);
  };

  const textBodyTemplate = (value) => {
    return <b>{value.data.text}</b>;
  };

  const tagBodyTemplate = (value) => {
    return value.data.tag(size);
  };

  const ligatureBodyTemplate = (value) => {
    return value.data.ligature;
  };

  const descriptionBodyTemplate = (value) => {
    return <code>{value.data.description}</code>;
  };

  const iconBodyV2Template = (value) => {
    const ligature = value.data.ligature.split(',')?.[0];
    return <MIcon icon={ligature} size={size} />;
  };

  const iconBodyV3Template = (value) => {
    const ligature = value.data.ligature.split(',')?.[0];
    return (
      <span className="set-v3">
        <MIcon icon={ligature} size={size} />
      </span>
    );
  };

  return (
    <DataTable
      size="compact"
      ref={dt}
      value={items}
      header={header}
      globalFilter={globalFilter}
      rows={50}
      emptyMessage="No records found."
      onSelectionChange={(e: any) => setSelectedRows(e.value)}
      reorderableColumns
      paginator
      onRowReorder={onRowReorder}
      onColReorder={onColReorder}
      paginatorTemplate="ItemsLabel"
    >
      <Column
        field="tag"
        header="SVG Icon component"
        body={tagBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.tag"
        sortField="data.tag"
        style={{ width: '100px' }}
      />
      <Column
        field="v2"
        header="EPO-DS-Custom-Icon-Font-V2"
        body={iconBodyV2Template}
        sortable
        filterMatchMode="contains"
        filterField="data.ligature"
        sortField="data.ligature"
        style={{ width: '200px' }}
      />
      <Column
        field="v3"
        header="EPO-DS-Icon-Font-V3"
        body={iconBodyV3Template}
        sortable
        filterMatchMode="contains"
        filterField="data.ligature"
        sortField="data.ligature"
        style={{ width: '200px' }}
      />
      <Column
        field="ligature"
        header="Ligature"
        body={ligatureBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.ligature"
        sortField="data.ligature"
        style={{ width: '200px' }}
      />
      <Column
        field="text"
        header="Component name"
        body={textBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.text"
        sortField="data.text"
        style={{ width: '200px' }}
      />
      <Column
        field="description"
        header="Import"
        body={descriptionBodyTemplate}
        sortable
        filterMatchMode="contains"
        filterField="data.description"
        sortField="data.description"
      />
    </DataTable>
  );
};

type TIconData = {
  data: {
    title: string;
    text: string;
    tag: ReactElement | string;
    ligature: string;
    description: string;
  };
};

const template = (ligature): TIconData => ({
  data: { title: ligature, text: '-', tag: '-', ligature, description: `<MIcon icon='${ligature}'/>` },
});

const updateWithBase64Icons = (svgData: TIconData[]) => {
  const svgDistinctLigatures = svgData.flatMap((icon) => icon.data.ligature.split(', '));
  return ligature_list.reduce((acc: TIconData[], l: string) => {
    if (!svgDistinctLigatures.includes(l)) {
      acc.push(template(l));
    }
    return acc;
  }, svgData);
};
