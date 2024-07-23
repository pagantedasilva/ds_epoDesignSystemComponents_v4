import {
	PanelProps as BasePanelProps,
	StatefulPanelProps as BaseStatefulPanelProps,
} from '@epo/epods-react-components/src/Components/Panel';

export type PanelProps = BasePanelProps;

export type StatefulPanelProps = BaseStatefulPanelProps;

/**
 * Props for the ShowMorePanel component.
 */
export type ShowMorePanelProps = {
	/**
	 * The text content to be displayed in the panel.
	 */
	text: string;
	/**
	 * The maximum number of characters to display before the text is truncated.
	 */
	maxChars: number;
	/**
	 * The number of additional characters to show when the "More" action is triggered.
	 * This is optional and defaults to 0 if not provided.
	 */
	extraChars?: number;
	/**
	 * Additional styles to be applied to the text.
	 * This can include CSS properties as an object.
	 * It is optional and defaults to an empty object if not provided.
	 */
	textStyles?: any;
	/**
	 * Indicates whether the "More" / "Less" toggle should be rendered as a button.
	 * If true, it renders the toggle as a button element for better accessibility.
	 * This is optional and defaults to false if not provided.
	 */
	isButton?: boolean;
};
