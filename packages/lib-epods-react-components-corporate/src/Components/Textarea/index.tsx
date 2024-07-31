import { Textarea as BaseTextarea } from '@epo/epods-react-components/src/Components/Textarea';
import React from 'react';
import { useStyletron } from '../../Themes';
import { TextareaProps } from './types';

export const Textarea = React.forwardRef((props: TextareaProps, ref) => {
	const { children, resizable = true, ...rest } = props;

	return <BaseTextarea {...rest} ref={ref} resizable={resizable} size="default"></BaseTextarea>;
});
