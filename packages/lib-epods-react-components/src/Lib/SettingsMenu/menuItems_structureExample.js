// example structure - not used at the moment

import React, { useMemo } from 'react';

const menuItems = ({ setMenuState }) => {
    
	const menuSettings =  [
			{
				title: 'Styling',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Style />,
				panel: <h1>Styling</h1>,
				handler: () => setMenuState('Styling'),
			},
			{
				title: 'Keyboard shortcuts',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Keyboard />,
				panel: <ShortcutsPanel />,
				handler: () => setMenuState('Keyboard shortcuts'),
			},
			{
				title: 'Localisation and language',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Language />,
				panel: <h1>Localisation</h1>,
				handler: () => setMenuState('Localisation and language'),
			},
			{
				title: 'Customisation',
				description: 'Lorem ipsum dolor sit elit',
				icon: null,
				panel: <h1>Customisation</h1>,
				handler: () => setMenuState('Customisation'),
			},
			{
				title: 'Search',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Search />,
				panel: <h1>Search</h1>,
				handler: () => setMenuState('Search'),
			},
			{
				title: 'Accessibility',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Accessibility />,
				panel: <h1>Accessibility</h1>,
				handler: () => setMenuState('Accessibility'),
			},
			{
				title: 'Navigation',
				description: 'Lorem ipsum dolor sit elit',
				icon: <Navigation />,
				panel: <h1>Navigation</h1>,
				handler: () => setMenuState('Navigation'),
			},
			{
				title: 'Product specific',
				description: 'Lorem ipsum dolor sit elit',
				icon: <DevicesOther />,
				panel: <h1>Product</h1>,
				handler: () => setMenuState('Product specific'),
			},
			{
				title: 'Privacy and safety',
				description: 'Lorem ipsum dolor sit elit',
				icon: <VerifiedUser />,
				panel: <h1>Privacy</h1>,
				handler: () => setMenuState('Privacy and safety'),
			},
			{
				title: 'New Item',
				description: 'Lorem ipsum dolor sit elit',
				icon: <span>icon</span>,
				panel: <VerifiedUser />,
				handler: () => setMenuState('New Item'),
			},
		],
		
	
	return {
		menuSettings,
	};
};

export default menuItems;
