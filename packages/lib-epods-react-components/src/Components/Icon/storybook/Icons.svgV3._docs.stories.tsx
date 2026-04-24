import React, { useEffect, useRef, useState } from 'react';
import { Column } from '../../Column';
import { DataTable } from '../../Data-table';

import { Verified } from '@epo/epods-svg-icons/lib/Icons/Verified';
import { Input } from '../../Input';
import { data as svgData } from './Data';
import { dataV3 as svgDataV3 } from './DataV3';
import { ligatureList } from '../utils/ligature_list';
import { MIcon } from '..';
import { argTypes } from './config/argTypes';
import { TIconData } from './config/types';
import { Primary } from '@storybook/addon-docs';

export default {
  title: 'Experimental/Icons',
  component: Verified,
  argTypes: {
    size: argTypes.size,
    color: {
      ...argTypes.color,
      table: {
        ...argTypes.color.table,
        defaultValue: {
          summary: 'currentColor',
        },
      },
    },
  },
  parameters: {
    experimental: true,
    docs: {
      page: () => (
        <div className="docstable">
          <Primary />
        </div>
      ),
    },
  },
};

export const SvgV3 = ({ size = 'medium', color }) => {
  const [items, setItems] = useState([]);
  const [selectedRows, setSelectedRows] = useState(null);
  const [globalFilter, setGlobalFilter] = useState(null);
  const toast = useRef(null);
  const dt = useRef(null);

  useEffect(() => {
    setItems(updateWithBase64Icons(svgDataV3));
  }, []);

  const header = (
    <div className="p-datatable-title p-datatable-divider d-flex justify-content-between">
      <h3 className="m-0">Iconography</h3>
      <div className="p-datatable-search">
        <Input
          type="search"
          onChange={(e: any) => {
            const value = (e.target as HTMLInputElement).value;
            setGlobalFilter(value || null);
          }}
          placeholder="Global Search"
          aria-label="Real label"
          iconBefore="search"
        />
      </div>
    </div>
  );
  const onColReorder = () => {
    toast.current.show({ severity: 'success', summary: 'Column Reordered', life: 3000 });
  };

  const onRowReorder = (e: any) => {
    setItems(e.value);
  };

  const ligatureBodyTemplate = (value) => {
    return value.data.ligature;
  };

  const iconBodyV2Template = (value) => {
    const ligature = value.data.ligature.split(',')?.[0];
    return <MIcon icon={ligature} size={size} color={color} />;
  };

  const iconBodyV3Template = (value) => {
    const ligature = value.data.ligature.split(',')?.[0];
    return (
      <span className="set-v3">
        <MIcon icon={ligature} size={size} color={color} />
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
      globalFilterFields={['data.ligature']}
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
        header="SVG V2"
        body={(data) => {
          const svg = svgData.find((d) => d.data.ligature === data.data.ligature);
          return svg?.data?.tag?.(size, color) ?? '--';
        }}
        // sortable
        filterMatchMode="contains"
        filterField="data.tag"
        sortField="data.tag"
        style={{ width: '50px' }}
      />
      <Column
        field="tagv3"
        header="SVG V3"
        body={(data) => {
          return data.data?.tag?.(size, color) ?? '--';
        }}
        style={{ width: '50px' }}
      />
      <Column
        field="v2"
        header="Icon-Font-V2"
        body={iconBodyV2Template}
        filterMatchMode="contains"
        filterField="data.ligature"
        sortField="data.ligature"
        style={{ width: '50px' }}
      />
      <Column
        field="v3"
        header="Icon-Font-V3"
        body={iconBodyV3Template}
        filterMatchMode="contains"
        filterField="data.ligature"
        sortField="data.ligature"
        style={{ width: '50px' }}
      />
      <Column
        field="ligature"
        header="Ligature"
        body={ligatureBodyTemplate}
        filterMatchMode="contains"
        filterField="data.ligature"
        sortField="data.ligature"
        style={{ width: '200px' }}
      />
    </DataTable>
  );
};

const template = (ligature): TIconData => ({
  data: { title: ligature, text: '-', tag: '-', ligature, usage: `<MIcon icon='${ligature}'/>` },
});

const updateWithBase64Icons = (svgData: TIconData[]) => {
  const svgDistinctLigatures = new Set(svgData.flatMap((icon) => icon.data.ligature.split(', ')));
  return ligatureList.reduce((acc: TIconData[], l: string) => {
    if (!svgDistinctLigatures.has(l)) {
      acc.push(template(l));
    }
    return acc;
  }, svgData);
};
