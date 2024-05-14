export type CalendarBadgeProps = {
	children?: React.ReactNode;
	overrides?: {
		style?: object,
	}
} & React.ComponentPropsWithRef<'div'>;