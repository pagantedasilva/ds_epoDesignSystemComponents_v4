export interface ButtonPropsBase {
    children?: React.ReactNode;
	/**
	 * Defines the variant of the component
	 */
	theme?:
		| 'primary'
		| 'secondary'
		| 'tertiary'
		| 'inverted'

	/**
	 * An icon rendered at the start of the button
	 */
	iconBefore?: string;

	/**
	 * An icon rendered at the end of the button
	 */
	iconAfter?: string;

	/**
	 * Defines the size of the component
	 */
	size?: 'large' | 'default' | 'compact' | 'mini';

	/**
	 * Defines the shape of the component
	 */
	shape?: 'default' | 'pill' | 'round' | 'square' | 'first' | 'last';

	/**
	 * Defines the mode of the component (used internally in buttongroups)
	 */
	mode?: 'checkbox' | 'radio';

	/**
     * Anchor props
	 * Rendered HTML element
	 */
	$as?: 'a' | 'button';
	target?: string;
    href?: string;

    /**
     * Button Group props
     * Internal property for managin the shapes of the elements within a buttongroup
     */
	parentTheme?: any;
	groupPosition?: any;
	buttongroupShape?: 'default' | 'pill' | 'round' | 'square' | 'first' | 'last';

    /** 
     * Resposive mode 
     */
	ellipsis?: boolean;

    /** 
     * Hide label (keep icons) 
     */
	hideLabel?: boolean;

    /** 
     * Change focus ring mode
     */
	focusInset?: boolean;

    /**
     * isSelected
     */
    isSelected?: boolean;

    /**
     * isLoading
     */
    isLoading?: boolean;

	/**
	 * onlyIcon
	 */
	onlyIcon?: boolean
}