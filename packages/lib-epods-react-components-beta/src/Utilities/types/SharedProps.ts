/**
 * Base and Form custom props
 */

// id will be placed manually depending the component has an input override
// className may be cusom on each component
// aria-attr will be placed manually depending the component has an input override
export const getBaseCustomProps = (props: any) => {
	return {
		key: props.RootKey,
		ref: props.RootRef,
		title: props.RootTitle,
		role: props.RootRole,
		tabIndex: props.RootTabIndex,
		...props.RootProps,
	};
};

export const getFormCustomProps = (props: any) => {
	return {
		name: props.name,
		tabIndex: props.tabIndex || 0,
		...props.InputProps,
	};
};

// id will be placed manually depending the component has an input override
// aria-attr will be placed manually depending the component has an input override
export const getStorybookBaseTableConfig = {
	className: { table: { category: 'Root item properties' } },
	RootKey: { table: { category: 'Root item properties' } },
	RootRef: { table: { category: 'Root item properties' } },
	RootRole: { table: { category: 'Root item properties' } },
	RootTitle: { table: { category: 'Root item properties' } },
	RootTabIndex: { table: { category: 'Root item properties' } },
	'data-attr': { table: { category: 'Root item properties' } },
	RootProps: { table: { category: 'Root item properties' } },
};

export const getStorybookFormTableConfig = {
	name: { table: { category: 'Input item properties' } },
	tabIndex: { table: { category: 'Input item properties' } },
	InputProps: { table: { category: 'Input item properties' } },
	'aria-attr': { table: { category: 'Input item properties' } },
};

export interface BaseCustomProps {
	/**
	 * Sets the id attribute to the root or input element (if exists) of the component.
	 */
	id?: string;
	/**
	 * Sets data attributes to the root element of the component.
	 */
	'data-attr'?: string;
	/**
	 * Sets aria attributes to the root or input element (if exists) of the component.
	 */
	'aria-attr'?: string;
	/**
	 * Sets the key attribute to the root element of the component.
	 */
	RootKey?: React.Key | number;
	/**
	 * Sets the ref attribute to the root element of the component.
	 */
	RootRef?: any;
	/**
	 * Sets the title attribute to the root element of the component.
	 */
	RootTitle?: string;
	/**
	 * Sets the class attribute to the root element of the component.
	 */
	className?: string;
	/**
	 * Sets the role attribute to the root element of the component.
	 */
	RootRole?: string;
	/**
	 * Sets the ref attribute to the root element of the component.
	 */
	RootTabIndex?: any; // there are some incomaptibilities number | string
	/**
	 * Add custom properties like: form, formAction, crossOrigin, alt, data-attributes...
	 */
	RootProps?: object;
}

export interface BaseCustomFormProps extends BaseCustomProps {
	/**
	 * Sets the name attribute to the input element of the component.
	 */
	name?: string;
	/**
	 * Sets the ref attribute to the input element of the component.
	 */
	tabIndex?: any; // there are some incomaptibilities number | string
	/**
	 * Add custom properties like: form, formAction, crossOrigin, alt, data-attributes...
	 */
	InputProps?: object;
}

export interface IOpenInterface {
	//	[index: string]: any;
}

export interface SpacingProp {
	spacing?:
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}
