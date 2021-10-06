import React from 'react';

import { Header } from '../index';
import '@epo/css-framework/lib/index.min.css';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
import { DocLink as Link } from '../../Link/storybook/LinkDoc';
import { UtilityComponent } from './Header.stories';

import epoLogo from './EPO-logo.gif';

export default {
	title: 'Drupal/Navigation/Header',
	component: Header,
	argTypes: {
		logo: { table: { category: 'Layout' } },
		appName: { table: { category: 'Layout' } },
		// headerActions: { table: { category: 'Layout' } },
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
				type: 'dynamic', // It shows all code of story not only the button definition
			},
			page: () => (
				<div className="docstable">
					<style>
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
    border-radius: 0.4rem;
    height: 3rem;
    margin-top: -0.6rem;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333 !important;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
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
			logo={epoLogo}
			appName="This is a title"
			leftSide={MenuSection}
			hasDrawerMenu
			rightSide={<UtilityComponent />}
			backgroundColor="white"
			{...args}
		/>
	</div>
);
