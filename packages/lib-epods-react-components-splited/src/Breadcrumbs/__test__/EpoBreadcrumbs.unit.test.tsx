import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Breadcrumbs as EpoBreadcrumbs } from '../index';
// import { Link as EpoLink } from '../../link';

// const engine = new Styletron();

// describe('EpoBreadcrumbs', () => {
// 	it('should render a EpoBreadcrumbs with a home icon and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoBreadcrumbs>
// 					<EpoLink url="#parent" iconBefore="home"></EpoLink>
// 					<EpoLink url="#parent">Link 002</EpoLink>
// 					<EpoLink url="#parent">Link 003</EpoLink>
// 					<EpoLink url="#parent">Link 004</EpoLink>
// 					<EpoLink url="#parent">Link 005</EpoLink>
// 					<span>Current</span>
// 				</EpoBreadcrumbs>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	it('should render a EpoBreadcrumbs without a home icon and take a snapshot', () => {
// 		const wrapper2 = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoBreadcrumbs>
// 					<EpoLink url="#parent">Link 001</EpoLink>
// 					<EpoLink url="#parent">Link 002</EpoLink>
// 					<EpoLink url="#parent">Link 003</EpoLink>
// 					<EpoLink url="#parent">Link 004</EpoLink>
// 					<EpoLink url="#parent">Link 005</EpoLink>
// 					<span>Current</span>
// 				</EpoBreadcrumbs>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper2).toMatchSnapshot();
// 	});
// });

// describe('renders the child EpoLink', () => {
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoBreadcrumbs>
// 				<EpoLink url="#parent" iconBefore="home"></EpoLink>
// 				<EpoLink url="#parent">Link 002</EpoLink>
// 				<EpoLink url="#parent">Link 003</EpoLink>
// 				<EpoLink url="#parent">Link 004</EpoLink>
// 				<EpoLink url="#parent">Link 005</EpoLink>
// 				<span>Current</span>
// 			</EpoBreadcrumbs>
// 		</StyletronProvider>,
// 	);
// 	const wrapperEpoLink = () => wrapper.find(EpoLink);

// 	it('renders expected number of EpoLink children', () => {
// 		expect(wrapperEpoLink()).toHaveLength(5);
// 	});

// 	it('should set expected props on first children', () => {
// 		const firstChild = wrapperEpoLink().first();
// 		expect(firstChild.props().url).toEqual('#parent');
// 		expect(firstChild.props().iconBefore).toEqual('home');
// 	});
// });
