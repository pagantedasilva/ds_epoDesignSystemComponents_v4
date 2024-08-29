import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '..';
import { Column } from '../../Column';
import { Button } from '../../Button';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Dropdown } from '../../Dropdown';
import { dataCars, data, leads, sales, scrollData, statuses } from '../exampleData';
import { useStyletron } from '../../../Themes';
import { DataTable } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, DocsStory, SourceContainer } from '@storybook/addon-docs/blocks';
import { Datepicker } from '../../Datepicker';

export default {
  title: 'Information/DataTable/Beharvious/ColumnSticky',
  component: DataTable,
  argTypes: {},
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const Example = () => {
					const header = (
						<div className="p-datatable-title p-datatable-divider">
							<h3>Horizontal and Vertical</h3>
						</div>
					);
				
					return (
						<div className="resizable border border-light p-m"  >
							<DataTable header={header} value={scrollData} scrollHeight="400px" scrollable={true} >
								<Column field="year" header="Year" style={{ width: '350px', position: 'sticky', left: '0', background: 'var(--epods--color-bg-heading)', boxShadow: '0 -1px 0 0 var(--epods--color-border-light) inset, -1px 0 0 0 var(--epods--color-border-light) inset' }} />
								<Column field="brand" header="Brand" style={{ width: '350px' }} />
								<Column field="color" header="Color" style={{ width: '350px' }} />
							</DataTable>
						</div>
					);
				};
				`,
      },
    },
  },
};

export const Example = () => {
  const header = (
    <div className="p-datatable-title p-datatable-divider">
      <h3>Horizontal and Vertical</h3>
    </div>
  );

  const styles = `
	.frozen-column-right {
		width: 150px;
		position: sticky;
		right: 0px; 
		background: var(--epods--color-bg);
		box-shadow: 0 -1px 0 0 var(--epods--color-border-light), 1px 0 0 0 var(--epods--color-border-light) inset
	}
	th.frozen-column-right {
		right: 8px; 
		background: var(--epods--color-bg-heading);
		box-shadow: 0 -1px 0 0 var(--epods--color-border-light) inset;
		top: 1px;
	}`;

  return (
    <div className="resizable border border-light p-m">
      <style>{styles}</style>
      <DataTable header={header} value={scrollData} scrollHeight="400px" scrollable={true}>
        <Column field="year" header="Year" style={{ width: '150px' }} className="border-right border-light" frozen />
        <Column field="brand" header="Brand" style={{ width: '350px' }} />
        <Column field="color" header="Color" style={{ width: '350px' }} />
        <Column field="color" header="Color2" style={{ width: '350px' }} />
        <Column field="color" header="Color3" className="frozen-column-right" style={{ width: '150px' }} />
      </DataTable>
    </div>
  );
};
