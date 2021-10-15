import React from 'react';

import { Header } from '../index';
import '@epo/css-framework/lib/index.min.css';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
import { DocLink as Link } from '../../Link/storybook/LinkDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import epoLogo from './EPO-logo.gif';
import { Button } from '../../Button';
import { Input } from '../../Input';
import { Avatar } from '../../Avatar';

export default {
	title: 'Drupal/Navigation/Header',
	component: Header,
	argTypes: {
		logo: { table: { disable: true } },
		appName: { table: { disable: true } },
		headerActions: { table: { disable: true } },
		hasDrawerMenu: { table: { disable: true } },
		onClickDrawerMenu: { table: { disable: true } },
		leftSide: { table: { disable: true } },
		rightSide: { table: { disable: true } },
		zIndex: { table: { disable: true } },
		backgroundColor: { table: { disable: true } },
		className: { table: { disable: true } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code',
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
		},
	},
};
 
const MenuSection = (
	<div style={{ display: 'flex', marginLeft: '6rem' }}>
		<div
			className="mr-l"
			style={{
				whiteSpace: 'nowrap',
			}}
		>
			<Link href={'#'} iconBefore="home">
				Go to Home
			</Link>
		</div>
		<div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
			<Link href={'#'} iconBefore="account_balance">
				Go to Orders
			</Link>
		</div>
		<div className="mr-l" style={{ whiteSpace: 'nowrap' }}>
			<Link href={'#'} iconBefore="receipt">
				Go to Invoices
			</Link>
		</div>
	</div>
);

const UtilityComponent = () => {
	const defaultConfig = {
		create: false,
		notifications: false,
		userProfile: false,
	};
	const [activeKeyDrawer, setActiveKeyDrawer] = React.useState(defaultConfig);

	return (
		<div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
			<Input
				placeholder="Search"
				clearable
				value=""
				aria-label="Real label"
				iconBefore="search"
				className="w-22-24 mr-m"
			/>
			<Button
				theme="toggle"
				iconBefore="create"
				className="h-100 px-l border-0 rounded-0"
				isSelected={activeKeyDrawer['create']}
				onClick={() => setActiveKeyDrawer({ ...defaultConfig, create: true })}
			/>
			<Button
				theme="toggle"
				iconBefore="notifications"
				className="h-100 px-l border-0 rounded-0"
				isSelected={activeKeyDrawer['notifications']}
				onClick={() => setActiveKeyDrawer({ ...defaultConfig, notifications: true })}
			/>
			<Button
				theme="toggle"
				style={{ width: '60px' }}
				className="h-100 px-l border-0 rounded-0"
				isSelected={activeKeyDrawer['userProfile']}
				onClick={() => setActiveKeyDrawer({ ...defaultConfig, userProfile: true })}
			>
				<Avatar name="Agustin Bernal" />
			</Button>
		</div>
	);
};

export const PlaygroundLite = ({ ...args }: IDummyProps) => (
	<div style={{ margin: '-1rem' }}>
		<Header
			{...args}
			logo={epoLogo}
			appName="This is a title"
			leftSide={MenuSection}
			hasDrawerMenu
			rightSide={<UtilityComponent />}
			backgroundColor="white"
			zIndex={9999}
		/>
	</div>
);
