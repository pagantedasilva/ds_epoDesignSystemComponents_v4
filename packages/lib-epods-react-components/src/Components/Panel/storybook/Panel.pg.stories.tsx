import React, { useState } from 'react';
import { PanelFooter, Panel, PanelProps, StatefulPanel } from '..';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';

export default {
	title: 'Drupal/Information/Panel',
	component: StatefulPanel,
	argTypes: {
		title: {
			table: {
				category: 'Content'
			},
			defaultValue: 'Panel header '
		},
		headerEllipsis: {
			table: {
				category: 'Content',
				disable: false
			},
			type: 'boolean',
			defaultValue: false,
		},
		hideSeparator: {
			table: {
				category: 'Content',
				disable: false
			},
			type: 'boolean',
			defaultValue: false,
		},
		hideBorder: {
			table: {
				category: 'Content',
				disable: false
			},
			type: 'boolean',
			defaultValue: false,
		},
		hideBorderTop: {
			table: {
				category: 'Content',
				disable: false
			},
			type: 'boolean',
			defaultValue: false,
		},
		hideBorderBottom: {
			table: {
				category: 'Content',
				disable: false
			},
			type: 'boolean',
			defaultValue: false,
		},
		hideShadow: {
			table: {
				category: 'Content',
				disable: false
			},
			type: 'boolean',
			defaultValue: false,
		},
		hideVerticalSpacing: {
			table: {
				category: 'Content',
				disable: false
			},
			type: 'boolean',
			defaultValue: false,
		},
		rounded: {
			description: 'Defines the variant of the component',
			defaultValue: 'rounded',
			name: <>
				<h5 className="m-0 mb-xs">rounded</h5>
				<div>
					<span className="table-tag tag-danger">v2.0</span>
					<span className="table-tag tag-success">v3.0</span>
				</div>
			</>,
			table: {
				category: 'Theme',
				disable: false,
				type: {
					summary: "String",
					//detail: 'something really really long',
				},
				defaultValue: {
					summary: 'rounded',
					//detail: 'Something'
				}
			},
			type: {
				required: false,
			},
			control: {
				type: 'select',
				options: [
					'rounded',
					'rounded-sm',
					'rounded-lg',
					'rounded-0',
					'rounded-last',
					'rounded-sm-last',
					'rounded-lg-last',
					'rounded-first',
					'rounded-sm-first',
					'rounded-lg-first'
				]
			}
		},
		theme: {
			description: 'Defines the variant of the component',
			defaultValue: 'default',
			name: <>
				<h5 className="m-0 mb-xs">theme</h5>
				<div>
					<span className="table-tag tag-danger">v2.0</span>
					<span className="table-tag tag-success">v3.0</span>
				</div>
			</>,
			table: {
				category: 'Theme',
				disable: false,
				type: {
					summary: "String",
					//detail: 'something really really long',
				},
				defaultValue: {
					summary: 'default',
					//detail: 'Something'
				}
			},
			type: {
				required: false,
			},
			control: {
				type: 'select',
				options: ['default', 'neutral', 'positive', 'negative', 'info', 'warning', 'phantom']
			}
		},
		size: {
			description: 'Defines the size of the component',
			defaultValue: 'default',
			name: <>
				<h5 className="m-0 mb-xs">size</h5>
				<div>
					<span className="table-tag tag-danger">v2.0</span>
					<span className="table-tag tag-success">v3.0</span>
				</div>
			</>,
			table: {
				category: 'Theme',
				disable: false,
				type: {
					summary: "String",
					//detail: 'something really really long',
				},
				defaultValue: {
					summary: 'default',
					//detail: 'Something'
				}
			},
			type: {
				required: false,
			},
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default', 'large']
			}
		},
		headerBackground: {
			description: 'Defines the variant of the component',
			defaultValue: 'transparent',
			name: <>
				<h5 className="m-0 mb-xs">headerBackground</h5>
				<div>
					<span className="table-tag tag-danger">v2.0</span>
					<span className="table-tag tag-success">v3.0</span>
				</div>
			</>,
			table: {
				category: 'Theme',
				disable: false,
				type: {
					summary: "String",
					//detail: 'something really really long',
				},
				defaultValue: {
					summary: 'transparent',
					//detail: 'Something'
				}
			},
			type: {
				required: false,
			},
			control: {
				type: 'text',
			}
		},
		contentBackground: {
			description: 'Defines the variant of the component',
			defaultValue: 'transparent',
			name: <>
				<h5 className="m-0 mb-xs">contentBackground</h5>
				<div>
					<span className="table-tag tag-danger">v2.0</span>
					<span className="table-tag tag-success">v3.0</span>
				</div>
			</>,
			table: {
				category: 'Theme',
				disable: false,
				type: {
					summary: "String",
					//detail: 'something really really long',
				},
				defaultValue: {
					summary: 'transparent',
					//detail: 'Something'
				}
			},
			type: {
				required: false,
			},
			control: {
				type: 'text',
			}
		},
		chevronPlacement: {
			description: 'Defines the variant of the component',
			defaultValue: 'left',
			name: <>
				<h5 className="m-0 mb-xs">chevronPlacement</h5>
				<div>
					<span className="table-tag tag-danger">v2.0</span>
					<span className="table-tag tag-success">v3.0</span>
				</div>
			</>,
			table: {
				category: 'Theme',
				disable: false,
				type: {
					summary: "String",
					//detail: 'something really really long',
				},
				defaultValue: {
					summary: 'left',
					//detail: 'Something'
				}
			},
			type: {
				required: false,
			},
			control: {
				type: 'select',
				options: ['left', 'right']
			}
		},
		children: { table: { disable: true } },
		//action: { table: { category: 'Content' } },
		//onAction: { table: { category: 'Content' } },
		onChange: { table: { disable: true } },
		onClick: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
		disabled: { table: { disable: true } },
		expanded: { table: { disable: true } },
		accordionList: { table: { disable: true } },
		renderPanelContent: { table: { disable: true } },
		renderAll: { table: { disable: true } },
		'header-props': { table: { disable: true } },
		text: { table: { disable: true } },
		link: { table: { disable: true } },
		externalLink: { table: { disable: true } },
		layout: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	// argTypes: {
	// 	title: { table: { category: 'Content' }, defaultValue: 'Panel header ' },
	// 	headerEllipsis: {
	// 		table: { category: 'Content', disable: true },
	// 		type: 'boolean',
	// 		defaultValue: 'Panel header ',
	// 	},
	// 	children: { table: { disable: true } },
	// 	//action: { table: { category: 'Content' } },
	// 	//onAction: { table: { category: 'Content' } },
	// 	onChange: { table: { disable: true } },
	// 	onClick: { table: { disable: true } },
	// 	onKeyDown: { table: { disable: true } },
	// 	disabled: { table: { disable: true } },
	// 	expanded: { table: { disable: true } },
	// 	accordionList: { table: { disable: true } },
	// 	renderPanelContent: { table: { disable: true } },
	// 	renderAll: { table: { disable: true } },
	// 	'header-props': { table: { disable: true } },
	// 	text: { table: { disable: true } },
	// 	theme: { table: { disable: true } },
	// 	link: { table: { disable: true } },
	// 	externalLink: { table: { disable: true } },
	// 	layout: { table: { disable: true } },
	// 	// -----------------------------------
	// 	id: { table: { disable: true } },
	// 	key: { table: { disable: true } },
	// 	ref: { table: { disable: true } },
	// 	className: { table: { disable: true } },
	// 	'root-ref': { table: { disable: true } },
	// 	'root-role': { table: { disable: true } },
	// 	'root-tabindex': { table: { disable: true } },
	// 	'root-props': { table: { disable: true } },
	// 	name: { table: { disable: true } },
	// 	tabIndex: { table: { disable: true } },
	// 	'input-props': { table: { disable: true } },
	// },
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({
	title = 'Panel header',
	expanded = true,
	onClick,
	onKeyDown,
	...args
}: PanelProps) => {

	return (
		<div
			className="p-m my-0"
			style={{
				width: '500px',
				height: '250px',
			}}
		>
			<StatefulPanel
				{...args}
				title={title}
			>
				<PlaceholderComponent className="mt-0 mb-0" />
			</StatefulPanel>
		</div>
	);
};
