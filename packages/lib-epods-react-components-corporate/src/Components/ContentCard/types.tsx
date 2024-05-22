import { StyleObject } from 'styletron-react';

export type ContentCardSubcomponentProps = {
	children?: React.ReactNode;
	overrides?: {
		style?: StyleObject;
	};
} & React.ComponentPropsWithRef<any>;
