import React from 'react';
import { render, screen, fireEvent } from "@testing-library/react";

import { DataTable } from '../';
import { Column } from "../../Column";
import { data } from '../exampleData';
import { Input } from "../../Input";
import { Button } from "../../Button";
import { Link } from "../../Link";
import { Tag } from "../../Tag";
import { Badge } from "../../Badge";
import { BaseProvider } from "../../../Themes";
import { Theme } from "../../../Themes/themeProvider/ThemeProvider";

const DatatableComponent = () => {
	const onChange = jest.fn((event: any) => event.value);
	const onSelectionChange = jest.fn((event: any) => event.value);

	const textBodyTemplate = (value: { data: { text: string } }) => {
		return <p>{value.data.text}</p>;
	};
	const descriptionBodyTemplate = (value: { data: { description: string }}) => {
		return <p>{value.data.description}</p>;
	};
	const tagBodyTemplate = (value: { data: { tag: string }}) => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};
	const linkBodyTemplate = (value: { data: { link: string }}) => {
		return <Link>{value.data.link}</Link>;
	};
	const badgeBodyTemplate = (value: { data: { badge: string }}) => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};
	const buttonBodyTemplate = (value: { data: { button: string }}) => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	const header = (
		<>
			<div className="p-datatable-title p-datatable-divider">
				<h3>Table title</h3>
				<div className="p-datatable-search">
					<Input
						type="search"
						onChange={onChange}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
				</div>
			</div>

			<div className="p-datatable-buttons p-datatable-divider flex">
				<h5 className="mr-m"> 4 Selected</h5>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Link className="mr-m">This is a link</Link>
			</div>
		</>
	);

	return <DataTable
		value={data}
		header={header}
		emptyMessage="No records found."
		onSelectionChange={onSelectionChange}
		reorderableColumns
	>
		<Column rowReorder style={{ width: '0em' }} />
		<Column
			field="text"
			header="Subtitle"
			body={textBodyTemplate}
			filter
			filterPlaceholder="Placeholder"
			sortable
			filterMatchMode="contains"
			filterField="data.text"
			sortField="data.text"
		/>
		<Column
			field="tag"
			header="Subtitle"
			body={tagBodyTemplate}
			filter
			filterPlaceholder="Placeholder"
			sortable
			filterMatchMode="contains"
			filterField="data.tag"
			sortField="data.tag"
		/>
		<Column
			field="description"
			header="Subtitle"
			body={descriptionBodyTemplate}
			filter
			filterPlaceholder="Placeholder"
			sortable
			filterMatchMode="contains"
			filterField="data.description"
			sortField="data.description"
		/>
		<Column
			field="link"
			header="Subtitle"
			body={linkBodyTemplate}
			filter
			filterPlaceholder="Placeholder"
			sortable
			filterMatchMode="contains"
			filterField="data.link"
			sortField="data.link"
		/>
		<Column
			field="badge"
			header="Subtitle"
			body={badgeBodyTemplate}
			filter
			filterPlaceholder="Placeholder"
			sortable
			filterMatchMode="contains"
			filterField="data.badge"
			sortField="data.badge"
		/>
		<Column
			field="button"
			header="Subtitle"
			body={buttonBodyTemplate}
			filter
			filterPlaceholder="Placeholder"
			sortable
			filterMatchMode="contains"
			filterField="data.button"
			sortField="data.button"
		/>
	</DataTable>
}

describe('Datatable component', () => {
	test('is rendered', () => {
		render(
			<BaseProvider theme={Theme}>
				<DatatableComponent />
			</BaseProvider>);

		expect(screen.getByText('Cloud text')).toBeInTheDocument();
		expect(screen.getByText('Downloads text')).toBeInTheDocument();
		expect(screen.getByText('Desktop text')).toBeInTheDocument();
		expect(screen.getByText('Tag 4')).toBeInTheDocument();
	});

	// The search is not applied for the moment - the input is not in our control
	xtest('filters the data', () => {
		const { debug, container} = render(
			<BaseProvider theme={Theme}>
				<DatatableComponent />
			</BaseProvider>);
		const input = container.querySelector('input');

		// await fireEvent.click(screen.getByText('search'));
		fireEvent.change(input as HTMLInputElement, {target: { value: 'mm'}})

		expect(screen.getByText('Cloud text')).toBeInTheDocument();
		expect(screen.getByText('Downloads text')).toBeInTheDocument();
		expect(screen.getByText('Desktop text')).toBeInTheDocument();
		expect(screen.getByText('Tag 4')).toBeInTheDocument();
	});
})
