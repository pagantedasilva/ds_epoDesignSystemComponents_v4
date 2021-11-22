import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ProgressBar } from '../';

describe('Progress bar component', () => {
	const ProgressBarWithThemeDefault = wrappedWithTheme(<ProgressBar data-testid="epo-progressbar" value={20} />);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<ProgressBarWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { getByTestId } = render(<ProgressBarWithThemeDefault />);

		const progressBar = getByTestId('epo-progressbar');
		expect(progressBar).toHaveAttribute('value', '20');
		expect(progressBar).toHaveAttribute('aria-valuemax', '100');
		expect(progressBar).toHaveAttribute('aria-valuemin', '0');
		expect(progressBar).toHaveAttribute('aria-valuenow', '20');
	});

	test('is rendered with label', () => {
		const { getByText } = render(<ProgressBar value={20} showLabel />);
		expect(getByText('20% Loaded')).toBeInTheDocument();
	});

	test('is rendered with custom label', () => {
		const { getByTestId } = render(
			<ProgressBar
				value={20}
				showLabel
				data-testid="epo-progressbar"
				getProgressLabel={(currentValue: any, successValue: any) => {
					return (
						<div style={{ display: 'flex', justifyContent: 'space-between' }}>
							<div>
								{' '}
								{currentValue} Mb out of {successValue} Mb downloaded{' '}
							</div>
							<div> {(currentValue * 100) / successValue}% </div>
						</div>
					);
				}}
			/>,
		);
		expect(getByTestId('epo-progressbar')).toMatchInlineSnapshot(`
		<div
		  aria-valuemax="100"
		  aria-valuemin="0"
		  aria-valuenow="20"
		  class=""
		  data-baseweb="progress-bar"
		  data-epo="epo-progressbar"
		  data-testid="epo-progressbar"
		  value="20"
		>
		  <div
		    class=""
		  >
		    <div
		      class=""
		    >
		      <div
		        class=""
		      />
		    </div>
		  </div>
		  <div
		    class=""
		  >
		    <div
		      style="display: flex; justify-content: space-between;"
		    >
		      <div>
		         
		        20
		         Mb out of 
		        100
		         Mb downloaded
		         
		      </div>
		      <div>
		         
		        20
		        % 
		      </div>
		    </div>
		  </div>
		</div>
	`);
	});
});
