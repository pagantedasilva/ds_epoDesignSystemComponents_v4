import React, { useState } from 'react';
import ChildrenUtils from 'react-children-utilities';
import { Button as ButtonWC } from 'baseui/button';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { buttonBaseStyle, buttonSizes, buttonKinds, shapes, buttonIconKinds, ButtonText } from './styles';
import { matching } from './buttonCore';
import { Icon } from '../Icon';
import { IDummyProps } from './types';
import { IOpenInterface } from '../../Utilities/types/SharedProps';

type EpoType = IDummyProps;
export const View = (props: EpoType) => {
	const [isHover, setHover] = useState<boolean | null>(null);
	const tooltipProps = { ...props, ...{ tabIndex: 0 } };
	const newProps = matching(tooltipProps);

	const childrenText = ChildrenUtils.onlyText(props.children);

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };

	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	return (
		<span style={{display: 'inline-flex'}}>
		<BaseProvider theme={Theme}>
			<ButtonWC
				{...newProps}
				onMouseEnter={() => setHover(true)}
				onMouseLeave={() => setHover(false)}
				overrides={{
					
					BaseButton: {
						style: ({ isSelected }: any) => {
							return {
								...buttonBaseStyle(props),
								...buttonSizes(newProps, props, childrenText),
								...buttonKinds(newProps, isSelected, props.navigationStyle),
								...shapes(props),
								position: 'relative',
							};
						},
						props: {
							'data-epo': 'epo-buton',
							id: props.id,
							name: props.name,
							key: props.HtmlKey,
							ref: props.HtmlRef,
							role: props.role,
							type: props.type,
							className: props.spacing,		
							tabIndex: props.tabIndex,					
							...dataProps,
							...dataAria,
							'aria-checked': props.isSelected ? 'true' : 'false'
						},
					},
					LoadingSpinner: {
						style: () => {
							return {
								width: 'var(--epods--font-size-p)',
								height: 'var(--epods--font-size-p)',
								borderRightColor: 'var(--epods--color-btn-link-disabled)',
								borderBottomColor: 'var(--epods--color-btn-link-disabled)',
								borderLeftColor: 'var(--epods--color-btn-link-disabled)',
								borderTopColor: 'white',
							};
						},
					},
				}}
			>
				{props.iconBefore != undefined && (
					<Icon
						color={buttonIconKinds(newProps, isHover, props.navigationStyle)}
						icon={props.iconBefore}
						for={'clear'}
					/>
				)}
				{props.label && ( //BUtton group
					<label
						style={{
							position: 'absolute',
							top:
								'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) + 10px)',
							width: '100%',
							color: '#404955',
							fontFamily: 'var(--epods--font-secondary)',
							fontSize: 'var(--epods--font-size-h6)', //font-size toolbar label
							lineHeight: 'var(--epods--line-height-h6)',
							maxHeight: '35px',
							overflow: 'hidden',
						}}
					>
						{props.label}
					</label>
				)}
				<ButtonText
					iconAfter={props.iconAfter}
					iconBefore={props.iconBefore}
					childrenText={childrenText}
					initProps={props}
				>
					{props.children}
					{props.text && props.text}
				</ButtonText>
				{props.iconAfter && (
					<Icon
						color={buttonIconKinds(newProps, isHover, props.navigationStyle)}
						icon={props.iconAfter}
						for={'clear'}
					/>
				)}
			</ButtonWC>
		</BaseProvider>
		</span>
	);
};
