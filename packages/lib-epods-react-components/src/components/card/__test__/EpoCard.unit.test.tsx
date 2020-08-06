// import * as React from 'react';
// import { shallow } from 'enzyme';

// import { Provider as StyletronProvider } from 'styletron-react';
// import { Client as Styletron } from 'styletron-engine-atomic';

// import { Card as EpoCard } from '../index';
// import { Button as EpoButton } from '../../button';

// const engine = new Styletron();

// const bodyText =
// 	'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis venenatis neque ac turpis interdum, at dignissim erat consequat. Suspendisse nec eros vestibulum, hendrerit orci dapibus, lacinia turpis. Fusce finibus orci et sollicitudin mattis.';
// const comp1 = [
// 	{ type: 'tag', closeable: false, value: '5', numberGreen: true },
// 	{ type: 'tag', closeable: false, value: '20', numberRed: true },
// ];
// const comp2 = [
// 	{
// 		type: 'button',
// 		size: 'action',
// 		value: 'Click Here !!!',
// 		theme: 'compact primary',
// 	},
// ];

// describe('EpoToggle', () => {
// 	it('should render a EpoCard and take a snapshot', () => {
// 		const wrapper = shallow(
// 			<StyletronProvider value={engine}>
// 				<EpoCard>
// 					Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl.
// 				</EpoCard>
// 			</StyletronProvider>,
// 		);
// 		expect(wrapper).toMatchSnapshot();
// 	});

// 	// it('should render a EpoCard and take a snapshot', () => {
// 	//     const wrapper2 = shallow(
// 	//         <StyletronProvider value={engine}>
// 	//             <EpoCard
// 	//                 headerImage={
// 	//                 "https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg"
// 	//                 }
// 	//             >
// 	//                 <EpoBodyCard>
// 	//                 <h3>Components</h3>
// 	//                 </EpoBodyCard>
// 	//                 <EpoBodyCard>{bodyText}</EpoBodyCard>
// 	//                 <EpoBodyCard></EpoBodyCard>
// 	//                 <EpoActionCard>
// 	//                 <EpoButton size="action" shape="square">
// 	//                     Action
// 	//                 </EpoButton>
// 	//                 </EpoActionCard>
// 	//                 <EpoActionCard components={comp1} />
// 	//                 <EpoActionCard components={comp2} />
// 	//             </EpoCard>
// 	//         </StyletronProvider>
// 	//     );
// 	//     expect(wrapper2).toMatchSnapshot();
// 	// });
// });

// // describe('renders the EpoCard', () => {
// //     const wrapper = shallow(
// //         <StyletronProvider value={engine}>
// //             <EpoCard
// //                 headerImage={
// //                 "https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg"
// //                 }
// //             >
// //                 <EpoBodyCard>
// //                     <h3>Components</h3>
// //                 </EpoBodyCard>
// //                 <EpoBodyCard>{bodyText}</EpoBodyCard>
// //                 <EpoBodyCard></EpoBodyCard>
// //                 <EpoActionCard>
// //                     <EpoButton size="action" shape="square">
// //                         Action
// //                     </EpoButton>
// //                 </EpoActionCard>
// //                 <EpoActionCard components={comp1} />
// //                 <EpoActionCard components={comp2} />
// //             </EpoCard>
// //         </StyletronProvider>
// //     );
// //     const wrapperEpoCard = () => wrapper.find(EpoCard);
// //     const wrapperEpoBodyCard = () => wrapper.find(EpoBodyCard);
// //     const wrapperEpoActionCard = () => wrapper.find(EpoActionCard);

// //     it('renders expected number of EpoBodyCard and EpoActionCard', () => {
// //         expect(wrapperEpoBodyCard().length).toEqual(3);
// //         expect(wrapperEpoActionCard().length).toEqual(3);
// //     });

// //     it('should set expected props on EpoCard', () => {
// //         const firstChild = wrapperEpoCard().first();
// //         expect(firstChild.props().headerImage).toEqual('https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg');
// //     });
// // });
