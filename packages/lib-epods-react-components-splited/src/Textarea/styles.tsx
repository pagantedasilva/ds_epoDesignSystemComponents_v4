/* eslint-disable @typescript-eslint/no-unused-vars */
export const textareaBaseStyle = (_props: any, isFocused: boolean) => {
	return {
		borderWidth: '1px',
		borderBottomColor: '#CBD0D6',
		borderTopColor: '#CBD0D6',
		borderRightColor: '#CBD0D6',
		borderLeftColor: '#CBD0D6',
		':hover': {
			borderColor: '#404955', // TODO: New color , waiting for variables definition
		},
	};
};

export const textareaBaseFontStyle = () => {
	return {
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
		fontWeight: 'normal' as 'normal',
		lineHeight: 'var(--epods--line-height-p)',
		color: 'var(--epods--color-progress-steps)',
	};
};


export const InputEpoCustoms = ($isFocused, $error, $positive, props) => {

	const focusCtrl = $isFocused ? InputContainerFocused($isFocused) : {};
	const errorCtrl = $error ? InputContainerError($error) : {};
	const positiveCtrl = $positive ? InputContainerPositive($positive) : {};
	const readonlyCtrl = props.readonly ? TextReadonlyStyles : {};
	const disabledCtrl = props.disabled ? TextDisabledStyles : {};
	const resizable = props.resizable ? InputContainerResizable : {}

	return {
		...focusCtrl,
		...errorCtrl,
		...positiveCtrl,
		...readonlyCtrl,
		...disabledCtrl, 
		...resizable,
	}
};


const InputContainerFocused = ($isFocused) => {
	return {
		boxShadow: $isFocused ? '0 0 0 2px var(--epods--color-focus)' : 'none',
		borderBottomColor: '#CBD0D6',
		borderTopColor: '#CBD0D6',
		borderRightColor: '#CBD0D6',
		borderLeftColor: '#CBD0D6',
	}
}

const InputContainerError = ($error) => {
	return {
		borderColor: $error ? 'var(--epods--color-deeporange-700)' : '#CBD0D6',
		backgroundColor: $error ? 'var(--epods--color-deeporange-50)' : 'white',		
	}
}

const InputContainerPositive = ($positive) => {
	return {
		borderColor: $positive ? 'var(--epods--color-lightgreen-700)' : '#CBD0D6',
		backgroundColor: $positive ? 'var(--epods--color-lightgreen-50)' : 'white',		
	}
}

export const TextReadonlyStyles = {
	backgroundColor: '#F3F5F7',
	':hover': {
		backgroundColor: '#F3F5F7',
	},
};

export const TextDisabledStyles = {
	borderBottomColor: '#CBD0D6',
	borderTopColor: '#CBD0D6',
	borderRightColor: '#CBD0D6',
	borderLeftColor: '#CBD0D6',
	borderWidth: '1px',
	backgroundColor: '#fff',
	':hover': {
		backgroundColor: '#fff',
	},
};

export const InputContainerResizable = {
	maxWidth: '100%',
	width: 'min-content',
};
