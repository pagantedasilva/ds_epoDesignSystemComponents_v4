import React from 'react';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps, TSize } from './types';
import { getDisabledTextColor, getTextColor } from './styles';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';
import { MIcon } from '../Icon';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, theme: any, size: TSize) => {
	let determinatedSize: string;
	switch (size) {
		case 'mini':
			determinatedSize = 'compact';
			break;
		case 'compact':
			determinatedSize = 'compact';
			break;
		case 'default':
			determinatedSize = 'default';
			break;
		case 'large':
			determinatedSize = 'default';
			break;
		default:
			determinatedSize = 'default';
	}
	return {
		Root: {
			style: ({ $theme }: any) => {
				if (props.theme === 'outline') {
					return {
						...tagDefaultStyles(props, determinatedSize),
						...tagOutlinedStyles(props, $theme),
					};
				} else return tagDefaultStyles(props, determinatedSize);
			},
			props: {
				...getBaseCustomProps(props),
				...dataProps,
				...dataAria,
				'data-epo': `epo-tag-${meta.version}`,
				part: `epo-tag-${meta.version}`,
				className: `tag ${props.className}`,
				role: 'button',
				tabIndex: 0,
			},
		},
		Action: {
			style: ({ $variant, $theme, $isHovered, $isFocused }: any) => {
				return {
					...tagActionStyles(props, $variant, $theme, $isFocused, determinatedSize),
				};
			},
			props: {
				'data-testid': 'tag-close-button',
			},
			/* component: ({ $variant, $theme, $isHovered, $isFocused, ...rest }: any) => {
				const [css] = useStyletron();
				return (
					<Tooltip content={props.disabled ? '' : 'Remove'}>
						<div className={css(tagActionStyles(props, $variant, $theme, $isFocused, determinatedSize) as any)}
							{...{
								'data-testid': 'tag-close-button',
								role: "button",
								'aria-label': "Remove",
								tabIndex: 0,
							}}>
							<MIcon
								icon="close"
								size={props.size === 'mini' ? '15px' : props.size === 'compact' ? '16px' : 'small'}
								color="var(--epods--color-text-primary)"
							/>
						</div>
					</Tooltip>
				)
			} */
		},
		ActionIcon: {
			component: () => (
				<Tooltip content={props.disabled ? '' : 'Remove'}>
					<span>
						<Button
							theme="minimal"
							aria-label="Remove"
							disabled={props.disabled}
							tabIndex={0}
							overrides={{
								BaseButton: {
									style: {
										...paddingSize('0', '0', '0', '0'),
										backgroundColor: 'transparent',
										height: '18px',
										cursor: props.disabled ? 'not-allowed' : 'pointer',
										':hover': {
											backgroundColor: 'transparent',
										},
									},
								},
							}}
						>
							<MIcon
								icon="close"
								aria-hidden="true"
								style={{
									cursor: props.disabled ? 'not-allowed' : 'pointer',
									color: props.disabled
										? getDisabledTextColor(props.theme)
										: props.actionIconColor || getTextColor(props.theme),
								}}
								size="var(--epods--icon-small)"
							// }
							/>
						</Button>
					</span>
				</Tooltip>
			),
		},
		Text: {
			style: ({ $theme }: any) => {
				return {
					...tagTextStyles(props, $theme, determinatedSize),
				};
			},
		},
	};
};
