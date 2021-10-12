import React from 'react';

import { Header } from '../index';
import '@epo/css-framework/lib/index.min.css';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
import { DocLink as Link } from '../../Link/storybook/LinkDoc';
import { UtilityComponent } from './Header.stories';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import epoLogo from './EPO-logo.gif';

export default {
	title: 'Drupal/Navigation/Header',
	component: Header,
	argTypes: {
		logo: { table: { category: 'Layout' } },
		appName: { table: { category: 'Layout' } },
		headerActions: { table: { category: 'Layout' } },
		hasDrawerMenu: { table: { category: 'Layout' } },
		onClickDrawerMenu: { table: { category: 'Layout' } },
		leftSide: { table: { category: 'Layout' } },
		rightSide: { table: { category: 'Layout' } },
		zIndex: { table: { category: 'Layout' } },
		backgroundColor: { table: { category: 'Layout' } },
		className: { table: { category: 'Layout' } },
	},
	parameters: {
		docs: {
			source: {
				type: 'dynamic',
			},
			page: () => (
				<div className="docstable">
					<style>
						{playgroundStyles}
					</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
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

export const PlaygroundLite = ({ ...args }: IDummyProps) => (
	<div className="p-m">
		<Header
			{...args}
			logo={epoLogo}
			appName="This is a title"
			leftSide={MenuSection}
			hasDrawerMenu
			rightSide={<UtilityComponent />}
			backgroundColor="white"
		/>
	</div>
);
