import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '../..';
import { Column } from '../../../Column';
import { Button } from '../../../Button';
import { Tag } from '../../../Tag';
import { Input } from '../../../Input';
import { Link } from '../../../Link';
import { Badge } from '../../../Badge';
import { Dropdown } from '../../../Dropdown';
import { dataCars, data, leads, sales, scrollData, statuses } from '../../exampleData';
import { useStyletron } from '../../../../Themes';
import { DataTable } from '../..';
import { playgroundStyles } from '../../../../Utilities/utils/Storybook/Customs';
import { Primary, DocsStory, SourceContainer } from '@storybook/addon-docs/blocks';
import { Datepicker } from '../../../Datepicker';

export default {
	title: 'Information/DataTable/Sticky',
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

