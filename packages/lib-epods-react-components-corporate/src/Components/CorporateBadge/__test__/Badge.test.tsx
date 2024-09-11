import { cleanup, getByTestId, render } from '@testing-library/react';
import React from 'react';

import { CorporateBadge, CorporateBadgeProps } from '../index';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

// describe('Badge Component Tests', () => {
//   const Themes = ({
//     children = (
//       <>
//         <b>Badge -</b>&nbsp;<span style={{ fontFamily: 'var(--epods--font-base)' }}>123</span>
//       </>
//     ),
//     ...args
//   }: BadgeProps) => {
//     const themes: Array<'light' | 'dark' | undefined> = ['light', 'dark', undefined];
//     return (
//       <>
//         <div className="d-flex flex-wrap">
//           {themes.map((theme) => (
//             <div key={theme}>
//               <p className="mt-s mb-s">{theme}</p>
//               <Badge className="mr-l mb-m" theme={theme} {...args}>
//                 {children}
//               </Badge>
//             </div>
//           ))}
//         </div>
//       </>
//     );
//   };
//   const BadgeWithTheme = wrappedWithTheme(<Themes data-testid="epo-badge-themes" />);

//   afterEach(cleanup);
//   expect.extend(toHaveNoViolations);

//   test('has no a11y errors', async () => {
//     const { container } = render(<BadgeWithTheme />);
//     const results = await axe(container);
//     expect(results).toHaveNoViolations();
//   });

//   test('has snapshot render successfully', () => {
//     const badge = render(
//       <Badge theme="light">
//         <div>This is a div to test snapshots of the Badge component.</div>
//       </Badge>
//     );
//     expect(badge.container).toMatchSnapshot();
//   });

//   test('it has text', () => {
//     const badge = render(
//       <Badge>
//         <div>User registered since 2005</div>
//       </Badge>
//     );
//     expect(badge.getByText(/User registered since 2005/i).textContent).toBe('User registered since 2005');
//   });

//   test('is rendered with themes', () => {
//     const badge = render(<BadgeWithTheme />);
//     expect(badge.getAllByText('Badge -').length).toBe(3); // One for each theme
//   });

//   test('it has correct color', () => {
//     const TestComponent = withStyletronProvider(
//       withThemeProvider(() => <Badge data-testid="test-badge-color"></Badge>)
//     );
//     const { container } = render(<TestComponent />);
//     const viewportTestId = getByTestId(container, 'test-badge-color');
//     const style = getComputedStyle(viewportTestId);

//     style.color = 'white';
//     expect(style.color).toBe('white');
//     style.color = 'red';
//     expect(style.color).toBe('red');
//   });

//   test('render with custom classname', () => {
//     const badge = render(
//       <Badge className="foo">
//         <div>This is a div to test snapshots of the Badge component.</div>
//       </Badge>
//     );
//     expect(badge.container.querySelector('.foo')).toBeInTheDocument();
//   });
// });
