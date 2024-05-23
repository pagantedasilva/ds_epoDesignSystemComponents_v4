export type FlippingCardStandardProps = {
	children?: React.ReactNode;
	flipped: boolean;
	overrides?: {
		style?: object;
	};
} & React.ComponentPropsWithRef<any>;
