import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import { Select, Value } from 'baseui/select';
import React, { useEffect } from 'react';
import {
	CorporateHeaderSearchDropdownOptionProps,
	CorporateHeaderSearchDropdownProps,
} from 'src/Components/CorporateHeader/types';
import { insetFocusElementStyles } from '../../../styles';

const rootStyles = {
	height: '100%',
	width: 'auto',
	maxWidth: '33%',
};

const containerStyles = {
	borderTopWidth: '0',
	borderRightWidth: '0',
	borderBottomWidth: '0',
	borderLeftWidth: '0',
	backgroundColor: 'var(--epods--color-corporate-cool-grey-87)',
	height: '100%',
	...insetFocusElementStyles,
};

const selectedTextStyles = {
	lineHeight: 'var(--epods--line-height-c5s)',
};

const selectedContainerStyles = {
	fontFamily: 'var(--epods--font-base-semibold)',
	fontSize: 'var(--epods--font-size-c5s)',
	lineHeight: 'var(--epods--line-height-c5s)',
	paddingTop: '8px',
	paddingRight: '0px',
	paddingBottom: '8px',
	paddingLeft: '14px',
};

const popoverBodyStyles = {
	marginTop: '4px',
	borderRadius: '6px',
};
const popoverInnerStyles = {
	borderRadius: '6px',
};

const dropdownContainerStyles = {
	paddingTop: '5px',
	paddingBottom: '5px',
	paddingRight: '5px',
	paddingLeft: '5px',
	border: '1px var(--epods--color-corporate-cool-grey-87)',
	borderRadius: '6px',
	gap: '3px',
	display: 'flex',
	flexFlow: 'column',
	width: '240px',
};

const dropdownListItemStyles = {
	paddingTop: '12px',
	paddingRight: '16px',
	paddingBottom: '13px',
	paddingLeft: '10px',
};

export const CorporateHeaderSearchDropdownOption: React.FC<CorporateHeaderSearchDropdownOptionProps> = props => {
	const { children, value, key } = props;
	const childValue = children != null ? children.toString() : '';
	return <option value={value || childValue}>{children}</option>;
};

type OptionObject = { label: string; id: string };

export const CorporateHeaderSearchDropdown: React.FC<CorporateHeaderSearchDropdownProps> = props => {
	const { onSelect, children } = props;
	const [css] = useStyletron();
	const [selectedValue, setSelectedValue] = React.useState<Value>();
	const [options, setOptions] = React.useState<OptionObject[]>([]);

	useEffect(() => {
		const options = getDropdownOptions();
		setOptions(options);
		setSelectedValue([options?.[0]] as Value);
	}, []);

	const getOptionsObject = (
		child: React.ReactElement<CorporateHeaderSearchDropdownOptionProps>,
	): { label: string; id: string } => {
		const { value, children } = child.props;

		const childValue = children != null ? children.toString() : '';

		console.log(childValue);
		return {
			label: childValue,
			id: value || childValue,
		};
	};

	const getDropdownOptions = () => {
		const dropdownOptions: { label: string; id: string }[] = [];
		React.Children.forEach(children, child => {
			if (
				React.isValidElement<CorporateHeaderSearchDropdownOptionProps>(child) &&
				child.type === CorporateHeaderSearchDropdownOption
			) {
				dropdownOptions.push(getOptionsObject(child));
			}
		});
		return dropdownOptions;
	};

	const getLabel = ({ option, optionState }: any) => {
		return (
			<div
				className={css({
					width: '100%',
					height: '100%',
					display: 'flex',
					gap: '2px',
					alignItems: 'center',
				})}
			>
				<div className={css({ width: '24px', height: '24px' })}>
					{optionState.$selected && (
						<MIcon icon="check" size="24px" color="var(--epods--color-corporate-red)" />
					)}
				</div>
				<div
					className={css({
						fontSize: 'var(--epods--font-size-c5s)',
						lineHeight: 'var(--epods--line-height-c5s)',
						...(optionState.$selected && {
							color: 'var(--epods--color-corporate-red)',
						}),
						...(option.isHighlighted && {
							color: 'var(--epods--color-corporate-red)',
						}),
					})}
				>
					{option.label}
				</div>
			</div>
		);
	};

	return (
		<Select
			options={options}
			value={selectedValue}
			onChange={({ value }) => {
				setSelectedValue(value);
			}}
			clearable={false}
			searchable={false}
			getOptionLabel={getLabel}
			overrides={{
				Root: {
					style: {
						...rootStyles,
					},
				},
				ControlContainer: {
					style: {
						...containerStyles,
					},
				},
				SingleValue: {
					style: {
						...selectedTextStyles,
					},
				},
				ValueContainer: {
					style: {
						...selectedContainerStyles,
					},
				},
				IconsContainer: {
					style: {
						paddingRight: '8px',
					},
				},
				SelectArrow: {
					component: () => <MIcon icon="keyboard_arrow_down" size="24px" />,
				},
				Popover: {
					props: {
						overrides: {
							Body: {
								style: {
									...popoverBodyStyles,
								},
							},
							Inner: {
								style: {
									...popoverInnerStyles,
								},
							},
						},
					},
				},
				Dropdown: {
					style: { ...dropdownContainerStyles },
				},
				DropdownListItem: {
					style: { ...dropdownListItemStyles },
				},
			}}
		></Select>
	);
};
