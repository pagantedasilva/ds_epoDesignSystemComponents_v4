import React from 'react';
import { PlaceholderComponent, playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { C5, C6, Caption, H1, H2, H3, H4, H5, H6, Label, Paragraph } from '../';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { withTooltip } from '../../../Utilities/hoc';
import { TButton } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { LayerTooltip } from '../../Layer';
import { ContextMenu, ContextMenuItem } from '../../Contextmenu-next';
import { ArrowDirection, FocusManager } from '../../../Lib/FocusManager';
import { BasicItem } from '../../List';
export default {
	title: 'Drupal/Typography/Paragraph',
	component: Paragraph,
	argTypes: {
		size: {
			control: { type: 'select', options: ['mini', 'compact', 'default', 'large'], }
		},
		truncate: { type: 'number', defaultValue: 3 },
		columnWidth: { type: 'number' },
		columnCount: { type: 'number' },
		"contextualContentExample": { type: 'string' },
		"tooltipExample": { type: 'string' },
		tooltip: { table: { disable: true } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
				code: ``,
			},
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

export const PlaygroundLite = (args: any) => {

	const _cx = () => {
		if (args.contextualContentExample) {
			return {
				contextualContent:
					<FocusManager direction={ArrowDirection.UpDown}>
						<ContextMenuItem>
							<div style={{ width: '350px' }}>
								<BasicItem
									size={args.size}
									icon={"warning"}
									label={args.contextualContentExample}
									onClick={(e) => { alert(args.contextualContentExample); }}
									onKeyPress={(e) => { alert(args.contextualContentExample); }}
								/>
							</div>
							<div className="m-s pt-s border-top border-light">
								<PlaceholderComponent className="m-m w-auto" />
							</div>
						</ContextMenuItem>
					</FocusManager>
			}
		}
		return {}
	}


	let myRef = React.useRef<any>();
	const isTextClamped = () => myRef?.current?.scrollHeight > myRef?.current?.clientHeight
	const isTextTruncate = () => myRef?.current?.scrollWidth > myRef?.current?.clientWidth

	const [isTruncated, setIsTruncated] = React.useState({});

	React.useEffect(() => {
		console.log("truncate :: ", isTextClamped() || isTextTruncate(), _tt())
		setIsTruncated(_tt())
	}, [myRef]);


	const _tt = () => {
		if (isTextClamped() || isTextTruncate()) {
			return {
				tooltip: {
					triggerType: "hover",
					content: <Paragraph size={args.size} className="m-0 text-inverted">
						"... Source® Sans Pro, Adobe's first open-source ..."
					</Paragraph>
				}
			}
		}
		return {}
	}

	return (
		<div className="m-l p-l">
			<Label {...args} >Source sans pro</Label>
			<Paragraph paragraphRef={myRef} {...args} {...isTruncated} {..._cx()}>Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<Caption {...args} >Neutral typography</Caption>
			<hr />
			<H1>Header 1</H1>
			<H2>Header 2</H2>
			<H3>Header 3</H3>
			<H4>Header 4</H4>
			<H5>Header 5</H5>
			<H6>Header 6</H6>
			<C5>C5</C5>
			<C6>C6</C6>
		</div>
	)
};
