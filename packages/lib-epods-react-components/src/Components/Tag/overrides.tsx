import React from 'react';
import { tagDefaultStyles, tagActionStyles, tagOutlinedStyles, tagTextStyles } from './styles';
import { IDummyProps } from './types';
import { getDisabledTextColor, getTextColor } from './styles';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';
import { MIcon } from '../Icon';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, theme: any) => {
	const { theme: propTheme = 'indigo' } = props;

	return {
		Root: {
			style: ({ $theme }: any) => {
				if (props.theme === 'outline') {
					return {
						...tagDefaultStyles(props),
						...tagOutlinedStyles(props, $theme),
					};
				} else return tagDefaultStyles(props);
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
			style: () => {
				return {
					...tagActionStyles(props),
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
							disabled={props.disabled}
							tabIndex={1}
							overrides={{
								BaseButton: {
									style: {
										...paddingSize('0', '0', '0', '0'),
										background: 'transparent',
										height: '1.8rem',
										cursor: props.disabled ? 'not-allowed' : 'pointer',
										':hover': {
											background: 'transparent',
										},
									},
								},
							}}
						>
							<MIcon
								icon="close"
								aria-hidden="true"
								overrides={{
									Svg: {
										style: {
											cursor: props.disabled ? 'not-allowed' : 'pointer',
										},
									},
								}}
								size="var(--epods--icon-small)"
								color={
									props.disabled
										? getDisabledTextColor(propTheme)
										: props.actionIconColor || getTextColor(propTheme)
								}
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
