import React from 'react';
import { Button } from '../button';

export const PreviousButton = ({ ...props }) => {
	return (
		<Button theme="normal secondary" key={Date.now() + '-epssbp'} onClick={props.onClick}>
			{props.text ? props.text : 'Previous'}
		</Button>
	);
};

export const NextButton = ({ ...props }) => {
	return (
		<Button theme="large secondary" key={Date.now() + '-epssbn'} onClick={props.onClick}>
			{props.text ? props.text : 'Next'}
		</Button>
	);
};

export const FinishButton = ({ ...props }) => {
	return (
		<Button theme="normal tertiary" key={Date.now() + '-epssbf'} onClick={props.onClick}>
			{props.text ? props.text : 'Finish'}
		</Button>
	);
};
