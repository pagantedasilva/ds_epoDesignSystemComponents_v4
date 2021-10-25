import React from 'react';
import { render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Stepper } from '../../Stepper';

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
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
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

	test('is rendered', () => {
		const StepperWithTheme = wrappedWithTheme(<StepperComponent testId={testId} />);

		render(<StepperWithTheme />);
		expect(screen.getByTestId('epo-stepper')).toMatchSnapshot();
	});
});
