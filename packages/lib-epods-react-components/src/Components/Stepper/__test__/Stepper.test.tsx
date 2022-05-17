import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Stepper } from '../../Stepper';
import * as meta from '../../../meta-data.json';

const StepperComponent = (props: any) => {
	const [activeIndex, setActiveIndex] = React.useState(2);
	const interactiveItems = [
		{
			label: 'Personal',
			command: () => {},
		},
		{
			label: 'Seat',
			command: () => {},
		},
		{
			label: 'Payment',
			command: () => {},
		},
		{
			label: 'Confirmation',
			command: () => {},
		},
	];

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
			<Stepper
				model={interactiveItems}
				activeIndex={activeIndex}
				onSelect={e => setActiveIndex(e.index)}
				readOnly={false}
				variant="dot"
			/>
		</div>
	);
};

describe('Stepper component', () => {
	const testId = 'epo-stepper';
	const StepperWithThemeDefault = wrappedWithTheme(<StepperComponent data-testid={testId} />);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<StepperWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		render(<StepperWithThemeDefault />);
		expect(screen.getByTestId('epo-step')).toMatchSnapshot();
	});
});
