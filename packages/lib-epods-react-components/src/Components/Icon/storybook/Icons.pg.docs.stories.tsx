import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Column } from '../../Column';
import { DataTable } from '../../Data-table';
import { Verified } from '@epo/epods-svg-icons/lib/Icons/Verified';
import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Input } from '../../Input';
import { data as svgData } from './Data';
import { dataV3 as svgDataV3 } from './DataV3';
import manifest from './config/manifest';
import {
  buildBase64IconData,
  codeBodyTemplate,
  iconBodyTemplate,
  updateSVGIconData,
  versionTemplate,
  ligatureTemplate,
} from './templates';
import { argTypes } from './config/argTypes';
import { EIconSourceMap, TIconData, ManifestEntry } from './config/types';
import { ColumnProps } from 'primereact/column';
import { Select } from '../../Select';
import { Value } from '../../Select/types';

export default {
  title: 'Basics/Iconography/Icons',
  component: Verified,
  argTypes: {
    size: argTypes.size,
    color: argTypes.color,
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

const options = Object.entries(EIconSourceMap).map(([id, label]) => ({ id, label }));

export const Example = ({ size = 'medium', color }) => {
  const [items, setItems] = useState<TIconData[]>([]);
  const [sourceFilter, setSourceFilter] = useState<string | null>(null);
  const [sourceValue, setSourceValue] = useState<Value>([]);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);
  const dt = useRef(null);

  useEffect(() => {
    const allData = [
      ...buildBase64IconData(manifest as ManifestEntry[]),
      ...updateSVGIconData(svgDataV3, 'SVGV3'),
      ...updateSVGIconData(svgData, 'SVGV2'),
    ];
    allData.sort((a, b) => a.data.groupKey.localeCompare(b.data.groupKey));
    setItems(allData);
  }, []);

  const filteredItems = useMemo(() => {
    if (!sourceFilter) return items;
    return items.filter((item) => item.data.source === sourceFilter);
  }, [items, sourceFilter]);

  const header = (
    <div className="p-datatable-title p-datatable-divider d-flex justify-content-between p-m">
      <h3 className="m-0">Iconography</h3>
      <div className="p-datatable-search d-flex">
        <div style={{ width: '400px' }} className="mr-m">
          <Select
            aria-label="Filter icons by source"
            placeholder="All sources"
            value={sourceValue}
            onChange={(params) => {
              setSourceValue(params.value);
              setSourceFilter((params.option?.label as string) ?? null);
            }}
            options={options}
          />
        </div>
        <Input
          type="search"
          onChange={(e) => {
            const value = (e.target as HTMLInputElement).value;
            setGlobalFilter(value || null);
          }}
          placeholder="Search by ligature"
          aria-label="Search icons by ligature"
          iconBefore="search"
        />
      </div>
    </div>
  );

  const columns = columnFactory(size, color);

  return (
    <main role="main" className="mx-auto">
      <DataTable
        ref={dt}
        value={filteredItems}
        header={header}
        sortMode="single"
        sortField="data.ligature"
        sortOrder={1}
        globalFilter={globalFilter}
        globalFilterFields={['data.ligature']}
        size="compact"
        rows={50}
        paginator
        paginatorTemplate="ItemsLabel"
        emptyMessage="No icons found."
        showGridlines
      >
        {columns.map((col, index) => (
          <Column key={`${col.field}-${index}`} {...col} />
        ))}
      </DataTable>
    </main>
  );
};

////////////
// Components and column factory
///////////

const columnFactory = (size: string, color?: string): Partial<ColumnProps>[] => [
  {
    field: 'icon',
    header: 'Icon',
    body: iconBodyTemplate(size, color),
    style: { width: '40px' },
  },
  {
    field: 'ligature',
    header: 'Ligature',
    filterMatchMode: 'contains',
    filterField: 'data.ligature',
    body: ligatureTemplate,
    resizeable: true,
    style: { maxWidth: '200px' },
  },
  {
    field: 'import',
    header: 'Import',
    body: codeBodyTemplate('import', 'Copy icon import'),
  },
  {
    field: 'usage',
    header: 'Usage',
    body: codeBodyTemplate('usage', 'Copy icon usage'),
    style: { minWidth: '200px' },
  },
  {
    field: 'version',
    header: versionTemplate.header,
    body: versionTemplate.body,
    style: { minWidth: '180px' },
  },
];
