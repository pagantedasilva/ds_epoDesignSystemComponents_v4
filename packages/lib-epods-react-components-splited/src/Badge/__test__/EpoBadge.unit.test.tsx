import * as React from 'react';
import { shallow } from 'enzyme';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Badge } from '../index';

const engine = new Styletron();

describe('Badge', () => {
	it('should render a Badge and take a snapshot', () => {
		const wrapper = shallow(
			<StyletronProvider value={engine}>
				<Badge>100</Badge>
			</StyletronProvider>,
		);
		expect(wrapper).toMatchSnapshot();
	});
});
