import React from 'react';
import { render, screen, fireEvent } from "@testing-library/react";

import { Datepicker } from '../';
import { wrappedWithTheme } from "../../../Utilities/test/test-utils";
import { FormControl } from "../../Form-control";

describe('Datepicker component', () => {
	test('is rendered', () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Datepicker
				id="dtp-001"
				clearable
				trapTabbing
				value={[new Date()]}
				onChange={onChange}
				data-testid="epo-datepicker"
			/>);
		render(<DPComponent />);

		expect(screen.getByText('Press the down arrow key to interact with the calendar and select a date. Press the escape button to close the calendar.')).toBeInTheDocument();
	});

	test('is rendered in disabled mode', () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<FormControl disabled label={'label'} caption={() => 'caption'}>
				<Datepicker
					value={[]}
					onChange={onChange}
					data-testid="epo-datepicker"
				/>
			</FormControl>);

		const { container } = render(<DPComponent />);

		expect(container.querySelector('input')).toHaveAttribute('disabled', '');
	});

	test('is rendered in error mode', () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<FormControl error label={'label'} caption={() => 'caption'}>
				<Datepicker
					value={[]}
					onChange={onChange}
					data-testid="epo-datepicker"
				/>
			</FormControl>);

		const { container } = render(<DPComponent />);

		expect(container.querySelector('input')).toHaveAttribute('aria-invalid', 'true');
	});

	test('is rendered in positive mode', () => {
		const onChange = jest.fn();

		const DPComponent = wrappedWithTheme(
			<FormControl positive label={'label'} caption={() => 'caption'}>
				<Datepicker
					value={[]}
					onChange={onChange}
					data-testid="epo-datepicker"
				/>
			</FormControl>);

		const { container } = render(<DPComponent />);

		expect(container.querySelector('input')).toHaveAttribute('aria-invalid', 'false');
	});

	test('is rendered with min max dates', async () => {
		const onChange = jest.fn();
		const minDate = new Date(new Date().getFullYear(), new Date().getMonth(), 3);
		const maxDate = new Date(new Date().getFullYear(), new Date().getMonth(), 28);

		const DPComponent = wrappedWithTheme(
			<FormControl positive label={'label'} caption={() => 'caption'}>
				<Datepicker
					minDate={minDate}
					maxDate={maxDate}
					value={[new Date()]}
					onChange={onChange}
				/>
			</FormControl>);

		const { debug, container } = render(<DPComponent />);

		const element = container.querySelector('input');

		console.log('element', element);

		if (element) {
			element.focus();
			await fireEvent.click(element);

			debug();

			expect(screen.getByText("2")).toHaveAttribute('aria-label', 'Not avail22able. Wednesday, June 2nd 2021. ');
		}
	});
})
