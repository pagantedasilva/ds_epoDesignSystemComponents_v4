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
				type: 'dynamic',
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
