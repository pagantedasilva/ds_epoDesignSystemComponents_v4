import React from 'react';
import ChildrenUtils from 'react-children-utilities';
import { Button as ButtonWC } from 'baseui/button';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { buttonBaseStyle, buttonSizes, buttonKinds, shapes, buttonIconKinds } from './styles';
import matching from './buttonCore';
import { Icon } from '../icon';
import { IDummyProps } from './types';

type EpoType = IDummyProps;
const View = (props: EpoType) => {
	// const { overrides, ...rest } = props
	// const overridesBaseButton = (overrides && overrides.BaseButton && overrides.BaseButton.style) ? overrides.BaseButton.style : {}

	const tooltipProps = { ...props, ...{ tabIndex: 0 } };
	const newProps = matching(tooltipProps);

	const childrenText = ChildrenUtils.onlyText(props.children);

	return (
		<ThemeProvider theme={Theme}>
			<ButtonWC
				{...newProps}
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
								...buttonKinds(newProps, isSelected),
								...shapes(props),
								// ...overridesBaseButton
							};
						},
						props: { className: props.spacing },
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
						color={buttonIconKinds(newProps)}
						icon={props.iconBefore}
						for={!childrenText && !props.iconAfter && !props.text ? 'onlyIconButton' : 'buttonBefore'}
					/>
				)}
				{props.children}
				{props.text && props.text}
				{props.iconAfter && (
					<Icon
						color={buttonIconKinds(newProps)}
						icon={props.iconAfter}
						for={!childrenText && !props.iconBefore && !props.text ? 'onlyIconButton' : 'buttonAfter'}
					/>
				)}
			</ButtonWC>
		</ThemeProvider>
	);
};

export default View;
