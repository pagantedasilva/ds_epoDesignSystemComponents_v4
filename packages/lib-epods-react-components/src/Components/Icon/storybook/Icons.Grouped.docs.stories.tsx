import React, { useEffect, useRef, useState } from 'react';
import { Column } from '../../Column';
import { DataTable } from '../../Data-table';
import { Verified } from '@epo/epods-svg-icons/lib/Icons/Verified';
import { Primary } from '@storybook/addon-docs';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Input } from '../../Input';
import { data as svgData } from './Data';
import { dataV3 as svgDataV3 } from './DataV3';
import manifest from './config/manifest';
import { MIcon } from '..';
import { argTypes } from './config/argTypes';
import { TIconData, ManifestEntry } from './config/types';
import { ColumnProps } from 'primereact/column';
import {
  buildBase64IconData,
  codeBodyTemplate,
  iconBodyTemplate,
  updateSVGIconData,
  versionTemplate,
  sourceBodyTemplate,
} from './templates';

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

export const GroupedIcons = ({ size = 'medium', color }) => {
  const [items, setItems] = useState<TIconData[]>([]);
  const [globalFilter, setGlobalFilter] = useState<string | null>(null);
  const [expandedRows, setExpandedRows] = useState(null);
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

  const header = (
    <div className="p-datatable-title p-datatable-divider d-flex justify-content-between p-m">
      <h3 className="m-0">Iconography</h3>
      <div className="p-datatable-search">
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

  const rowGroupHeader = (data: TIconData) => {
    const primaryLigature = data.data.groupKey.split(', ')[0];
    return (
      <div className="d-inline-flex gap-m align-items-start">
        <span className="font-bold">{data.data.groupKey}</span>
        <span className="set-v3">
          <MIcon icon={primaryLigature} size={size} color={color} />
        </span>
      </div>
    );
  };

  const columns = columnFactory(size, color);

  return (
    <main role="main" className="mx-auto">
      <DataTable
        ref={dt}
        value={items}
        header={header}
        rowGroupMode="subheader"
        groupRowsBy="data.groupKey"
        sortMode="single"
        sortField="data.groupKey"
        sortOrder={1}
        expandableRowGroups
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data)}
        rowGroupHeaderTemplate={rowGroupHeader}
        globalFilter={globalFilter}
        globalFilterFields={['data.ligature']}
        size="compact"
        rows={50}
        paginator
        paginatorTemplate="ItemsLabel"
        emptyMessage="No icons found."
        showGridlines
      >
        {columns.map((col) => (
          <Column key={col.field} {...col} />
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
    field: 'data.ligature',
    header: 'Icon',
    body: iconBodyTemplate(size, color),
    style: { width: '40px' },
  },
  {
    field: 'data.import',
    header: 'Import',
    body: codeBodyTemplate('import', 'Copy icon import'),
  },
  {
    field: 'data.usage',
    header: 'Usage',
    body: codeBodyTemplate('usage', 'Copy icon usage'),
    style: { minWidth: '200px' },
  },
  {
    field: 'data.source',
    header: 'Source',
    body: sourceBodyTemplate,
    style: { width: '150px' },
  },
  {
    field: 'data.version',
    header: versionTemplate.header,
    body: versionTemplate.body,
    style: { width: '180px' },
  },
];
