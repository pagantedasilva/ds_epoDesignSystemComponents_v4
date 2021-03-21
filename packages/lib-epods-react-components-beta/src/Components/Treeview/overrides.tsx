import { IDummyProps } from './types';
import { treeLabelStyles, treeIconStyles } from './styles';
import { paddingSize } from '../../Utilities/utils/Theming';
import React from 'react';
import { MIcon } from '../Icon';
import { styled } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { nodeModuleNameResolver } from 'typescript';
import { Checkbox } from '../Checkbox';

export const overrides = (props: IDummyProps) => {
	return {
		Root: {
			props: {
				...{
					'data-epo': 'epo-treeview',
					className: props.className,
				},
			},
		},
		TreeItemList: {
			style: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {
					marginLeft: $theme.treeview.treeviewChildrenUlMargin,
				};
			},
			props: {
				onKeyPress: (e: any) => {
					alert(3);
					// const enterOrSpace =
					// 	e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
					// if (enterOrSpace) {
					// 	e.preventDefault();
					// 	props.defaulInteractiveCallback;
					// }
				},
			},
		},
		TreeItem: {
			// style: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
			// 	return {};
			// },
			// props: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
			// 	return {
			// 		onKeyPress: (e: any) => {
			// 			alert(0);
			// 			// const enterOrSpace =
			// 			// 	e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
			// 			// if (enterOrSpace) {
			// 			// 	e.preventDefault();
			// 			// 	props.defaulInteractiveCallback;
			// 			// }
			// 		},
			// 	};
			// },
			component: (args: any) => {
				return <li {...args} onKeyPresss={(e: any) => alert('001')} />;
			},
		},
		TreeLabel: {
			/*
			component: ({ node, ...rest }: any) => {
				const onSelect = () => {
					const { onSelect, node } = rest;
					if (onSelect) {
						onSelect(node);
					}
				};
				const Label = styled('div', ({ $theme }: typeof Theme) => {
					return {
						...paddingSize(
							$theme.treeview.treeviewItemPaddingV,
							$theme.treeview.treeviewItemPaddingH,
							$theme.treeview.treeviewItemPaddingV,
							$theme.treeview.treeviewItemPaddingH,
						),
						borderLeftColor: rest.isExpanded ? 'green' : $theme.treeview.treeviewBorderColor,
						borderLeftStyle: $theme.treeview.treeviewBorderStyle,
						borderLeftWidth: $theme.treeview.treeviewBorderWidth,
						fontFamily: 'var(--epods--font-secondary-semibold)',
						cursor: 'pointer',
						color: '#333',
						display: 'flex',
						alignItems: 'center',
						borderRightColor: rest.isSelected
							? $theme.treeview.treeviewBorderColorSelected
							: $theme.treeview.treeviewBorderColor,
						borderRightStyle: $theme.treeview.treeviewBorderStyle,
						borderRightWidth: $theme.treeview.treeviewBorderWidth,
						backgroundColor: rest.isSelected ? '#E3F2FD' : 'transparent',
						':hover': {
							backgroundColor: '#ECEFF1',
						},
						':after': {
							content: '',
							width: '100%',
							height: '0px',
							borderBottomColor: $theme.treeview.treeviewBorderColor,
							borderBottomStyle: $theme.treeview.treeviewBorderStyle,
							borderBottomWidth: $theme.treeview.treeviewBorderWidth,
						},
					};
				});

				const handleChange = (e: any) => {
					e.preventDefault();
					e.stopPropagation();
				};

				return (
					<Label
						{...rest}
					>
						{node.children && node.isExpanded ? (
							<MIcon icon="keyboard_arrow_down" size="18px" color="#5E7C8F"></MIcon>
						) : (
							<MIcon icon="keyboard_arrow_right" size="18px" color="#5E7C8F"></MIcon>
						)}
						{props.selectable && (
							<Checkbox tabIndex={0} checked={rest.isExpanded} onChange={props.onSelect} />
						)}
						{node.label}
					</Label>
				);
			},
			/*/
			style: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {
					...paddingSize(
						$theme.treeview.treeviewItemPaddingV,
						$theme.treeview.treeviewItemPaddingH,
						$theme.treeview.treeviewItemPaddingV,
						$theme.treeview.treeviewItemPaddingH,
					),
					borderLeftColor: $isExpanded ? 'green' : $theme.treeview.treeviewBorderColor,
					borderLeftStyle: $theme.treeview.treeviewBorderStyle,
					borderLeftWidth: $theme.treeview.treeviewBorderWidth,
					fontFamily: 'var(--epods--font-secondary-semibold)',
					cursor: 'pointer',
					color: '#333',
					borderRightColor: $isSelected
						? $theme.treeview.treeviewBorderColorSelected
						: $theme.treeview.treeviewBorderColor,
					borderRightStyle: $theme.treeview.treeviewBorderStyle,
					borderRightWidth: $theme.treeview.treeviewBorderWidth,
					backgroundColor: $isSelected ? '#E3F2FD' : 'transparent',
					':hover': {
						backgroundColor: '#ECEFF1',
					},
					':after': {
						content: '',
						width: '100%',
						height: '0px',
						borderBottomColor: $theme.treeview.treeviewBorderColor,
						borderBottomStyle: $theme.treeview.treeviewBorderStyle,
						borderBottomWidth: $theme.treeview.treeviewBorderWidth,
					},
				};
			},
			props: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {
					onKeyPress: (e: any) => {
						alert(1);
						// const enterOrSpace =
						// 	e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
						// if (enterOrSpace) {
						// 	e.preventDefault();
						// 	props.defaulInteractiveCallback;
						// }
					},
				};
			},
			//*/
		},
		TreeItemContent: {
			style: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {
					backgroundColor: 'red',
				};
			},
			props: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {
					onKeyPress: (e: any) => {
						alert(2);
						// const enterOrSpace =
						// 	e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
						// if (enterOrSpace) {
						// 	e.preventDefault();
						// 	props.defaulInteractiveCallback;
						// }
					},
				};
			},
		},
		IconContainer: {
			style: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {};
			},
		},
		LeafIconContainer: {
			style: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {};
			},
		},
		LeafIcon: {
			style: ({ $theme, $hasChildren, $isExpanded, $isSelected, $isFocusVisible }: any) => {
				return {};
			},
		},
		ExpandIcon: {
			component: () => <MIcon icon="keyboard_arrow_down" size="18px" color="#5E7C8F"></MIcon>, // bluegrey-500
		},
		CollapseIcon: {
			component: () => <MIcon icon="keyboard_arrow_right" size="18px" color="#5E7C8F"></MIcon>,
		},
	};
};
