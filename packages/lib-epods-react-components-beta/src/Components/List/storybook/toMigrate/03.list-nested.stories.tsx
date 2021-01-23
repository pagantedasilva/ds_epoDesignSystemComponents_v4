import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { List as EpoList } from '../../';
import { NestedMenus } from 'baseui/menu';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'List',
};

const SSR = 'Rendered ->';
const SERVER = 'Server ->';
const FILE = [{ label: SERVER }, { label: 'Side' }, { label: 'Up' }, { label: SSR }];
const SERVER_SUB_MENU = [
	{ label: 'DKR130' },
	{ label: 'GKE135' },
	{ label: 'FPF009' },
	{ label: 'GKP399' },
	{ label: 'GPO123' },
	{ label: 'KKC453' },
	{ label: 'ZPS118' },
];
const SSR_SUB_MENU = [
	{ label: 'Rendered' },
	{ label: 'SSR' },
	{ label: '(check source!)' },
	{ label: 'And' },
	{ label: 'When' },
	{ label: 'Closed' },
];

storiesOf('Experimental/List', module).add('List nested', () => (
	<StyletronProvider value={engine}>
		<h3>(Work in progress)</h3>
		<NestedMenus>
			<EpoList
				items={FILE}
				renderAll
				overrides={{
					List: { style: { width: '350px', overflow: 'auto' } },
					Option: {
						props: {
							getChildMenu: (item: { label: string }) => {
								if (item.label === SSR) {
									return (
										<EpoList
											items={SSR_SUB_MENU}
											overrides={{
												List: { style: { width: '200px' } },
												//Option: { props: { size: 'compact' } },
											}}
										/>
									);
								}
								if (item.label === SERVER) {
									return (
										<EpoList
											items={SERVER_SUB_MENU}
											overrides={{
												List: { style: { width: '200px' } },
												//Option: { props: { size: 'compact' } },
											}}
										/>
									);
								}
								return undefined;
							},
						},
					},
				}}
			/>
		</NestedMenus>
	</StyletronProvider>
));
