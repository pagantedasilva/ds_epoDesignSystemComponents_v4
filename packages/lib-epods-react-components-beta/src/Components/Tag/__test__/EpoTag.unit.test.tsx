import * as React from 'react';
import { shallow } from 'enzyme';

import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';

import { Tag } from '../index';

const engine = new Styletron();

describe('Tag', () => {
	it('should render Tags and take a snapshot', () => {
		const handleSelected = jest.fn();
		const handleSelected2 = jest.fn();
		const wrapper = shallow(
			<StyletronProvider value={engine}>
				<Tag variant="light" onClick={handleSelected} onActionClick={handleSelected2}>
					neutral
				</Tag>
				<Tag variant="solid" onClick={handleSelected} onActionClick={handleSelected2}>
					neutral
				</Tag>
				<Tag variant="outlined" onClick={handleSelected} onActionClick={handleSelected2}>
					neutral
				</Tag>
				<Tag variant="light">neutral</Tag>
				<Tag variant="solid">neutral</Tag>
				<Tag variant="outlined">neutral</Tag>
			</StyletronProvider>,
		);
		expect(wrapper).toMatchSnapshot();
	});
});

describe('renders the Tag', () => {
	const handleSelected = jest.fn();
	const handleSelected2 = jest.fn();
	const wrapper = shallow(
		<StyletronProvider value={engine}>
			<Tag closeable={true} variant="light">
				neutral
			</Tag>
			<Tag variant="solid">neutral</Tag>
			<Tag variant="outlined">neutral</Tag>
			<Tag variant="light" onClick={handleSelected} onActionClick={handleSelected2}>
				neutral
			</Tag>
		</StyletronProvider>,
	);
	const wrapperTag = () => wrapper.find(Tag);

	it('should renders expected number of Tag', () => {
		expect(wrapperTag()).toHaveLength(3);
	});

	it('should set expected props on first Tag', () => {
		const firstChild = wrapperTag().first();
		expect(firstChild.props().variant).toEqual('light');
	});

	it('should set expected props on second Tag', () => {
		const secondChild = wrapperTag().at(1);
		expect(secondChild.props().variant).toEqual('solid');
	});

	it('should set expected props on fifth Tag', () => {
		const fifthChild = wrapperTag().last();
		expect(fifthChild.props().variant).toEqual('solid');
	});

	it('should trigger onClick event', () => {
		wrapper.invoke('onClick')();
		expect(handleSelected).toHaveBeenCalled();
	});

	it('should trigger onActionClick event', () => {
		wrapper.invoke('onActionClick')();
		expect(handleSelected2).toHaveBeenCalled();
	});
});
