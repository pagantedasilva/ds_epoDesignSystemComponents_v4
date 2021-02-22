/**
 * Base and Form custom props
 */

export const getBaseCustomProps = (props: any) => {
	return {
		id: props.HtmlId,
		key: props.HtmlKey,
		ref: props.HtmlRef,
		title: props.HtmlTitle,
		role: props.HtmlRole,
		tabIndex: props.HtmlTabIndex,
	};
};

export const getFormCustomProps = (props: any) => {
	return {
		id: props.id,
		name: props.name,
		tabIndex: props.tabIndex,
		// role: props.InputRole,
		// ref: props.InputRef,
	};
};

export const getStorybookBaseTableConfig = {
	className: { table: { category: 'Root item properties' } },
	HtmlId: { table: { category: 'Root item properties' } },
	HtmlKey: { table: { category: 'Root item properties' } },
	HtmlRef: { table: { category: 'Root item properties' } },
	HtmlRole: { table: { category: 'Root item properties' } },
	HtmlTitle: { table: { category: 'Root item properties' } },
	HtmlTabIndex: { table: { category: 'Root item properties' } },
	'aria-attr': { table: { category: 'Root item properties' } },
	'data-attr': { table: { category: 'Root item properties' } },
};

export const getStorybookFormTableConfig = {
	id: { table: { category: 'Input item properties' } },
	name: { table: { category: 'Input item properties' } },
	tabIndex: { table: { category: 'Input item properties' } },
	// InputRole: { table: { category: 'Input item properties' } },
	// InputRef: { table: { category: 'Input item properties' } },
	InputProps: { table: { category: 'Input item properties' } },
};

export interface BaseCustomProps {
	/**
	 * Sets data attributes to the root element of the component.
	 */
	'data-attr'?: string;
	/**
	 * Sets aria attributes to the root or input of the component.
	 */
	'aria-attr'?: string;
	/**
	 * Sets the id attribute to the root of the component.
	 */
	HtmlId?: React.Key | number;
	/**
	 * Sets the key attribute to the root of the component.
	 */
	HtmlKey?: React.Key | number;
	/**
	 * Sets the ref attribute to the root of the component.
	 */
	HtmlRef?: any;
	/**
	 * Sets the title attribute to the root of the component.
	 */
	HtmlTitle?: string;
	/**
	 * Sets the class attribute to the root of the component.
	 */
	className?: string;
	/**
	 * Sets the role attribute to the root of the component.
	 */
	HtmlRole?: string;
	/**
	 * Sets the ref attribute to the root of the component.
	 */
	HtmlTabIndex?: any; // there are some incomaptibilities number | string
}

export interface BaseCustomFormProps extends BaseCustomProps {
	/**
	 * Sets the id attribute to the input element of the component.
	 */
	id?: string;
	/**
	 * Sets the name attribute to the input element of the component.
	 */
	name?: string;
	/**
	 * Sets the ref attribute to the input element of the component.
	 */
	tabIndex?: any; // there are some incomaptibilities number | string
	/**
	 * Sets the role attribute to the input element of the component.
	 */
	// InputRole?: string;
	/**
	 * Sets the ref attribute to the input element of the component.
	 */
	// InputRef?: any;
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
