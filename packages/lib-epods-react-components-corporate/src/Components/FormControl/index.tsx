import React from 'react';
import { FormControl as BaseFormControl } from '@epo/epods-react-components/src/Components/Form-control';
import { FormControlProps, CaptionProps } from './types';
import { useStyletron } from '../../Themes';
import { baseOverridenStyles, captionStyles, labelWrapperStyles } from './styles';
import { Tooltip as NeutralTooltip } from '@epo/epods-react-components/src/Components/Tooltip';
import { MIcon } from '@epo/epods-react-components/src/Components/Icon';

const Helper = (props: CaptionProps) => {
	const { caption, error } = props;
	const [css] = useStyletron();

	return (
		<div className={css({ ...captionStyles(props) })}>
			{error && <MIcon icon="error" size="var(--epods--font-size-c5)" />}
			{caption}
		</div>
	);
};

export const Label = props => {
	return <span {...props}></span>;
};

export const Tooltip = props => {
	//TODO: the icon with this color is almost non-visible
	//TODO: change for the corporate tooltip
	return (
		<NeutralTooltip content={props.children}>
			<MIcon icon="help" size="var(--epods--icon-x-small)" color="var(--epods--color-corporate-cool-grey-87)" />
		</NeutralTooltip>
	);
};

export const FormControl = React.forwardRef((props: FormControlProps, ref) => {
	const { children, label, caption, error, disabled, ...rest } = props;
	const [css] = useStyletron();

	return (
		<BaseFormControl
			{...rest}
			ref={ref}
			label={<div className={css(labelWrapperStyles)}>{label}</div>}
			caption={caption}
			overrides={{
				Label: {
					style: { ...baseOverridenStyles(props) },
				},
				Caption: {
					component: () => <Helper caption={caption} error={!!error} disabled={disabled} />,
				},
			}}
		>
			{children}
		</BaseFormControl>
	);
});
