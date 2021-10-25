import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';

import { Drawer, DrawerSubtitle, DrawerTitle } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';

describe('Drawer component', () => {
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

	test('is closed when user clicks on close button ', async () => {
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

	test('is rendered with clear base icons', () => {
		const DrawerWithTheme = wrappedWithTheme(
			<Drawer showBackdrop={false} anchor="top" isOpen data-testid="epo-drawer">
				<DrawerTitle>Title</DrawerTitle>
				<DrawerSubtitle>Subtitle</DrawerSubtitle>
				<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem ipsum dolor sit amet</p>
				<Button>Got it</Button>
			</Drawer>,
		);

		render(<DrawerWithTheme />);

		expect(screen.getByText('clear')).toBeInTheDocument();
	});
});
