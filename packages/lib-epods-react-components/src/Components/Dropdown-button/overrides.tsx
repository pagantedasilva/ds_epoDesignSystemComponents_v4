import React from 'react';
import { RenderChildComponents } from '../List/overrides';
import { IDummyProps } from './types';

export const overrides = (props: IDummyProps, close?: () => void | undefined) => {
	const { styleListContainer = {} } = props;

	return {
		List: {
			style: {
				...styleListContainer,
			},
		},
		Option: {
			props: {
				getChildMenu: (item: any) => {
					return item.subList ? (
						<RenderChildComponents
							styleListContainer={styleListContainer}
							close={close}
							size={props.size}
							onItemSelect={props.onItemSelect}
							items={item.subList}
						/>
					) : null;
				},
			},
		},
	};
};
