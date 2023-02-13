import { cleanup, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { RoleIndicator } from '..';
import { Button } from '../../Button';
import { Container } from '../../../Lib/Container';
import { useStyletron } from '../../../Themes';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

// FIXME: Review this test
describe('Role-indicator component', () => {
	// const [signal, setSignal] = React.useState(false);
	const name = 'Test User';
	// const [onlyAvatar, setonlyAvatar] = React.useState(false);
	// const [css] = useStyletron()
	const refreshInterval = {
		table: { category: 'Content' },
		control: { type: 'number' },
		defaultValue: 2000,
	};

	const RoleIndicatorDefault = wrappedWithTheme(
		<>
			{/* <Container
				skipOnMount={true}
				refreshRate={refreshInterval}
				onChange={(data: any, width: any) => {
					if (width < 160) {
						//setonlyAvatar(undefined)
						setonlyAvatar(true)
					} else if (width < 500) {
						setonlyAvatar(false)
						setSignal(width)
					} else {
						setonlyAvatar(false)
					}
					//setResizeSignal(data)
				}}
				className="m-s mb-l p-m d-flex align-items-center resizable-x border border-info border-dashed rounded overflow-hidden">
				<RoleIndicator
                    name={name}
                    onlyAvatar={onlyAvatar}
                    truncateOnSignal={signal}
                    className={
                        css({
                            minWidth: onlyAvatar ? '38px' : '60px',
                            maxWidth: '180px',
                            height: '30px' })
                        + " pr-s2 "} >
                </RoleIndicator>
				<RoleIndicator name={name} onlyAvatar={onlyAvatar} truncateOnSignal={signal} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator>
				<RoleIndicator name={name} onlyAvatar={onlyAvatar} truncateOnSignal={signal} className={css({ minWidth: onlyAvatar ? '38px' : '60px', maxWidth: '180px', height: '30px' }) + " pr-s2 "} ></RoleIndicator >
			</Container> */}
			<Button
				className="ml-s"
				theme="secondary"
				onClick={(e: any) => {
					// setSignal(e);
				}}
			>
				Send signal
			</Button>
		</>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<RoleIndicatorDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	xtest('is rendered', () => {});
});
