import React, { ForwardedRef } from 'react';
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
} from './styles';
import { FlippingCardStandardProps } from './types';
import { Button } from '../Button';

export const FlippingCard = React.forwardRef((props: FlippingCardStandardProps, ref: ForwardedRef<HTMLElement>) => {
	const { children, className, overrides, ...rest } = props;
	const [css] = useStyletron();

	return (
		// <div className={`${className || ''} ${css({ ...styles, ...overrides?.style })}`} {...rest} ref={ref}>
		// 	{children}
		// </div>
		<div className={`${className || ''} ${css({ ...rootStyles, ...overrides?.style })}`} {...rest} ref={ref}>
			<div className={`${className || ''} ${css({ ...rootInnerStyles, ...overrides?.style })}`}>
				<div className={`${className || ''} ${css({ ...cardPositioningStyles, ...overrides?.style })}`}>
					<div
						className={`${className || ''} ${css({
							display: 'flex',
							justifyContent: 'center',
							alignItems: 'center',
							height: '100%',
							...overrides?.style,
						})}`}
					>
						Background
					</div>
					<FlippingCardOverlay>
						<FlippingCardOverlayTitle>
							A musical, dramatic, literary or artistic work?
						</FlippingCardOverlayTitle>
					</FlippingCardOverlay>
				</div>
				<div
					className={`${className || ''} ${css({
						...cardPositioningStyles,
						...cardBackStyles,
						...overrides?.style,
					})}`}
				>
					<Button
						className={css({ ...closeButtonStyle, ...overrides?.style })}
						iconBefore="close"
						onlyIcon
						theme="minimal"
						shape="pill"
					/>
					<p className="m-0">
						It could be an innovative way you process customer queries, or manage your supply chain or
						handle financial transactions. Things like “loyalty cards” (to attract more customers) or
						“super-size” meals (to encourage customers to spend more) or endorsement by celebrities &
						influencers (to have more impact through marketing).
					</p>
					<Button className="mt-m2" iconBefore="arrow_forward">
						More information
					</Button>
				</div>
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
			// <div className={`${className || ''} ${css({ ...styles, ...overrides?.style })}`} {...rest} ref={ref}>
			// 	{children}
			// </div>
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

// export const FlippingCardOverlay = createFlippingCardSubcomponent(overlayRootStyles);
export const FlippingCardOverlayTitle = createFlippingCardSubcomponent(overlayTitleStyles);
