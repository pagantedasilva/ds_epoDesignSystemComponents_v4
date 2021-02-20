export interface BaseCustomProps {
	/**
	 * Sets the generic id attribute.
	 */
	id?: string
	/**
	 * Sets the generic key attribute.
	 */
	HtmlKey?: number
	/**
	 * Sets the generic ref attribute.
	 */
	HtmlRef?: any
	/**
	 * Sets the generic title attribute.
	 */
	HtmlTitle?: string
	/**
	 * Sets the generic className attribute.
	 */
	className?: string
}

export interface BaseCustomFormProps extends BaseCustomProps {
	/**
	 * Sets the generic name attribute.
	 */
	name?: string
	/**
	 * Sets the generic tabIndex attribute.
	 */
	tabIndex?: any; // there are some incomaptibilities number | string
}

export interface BaseCustomFormProps extends BaseCustomProps {
	/**
	 * Sets the generic name attribute.
	 */
	name?: string
	/**
	 * Sets the generic tabIndex attribute.
	 */
	tabIndex?: any; // there are some incomaptibilities number | string
}


export interface IOpenInterface {
//	[index: string]: any;
}

export interface SpacingProp { // TODO : remove after finish review of all components
}
