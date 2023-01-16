import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Aside, AsideProps } from '..';
import { Button } from '../../Button';

describe('Aside component', () => {
	const setIsOpen = jest.fn();
    const closeAside = jest.fn();
    const changeSize = jest.fn();
    const pinMode = jest.fn();
    const AsideWithThemeDefault = wrappedWithTheme(() => {
		//const [css] = useStyletron(); 
		return (<>
			<Button theme={"toggle"} onClick={() => { setIsOpen() }}>Show TOC</Button>
			<div className={"d-flex bg-canvas overflow-hidden"} style={{height: '600px'}}>
				<div>
					<Aside
						data-testId='aside-test'
						defaultIsOpen={false}
						onClose={() => closeAside()}
						pinMode={{default: false}}
						containerSizes={['500px', '800px', '1200px']}
						closeable
						onSizeChanged={() => changeSize()}
						onPinModeChanged={() => pinMode()}
						defaultSizeIndex={-1}
					>
						<p>This is a test! On this section there can be a variety of content, such as text, tables, images, videos, or what ever you can think and dream of.</p>
					</Aside>
				</div>
				<div>
					<div className={`p-m m-m bg border border-light rounded`}>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore
							et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
							aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse
							cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
							culpa qui officia deserunt mollit anim id est laborum.
						</p>
					</div>
				</div>
			</div>
		</>)
	}
        
    );

    afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<AsideWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('should change size when size button is clicked', async () => { 
		const { container } = render(<AsideWithThemeDefault />);
		const asideComponent = container.querySelector("div[data-epo='epo-aside']");
		expect(asideComponent).toHaveStyle('width: 500px');
		await fireEvent.click(screen.getByText('M'));
		expect(changeSize).toHaveBeenCalled();
		// function to have been called
		// to have atribute width 800px
		// to have atribute width 1200px
	 });

});