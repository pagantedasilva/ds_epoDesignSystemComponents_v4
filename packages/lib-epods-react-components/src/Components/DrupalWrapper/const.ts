import { SideNavItem } from './types';
import { StyleObject } from 'styletron-react';

export const ANALYTICS_SIDE_NAV: SideNavItem[] = [
	{
		id: '1_ADOPTION_LEVEL',
		label: 'Adoption level',
		onClick: () => (location.href = 'https://google.com'),
		items: [{ id: '1.1_TEST', label: 'This is a test', onClick: () => (location.href = 'https://google.com') }],
	},
	{
		id: '2_LIBRARY_IN_APPS',
		label: 'Library in Apps',
		onClick: () => (location.href = 'https://google.com'),
	},
	{
		id: '3_UI_KIT',
		label: 'UI kit',
		onClick: () => (location.href = 'https://google.com'),
		items: [
			{ id: '2.1_TEST', label: 'This is a test', onClick: () => (location.href = 'https://google.com') },
			{ id: '2.2_TEST', label: 'This is a test', onClick: () => (location.href = 'https://google.com') },
		],
	},
	{
		id: '4_WEBSITE',
		label: 'Webiste',
		onClick: () => (location.href = 'https://google.com'),
	},
];

export const SIDEBAR_BASE_STYLES: StyleObject = {
	height: '48px',
	paddingRight: '16px',
	paddingLeft: '16px',
	fontSize: '14px',
	cursor: 'pointer',
	borderBottom: '1px solid rgba(0,0,0,0.1)',
	':hover': {
		background: 'linear-gradient(0deg,#E3F2FD,#E3F2FD),linear-gradient(0deg,#CFD8DC,#CFD8DC)',
	},
	display: 'flex',
	alignItems: 'center',
};

export const NO_BORDER: StyleObject = {
	borderTopWidth: '0',
	borderBottomWidth: '0',
	borderRightWidth: '0',
	borderLeftWidth: '0',
};

export const BORDER_RADIUS_0 = {
	borderTopRightRadius: '0',
	borderTopLeftRadius: '0',
	borderBottomRightRadius: '0',
	borderBottomLeftRadius: '0',
};
