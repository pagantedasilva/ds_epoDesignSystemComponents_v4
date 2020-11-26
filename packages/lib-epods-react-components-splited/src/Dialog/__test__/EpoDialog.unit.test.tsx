// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Dialog as EpoDialog } from '../index';

// const engine = new Styletron();

// describe('EpoDialog', () => {
// 	it('should render a EpoDialog and take a snapshot', () => {
// 		const handleSelected = jest.fn();
// 		const handleSelected2 = jest.fn();
// 		const handleSelected3 = jest.fn();
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoDialog
// 					onClose={handleSelected}
// 					isOpen={true}
// 					header="Hello all!"
// 					onCancelButton={handleSelected2}
// 					onPrimaryButton={handleSelected3}
// 				>
// 					<p>
// 						In the above code sample, clicking the button invokes a handler function that is passed into the
// 						child Color Form component via props from the parent Color component. This function then
// 						triggers the parent component to add the new color to the state, and triggers a re-render via
// 						the setState function.
// 					</p>
// 				</EpoDialog>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});
// });

// describe('renders the EpoDialog', () => {
// 	const handleSelected = jest.fn();
// 	const handleSelected2 = jest.fn();
// 	const handleSelected3 = jest.fn();
// 	const wrapper = shallow(
// 		<StyletronProvider value={engine}>
// 			<EpoDialog
// 				onClose={handleSelected}
// 				isOpen={true}
// 				header="Hello all!"
// 				onCancelButton={handleSelected2}
// 				onPrimaryButton={handleSelected3}
// 			>
// 				<p>
// 					In the above code sample, clicking the button invokes a handler function that is passed into the
// 					child Color Form component via props from the parent Color component. This function then triggers
// 					the parent component to add the new color to the state, and triggers a re-render via the setState
// 					function.
// 				</p>
// 			</EpoDialog>
// 		</StyletronProvider>,
// 	);

// 	it('should trigger onClose event', () => {
// 		wrapper.invoke('onClose')();
// 		expect(handleSelected).toBeCalled();
// 	});

// 	it('should trigger cancelButton event', () => {
// 		wrapper.invoke('cancelButton')();
// 		expect(handleSelected2).toBeCalled();
// 	});

// 	it('should trigger primaryButton event', () => {
// 		wrapper.invoke('primaryButton')();
// 		expect(handleSelected3).toBeCalled();
// 	});

// 	it('should set expected props on EpoDialog', () => {
// 		const wrapperEpoDialog = () => wrapper.find(EpoDialog);
// 		const firstChild = wrapperEpoDialog().first();
// 		expect(firstChild.props().isOpen).toBeTruthy;
// 		expect(firstChild.props().header).toEqual('Hello all!');
// 	});
// });
