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
		  class="epo_af epo_ag epo_ah epo_ai epo_aj epo_ak epo_al epo_am epo_an epo_ao epo_ap epo_aq"
		  data-baseweb="radio"
		  data-epo="epo-radio-20x"
		  data-testid="epo-radio"
		  part="epo-radio-20x"
		>
		  <div
		    class="epo_ah epo_ar epo_as epo_at epo_au epo_av epo_aw epo_ag epo_ax epo_ay epo_aj epo_az epo_al epo_b0 epo_b1 epo_b2 epo_b3 epo_b4 epo_b5 epo_b6 epo_b7 epo_b8 epo_b9 epo_ba epo_bb epo_bc epo_bd epo_be epo_bf epo_bg epo_bh epo_bi"
		  >
		    <div
		      class="epo_bj epo_as epo_at epo_au epo_av epo_bk epo_b5 epo_b6 epo_bl"
		    />
		  </div>
		  <input
		    class="epo_b3 epo_ax epo_aj epo_az epo_al epo_b0 epo_an epo_ap epo_ao epo_aq epo_bm epo_bn epo_ai"
		    tabindex="0"
		    type="radio"
		    value="1"
		  />
		</label>
	`);
	});
});
