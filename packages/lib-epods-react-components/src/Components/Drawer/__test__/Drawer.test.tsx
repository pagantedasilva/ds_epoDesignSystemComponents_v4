import React from 'react';
import { render, fireEvent, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Drawer, DrawerSubtitle, DrawerTitle, TestDrawer } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';

describe('Drawer component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TestDrawer />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const DrawerWithTheme = wrappedWithTheme(
			<Drawer showBackdrop={false} anchor="top" isOpen data-testid="epo-drawer">
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>,
		);

		render(<DrawerWithTheme />);

		expect(screen.getByText('Title')).toBeInTheDocument();
		expect(screen.getByText('Subtitle')).toBeInTheDocument();
		expect(
			screen.getByText('Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet'),
		).toBeInTheDocument();
		expect(screen.getByText('Got it')).toBeInTheDocument();
	});

	xtest('is closed when user clicks on close button ', async () => {
		const onClose = jest.fn();

		const DrawerWithTheme = wrappedWithTheme(
			<Drawer showBackdrop={false} anchor="top" isOpen onClose={onClose} data-testid="epo-drawer">
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>,
		);

		render(<DrawerWithTheme />);

		await fireEvent.click(screen.getByText('clear'));
		expect(onClose).toBeCalled();
	});

		/* render(<DrawerWithTheme />);  // TODO: review v3.0

		fireEvent.click(screen.getByText('Got it'));
		fireEvent.click(screen.getByRole('none'));
		expect(onClose).toBeCalled(); 
	});*/


	xtest('is rendered with clear base icons', () => {
		const DrawerWithTheme = wrappedWithTheme(
			<Drawer showBackdrop={false} anchor="top" isOpen data-testid="epo-drawer">
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>,
		);

		render(<DrawerWithTheme />);

		//TODO: review v3.0 :: the icons now are different: look for tag with class "icon-close"
		expect(screen.getByText('clear')).toBeInTheDocument();
	});

});
