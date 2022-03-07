import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Radio } from '../';
import { MIcon } from '../../Icon';

describe('Radio component', () => {
	const RadioWithThemeDefault = wrappedWithTheme(
		<Radio value="1" description={'Some description for the radio button'} data-testid="epo-radio">
			{'Some label for the radio button'}
			<MIcon icon="info" color="lightblue" size="16px" style={{ verticalAlign: 'text-top' }}></MIcon>
		</Radio>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<RadioWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { getByTestId } = render(<RadioWithThemeDefault />);
		expect(getByTestId('epo-radio')).toMatchInlineSnapshot(`
		<label
		  class="epo_af epo_ag epo_ah epo_ai epo_aj epo_ak epo_al epo_am epo_an epo_ao epo_ap epo_aq epo_ar"
		  data-baseweb="radio"
		  data-epo="epo-radio-30x"
		  data-testid="epo-radio"
		  part="epo-radio-30x"
		>
		  <div
		    class="epo_ah epo_as epo_at epo_au epo_av epo_aw epo_ax epo_ag epo_ay epo_az epo_aj epo_b0 epo_al epo_b1 epo_b2 epo_b3 epo_b4 epo_b5 epo_b6 epo_b7 epo_b8 epo_b9 epo_ba epo_bb epo_bc epo_bd epo_be epo_bf epo_bg epo_bh epo_bi epo_bj"
		  >
		    <div
		      class="epo_bk epo_at epo_au epo_av epo_aw epo_bl epo_b6 epo_b7 epo_bm"
		    />
		  </div>
		  <input
		    class="epo_b4 epo_ay epo_aj epo_b0 epo_al epo_b1 epo_an epo_ap epo_ao epo_aq epo_bn epo_bo epo_ai"
		    tabindex="0"
		    type="radio"
		    value="1"
		  />
		</label>
	`);
	});
});
