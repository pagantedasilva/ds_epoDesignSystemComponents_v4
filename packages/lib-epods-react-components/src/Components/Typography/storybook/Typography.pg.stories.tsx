import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { C5, C6, Caption, H1, H2, H3, H4, H5, H6, Label, Paragraph } from '../';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { withTooltip } from '../../../Utilities/hoc';
import { TButton } from '../../Button';
import { Tooltip } from '../../Tooltip';
import { LayerTooltip } from '../../Layer';
export default {
	title: 'Drupal/Typography/Paragraph',
	component: Paragraph,
	argTypes: {
		size: {
			control: { type: 'select', options: ['mini', 'compact', 'default', 'large'], }
		},
		truncate: { type: 'number' },
		limitWidth: { type: 'boolean' },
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
	const TooltipParagraph = withTooltip(Paragraph);

	const WithPopover = ({ ...args }: any) => {

		return (

			<LayerTooltip size={args.size} placement={args.placement} content={
				<Paragraph size={args.size} className="m-0 text-inverted">
					Tether component provides a behavior where its content positioned relatively to a provided anchor element.
				</Paragraph>} >
				<span><Paragraph {...args}></Paragraph></span>
			</LayerTooltip>

		);

	};

	return (
		<div className="m-l p-l">
			<Label {...args} >Source sans pro</Label>
			{/* <TooltipParagraph {...args} tooltip={{ content: "asdf", ignoreBoundary: true, placement: "top" }} >Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</TooltipParagraph>
			<TButton tooltip={{ content: "asdf", ignoreBoundary: true, placement: "top" }}>Hola</TButton> */}
			<Paragraph {...args} >Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</Paragraph>
			<WithPopover {...args} >Source® Sans Pro, Adobe's first open-source typeface family, was designed by Paul D. Hunt. It is a sans serif typeface optimized to work well in user interfaces. Source Sans Pro has been chosen to avoid reading mistakes, for example this typeface better differentiates between the lowercase “l” and the capital “I” which can be an issue with other typeface family, including Open Sans.</WithPopover>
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
