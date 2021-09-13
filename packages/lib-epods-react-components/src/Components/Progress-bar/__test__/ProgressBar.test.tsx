import React from 'react';
import { render } from '@testing-library/react';

import { ProgressBar } from '../';

describe('Progress bar component', () => {
	test('is rendered', () => {
		const { getByTestId } = render(<ProgressBar data-testid="epo-progressbar" value={20} />);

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
		  data-epo="epo-progressbar-20x"
		  data-testid="epo-progressbar"
		  part="epo-progressbar-20x"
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
