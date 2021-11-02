import React from 'react';
import { VARIANT } from 'baseui/tag';
import { Delete } from 'baseui/icon';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tag } from '.';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, theme: any) => {
	return {
		Root: {
			style: ({ $disabled, $theme, $isHovered }: any) => {
				if (props.variant === VARIANT.outlined) {
					return {
						...tagDefaultStyles(props, $disabled, $theme),
						...tagOutlinedStyles(props, $theme),
					};
				} else return tagDefaultStyles(props, $disabled, $theme);
			},
			props: {
				...getBaseCustomProps(props),
				...dataProps,
				...dataAria,
				'data-epo': `epo-tag-${meta.version}`,
				part: `epo-tag-${meta.version}`,
				className: `tag ${props.className}`,
			},
		},
		Action: {
			style: ({ $variant, $theme, $isHovered }: any) => {
				return {
					...tagActionStyles(props, $variant, $theme),
				};
			},
			props: {
				'data-testid': 'tag-close-button',
			},
		},
		ActionIcon: {
			component: () => (
				<Tooltip content="Remove">
					<span>
						<Button
							theme="minimal"
							aria-label="Remove"
							overrides={{
								BaseButton: {
									style: {
										...paddingSize('0', '0', '0', '0'),
									},
								},
							}}
						>
							<Delete
								aria-hidden="true"
								color={props.disabled ? theme.tag.tagIconDisabledColor : props.actionIconColor}
							/>
						</Button>
					</span>
				</Tooltip>
			),
		},
		Text: {
			style: ({ $theme }: any) => {
				return {
					...tagTextStyles(props, $theme),
				};
			},
		},
	};
};
