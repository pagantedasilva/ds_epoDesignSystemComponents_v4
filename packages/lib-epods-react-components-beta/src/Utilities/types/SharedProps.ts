/**
 * Base and Form custom props
 */

// id will be placed manually depending the component has an input override
// className may be cusom on each component
// aria-attr will be placed manually depending the component has an input override
export const getBaseCustomProps = (props: any) => {
	return {
		//key: props['root-key'],
		ref: props['root-ref'],
		//title: props['root-title'],
		role: props['root-role'],
		tabindex: props['root-tabindex'],
		...props['root-props'],
	};
};

export const getFormCustomProps = (props: any) => {
	return {
		//name: props.name,
		tabindex: props.tabIndex || 0,
		...props['input-props'],
	};
};

// id will be placed manually depending the component has an input override
// aria-attr will be placed manually depending the component has an input override
export const getStorybookBaseTableConfig = {
	className: { table: { category: 'Root item properties' } },
	//'root-key': { table: { category: 'Root item properties' } },
	'root-ref': { table: { category: 'Root item properties' } },
	'root-role': { table: { category: 'Root item properties' } },
	//'root-title': { table: { category: 'Root item properties' } },
	'root-tabindex': { table: { category: 'Root item properties' } },
	'root-props': { table: { category: 'Root item properties' } },
};

export const getStorybookFormTableConfig = {
	//name: { table: { category: 'Input item properties' } },
	tabIndex: { table: { category: 'Input item properties' } },
	'input-props': { table: { category: 'Input item properties' } },
};

export interface BaseCustomProps {
	/**
	 * Sets the id attribute to the root or the main interactive element (if it exists)
	 */
	id?: string;
	/**
	 * Sets the key property to the root element of the component
	 */
	//'root-key'?: React.Key | number;
	/**
	 * A reference to access the root element of the component
	 */
	'root-ref'?: any;
	/**
	 * Sets the title attribute to the root element of the component
	 */
	//'root-title'?: string;
	/**
	 * Sets the class property to the root element of the component
	 */
	className?: string;
	/**
	 * Sets the role attribute to the root element of the component
	 */
	'root-role'?: string;
	/**
	 * Sets the ref attribute to the root element of the component
	 */
	'root-tabindex'?: any; // there are some incomaptibilities number | string
	/**
	 * Object for adding properties
	 */
	'root-props'?: object;
}

export interface BaseCustomFormProps extends BaseCustomProps {
	/**
	 * Sets the name attribute
	 */
	//name?: string;
	/**
	 * Sets the tabindex attribute
	 */
	tabIndex?: any; // there are some incomaptibilities number | string
	/**
	 * Object for adding properties into the input element
	 */
	'input-props'?: object;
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
