import React, { useState } from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Dropdown } from '../../Dropdown';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../../Icon';
import { Label } from '../../Typography';
import { TimePicker, TimePickerProps } from '../';
import { TYPE, SIZE } from '../types';
import { overrides as customOverrides } from '../overrides';


describe('TimePicker component', () => {

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered with default props', () => {
		const TimePickerDefault = wrappedWithTheme(
			<div style={{ maxWidth: '450px', height: '250px' }}>
				<Label for="tp-example" className="mb-s">Experimental TimePicker:</Label>
				<TimePicker
					id="tp-example"
				/>
			</div>

		);
		render(<TimePickerDefault />);
	});

	test('types', () => {
		const type = TYPE;
		const size = SIZE;
		console.log(type)
		console.log(size)
	});

	test('overrides', () => {
		const props = {
			searchable: true,
			multi: true,
			preset: "multi"

		}

		customOverrides(props, true, true, "test", "testcss")
	});
});
