import React, { useRef, useEffect, useState } from 'react';
import { ColumnGroup, DataTableProps as IPropTypes, Row } from '../..';
import { Column } from '../../../Column';
import { Button } from '../../../Button';
import { Tag } from '../../../Tag';
import { Input } from '../../../Input';
import { Link } from '../../../Link';
import { Badge } from '../../../Badge';
import { Dropdown } from '../../../Dropdown';
import { dataCars, data, leads, sales, scrollData } from '../../exampleData';
import { useStyletron } from '../../../../Themes';
import { DataTable } from '../..';
import { playgroundStyles } from '../../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, Wrapper, Story, PRIMARY_STORY, DocsStory, SourceContainer, Source } from '@storybook/addon-docs/blocks';


export default {
	title: 'Information/DataTable/Selection',
	component: DataTable,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<h3>Basic selection</h3>
					<DocsStory withToolbar id="information-datatable-selectionbasic--example" />

					<div className="seconday-story">
						<h3>Selection with radio buttons</h3>
						<DocsStory withToolbar id="information-datatable-selectionradio--example" />
					</div>

					<div className="seconday-story">
						<h3>Selection with checkboxes</h3>
						<DocsStory withToolbar id="information-datatable-selectioncheckbox--example" />
					</div>

					<div className="seconday-story">
						<h3>Multiple selection</h3>
						<DocsStory withToolbar id="information-datatable-selectionmultiple--example" />
					</div>
				</div>
			),
			source: {
				type: 'code',
				code: ``
			},
		},
	},
};

export const Default = () => {
	return (<></>);
};
