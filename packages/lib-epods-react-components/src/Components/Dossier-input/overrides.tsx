/* eslint-disable react/react-in-jsx-scope */
import { Overrides } from 'baseui/overrides';
import { dropdownStyle, pointerCursor, popoverStyle } from './styles';
import { MIcon } from '../Icon';
import React from 'react';
import { borderRadius } from '../../Utilities/utils/Theming';

export const overrides = (props: any, isExpanded: boolean, css: any) => {
	return {
		Dropdown: {
			style: {
				...dropdownStyle(),
				...borderRadius('3px')
			},
			props: {
				'data-epo': 'epo-dossier-input',
			},
		},
		OptionContent: {
			style: {
				//paddingLeft: 'var(--epods--space-inset-xs)',
			},
			props: {
				'data-epo': 'epo-dossier-input',
			},
		},
		IconsContainer: {
			style: {
				...pointerCursor(props),
			},
		},
		ValueContainer: {
			style: {
				':before': {
					color: props.disabled ? 'var(--epods--color-bg-primary-disabled)' : 'var(--epods--color-text-primary-action)',
					content: "'epo_dossier_outline' !important",
					display: 'inline-block',
					fontFamily: "EPO-DS-Custom-Icon-Font-V2",
					fontSize: '18px',
					paddingRight: '3px',
				},
			},
		},
		SelectArrow: {
			component: () => (
				<span
					className={css({
						pointerEvents: 'none',
						display: 'flex',
					})}
				>
					<MIcon
						icon={isExpanded ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
						color={
							props.disabled ? 'var(--epods--color-text-disabled)' : 'var(--epods--color-text-primary)'
						}
						aria-hidden="true"
						aria-label="Open modal"
						size="18px"
					/>{' '}
				</span>
			),
		},
		DropdownContainer: {
			style: {
				borderRadius: '3px'
			},
		},
		Popover: {
			props: {
				overrides: {
					Body: {
						style: () => ({
							...popoverStyle(),
						}),
						props: {
							'data-epo': 'epo-dossier-input',
						},
					},
					Inner: {
						style: {
							...borderRadius('3px')
						},
					}
				},
			},
		},
	} as Overrides<any>;
};
