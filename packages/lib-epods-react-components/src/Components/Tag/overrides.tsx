import React from 'react';
import { VARIANT } from 'baseui/tag';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';
import { MIcon } from '../Icon';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, theme: any) => {
	return {
		Root: {
			style: ({ $disabled, $theme }: any) => {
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
				role: 'button',
				tabIndex: 1,
			},
		},
		Action: {
			style: ({ $variant, $theme }: any) => {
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
				<Tooltip content={props.disabled ? '' : 'Remove'}>
					<span>
						<Button
							theme="minimal"
							aria-label="Remove"
							overrides={{
								BaseButton: {
									style: {
										...paddingSize('0', '0', '0', '0'),
										':hover': {
											backgroundColor: 'transparent',
											color: 'var(--epods--color-text-primary)',
										},
									},
								},
							}}
						>
							<MIcon
								icon="close"
								aria-hidden="true"
								size="var(--epods--icon-small)"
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
