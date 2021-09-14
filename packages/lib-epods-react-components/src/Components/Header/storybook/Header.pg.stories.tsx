//import { DocHeader as Header } from './HeaderDoc';
import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Header, HeaderProps } from '../';
import { Drawer } from '../../Drawer';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { ButtonGroup } from '../../Button-group';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';
import { Link } from '../../Link';
import { Avatar } from '../../Avatar';

export default {
	title: 'Drupal/Navigation/Header',
	component: Header,
	argTypes: {
		logo: { table: { category: 'Layout' } },
		appName: { table: { category: 'Layout' } },
		globalMenu: { table: { category: 'Layout' }, control: { type: 'boolean' } },
		onClickGlobalMenu: { table: { disable: true } },
		leftSide: { table: { disable: true } },
		rightSide: { table: { disable: true } },
		zIndex: { table: { disable: true } },
		backgroundColor: { table: { category: 'Layout' }, control: { type: 'color' } },

		/* children: { table: { disable: true } },
		id: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } }, */
	},
	parameters: {
		docs: {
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

export const PlaygroundLite = ({
	logo = 'data:image/png;base64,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',
	appName = 'This is a title',
	globalMenu = true,
	backgroundColor = 'var(--epods--color-white)',
	...args
}: HeaderProps): JSX.Element => {
	const [displaySidebar, setDisplaySidebar] = React.useState(false);

	return (
		<div
			className="p-0 overflow-hidden border"
			style={{ height: '30rem', marginTop: '-10px', marginRight: '-10px', marginLeft: '-10px' }}
		>
			<Header
				logo={logo}
				appName={appName}
				globalMenu={globalMenu}
				onClickGlobalMenu={() => {
					setDisplaySidebar(true);
				}}
				leftSide={
					<>
						<div className="d-flex ml-xl">
							<Link href={'#'} iconBefore="home" className="mr-l text-nowrap">
								Go to Home
							</Link>
							<Link href={'#'} iconBefore="account_balance" className="mr-l text-nowrap">
								Go to Orders
							</Link>
						</div>
						<ButtonGroup theme="toggle" className="ml-auto mr-m">
							<Button iconBefore="mode_edit"></Button>
							<Button iconBefore="chat"></Button>
						</ButtonGroup>
					</>
				}
				rightSide={
					<div className="d-flex align-items-center h-100">
						<Input
							placeholder="Placeholder"
							aria-label="Real label"
							iconBefore="search"
							className=" mr-m"
						/>
						<Button
							theme="toggle-phantom"
							iconBefore="mode_edit"
							className="h-100 px-l border-0 rounded-0"
						/>
						<Avatar name="Manuel Calvo" className="mr-s" />
					</div>
				}
				backgroundColor={backgroundColor}
			/>
			<Drawer
				isOpen={displaySidebar}
				maintitle="Global menu"
				anchor="left"
				onClose={() => {
					setDisplaySidebar(false);
				}}
			/>
		</div>
	);
};
