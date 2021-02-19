import { Radio } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {	
	/**
	 * 
	 */
	children?: React.ReactNode;
	/**
	 * 
	 */
	description?: string;
	/**
	 * 
	 */
	disabled?: boolean;
	/**
	 * 
	 */
	onMouseDown?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * 
	 */
	onMouseUp?: React.MouseEventHandler<HTMLInputElement>;
	/**
	 * 
	 */
	value?: string;
	/**
	 * 
	 */
	className?: string;
	/**
	 * 
	 */
	'aria-attr'?: string;
	/**
	 * 
	 */
	'data-attr'?: string;
}

export const DocRadio: FC<IPropTypes> = (props) => {
    return (
        <Radio {...props} />
    )
}

export default React.memo(Radio);