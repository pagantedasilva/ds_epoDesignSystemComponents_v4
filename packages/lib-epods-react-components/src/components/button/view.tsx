import React, { useState } from 'react';
import ChildrenUtils from 'react-children-utilities';
import { Button as ButtonWC } from 'baseui/button';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo';
import { buttonBaseStyle, buttonSizes, buttonKinds, shapes, buttonIconKinds } from './styles';
import matching from './buttonCore';
import { Icon } from '../Icon';
import { IDummyProps } from './types';

type EpoType = IDummyProps;
const View = (props: EpoType) => {
	// const { overrides, ...rest } = props
	// const overridesBaseButton = (overrides && overrides.BaseButton && overrides.BaseButton.style) ? overrides.BaseButton.style : {}

	const [isHover, setHover] = useState<boolean | null>(null);
	const tooltipProps = { ...props, ...{ tabIndex: 0 } };
	const newProps = matching(tooltipProps);

	const childrenText = ChildrenUtils.onlyText(props.children);

	return (
		<ThemeProvider theme={Theme}>
			<ButtonWC
				{...newProps}
				onMouseEnter={() => setHover(true)}
				onMouseLeave={() => setHover(false)}
				overrides={{
					root: {
						style: () => {
							return {
								...shapes(props),
							};
						},
					},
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
							className: props.spacing,
							ariaLabel: props.ariaLabel,
							/// id: props.id,
							name: props.name,
							// ref: props.htmlRef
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
						for={
							!childrenText && !props.iconAfter && !props.text
								? 'onlyIconButton'
								: props.for == 'buttongroups'
								? 'onlyIconButton'
								: 'buttonBefore'
						}
					/>
				)}
				{props.label && (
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
				{props.children}
				{props.text && props.text}
				{props.iconAfter && (
					<Icon
						color={buttonIconKinds(newProps, isHover, props.navigationStyle)}
						icon={props.iconAfter}
						for={!childrenText && !props.iconBefore && !props.text ? 'onlyIconButton' : 'buttonAfter'}
					/>
				)}
			</ButtonWC>
		</ThemeProvider>
	);
};

export default View;
