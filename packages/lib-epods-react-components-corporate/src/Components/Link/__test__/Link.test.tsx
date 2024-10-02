// import React from 'react';
// import { render, cleanup } from '@testing-library/react';
// import '@testing-library/jest-dom/extend-expect';
// import { axe, toHaveNoViolations } from 'jest-axe';
// import { PlaygroundLite } from './_Playground.docs.stories';
// import { LabelProps } from '..';

// expect.extend(toHaveNoViolations);

// describe('PlaygroundLite Component', () => {
//     const defaultProps: LabelProps = {
//         variant: 'regular',
//         labelText: 'Test Label',
//         mediaIcon: '',
//         position: 'left',
//     };

//     afterEach(cleanup);

//     it('renders the label text', () => {
//         const { container } = render(<PlaygroundLite {...defaultProps} />);
//         expect(container).toMatchSnapshot();
//     });

//     it('renders the media icon if variant is social-media and mediaIcon is provided', () => {
//         const props: LabelProps = {
//             ...defaultProps,
//             variant: 'social-media',
//             mediaIcon: 'Icon',
//         };
//         const { container } = render(<PlaygroundLite {...props} />);
//         expect(container).toMatchSnapshot();
//     });

//     it('renders the label text if variant is not social-media', () => {
//         const props: LabelProps = {
//             ...defaultProps,
//             variant: 'regular',
//             mediaIcon: 'Icon',
//         };
//         const { container } = render(<PlaygroundLite {...props} />);
//         expect(container).toMatchSnapshot();
//     });

//     it('has no a11y violations', async () => {
//         const { container } = render(<PlaygroundLite {...defaultProps} />);
//         const results = await axe(container);
//         expect(results).toHaveNoViolations();
//     });
// });