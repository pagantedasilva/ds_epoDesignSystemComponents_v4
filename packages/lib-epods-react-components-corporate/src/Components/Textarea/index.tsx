import { Textarea as BaseTextarea } from '@epo/epods-react-components/src/Components/Textarea';
import React from 'react';
import { useStyletron } from '../../Themes';
import { baseOverridenStyles, labelWrapperStyles } from './styles';
import { TextareaProps } from './types';

export const Textarea = React.forwardRef((props: TextareaProps, ref) => {
	const { children, error, disabled, ...rest } = props;
	const [css] = useStyletron();

	return <BaseTextarea {...rest} ref={ref} size="default"></BaseTextarea>;
});
