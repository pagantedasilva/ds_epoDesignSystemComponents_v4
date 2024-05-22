import React, { ForwardedRef, useState } from 'react';
import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import {
	rootStyles,
	rootInnerStyles,
	cardPositioningStyles,
	cardBackStyles,
	overlayRootStyles,
	overlayTitleStyles,
	flipButtonStyle,
	closeButtonStyle,
	rootFlip,
} from './styles';
import { FlippingCardStandardProps } from './types';
import { Button } from '../Button';

export const FlippingCard = React.forwardRef((props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
	const { children, className, overrides, ...rest } = props;
	const [css] = useStyletron();

	const [isFlipped, setIsFlipped] = useState(true);

	return (
		<div className={`${className || ''} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
			<div
				className={`${className || ''} ${css({
					...rootInnerStyles,
					...overrides?.style,
					...(isFlipped && rootFlip),
				})}`}
			>
				{children}
			</div>
		</div>
	);
});

const createFlippingCardSubcomponent = (styles: object) => {
	return React.forwardRef((props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className, overrides, ...rest } = props;
		const [css] = useStyletron();

		return (
			<div className={`${className || ''} ${css({ ...styles, ...overrides?.style })}`} {...rest} ref={ref}>
				{children}
			</div>
		);
	});
};

export const FlippingCardOverlay = React.forwardRef(
	(props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, className, overrides, ...rest } = props;
		const [css] = useStyletron();

		return (
			<div
				className={`${className || ''} ${css({ ...overlayRootStyles, ...overrides?.style })}`}
				{...rest}
				ref={ref}
			>
				{children}
				<Button
					className={css({ ...flipButtonStyle, ...overrides?.style })}
					iconBefore="flip"
					onlyIcon
					theme="inverted"
					shape="pill"
				/>
			</div>
		);
	},
);

export const FlippingCardBack = React.forwardRef((props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
	const { children, className, overrides, ...rest } = props;
	const [css] = useStyletron();

	return (
		<div
			className={`${className || ''} ${css({
				...cardPositioningStyles,
				...cardBackStyles,
				...overrides?.style,
			})}`}
			{...rest}
			ref={ref}
		>
			<Button
				className={css({ ...closeButtonStyle, ...overrides?.style })}
				iconBefore="close"
				onlyIcon
				theme="minimal"
				shape="pill"
			/>
			{children}
		</div>
	);
});

export const FlippingCardOverlayTitle = createFlippingCardSubcomponent(overlayTitleStyles);
export const FlippingCardFront = createFlippingCardSubcomponent(cardPositioningStyles);
