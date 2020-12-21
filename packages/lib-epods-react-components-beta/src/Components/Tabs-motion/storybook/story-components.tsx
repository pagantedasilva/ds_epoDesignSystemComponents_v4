import React from 'react';
import { Tabs } from '../';

export const Demo = () => {
	return (
		<div style={{ width: '100%', marginLeft: '0px' }}>
			<Tabs
				items={[
					{
						content: 'Content Tab Link 000',
						value: '0',
						title: 'Tab Link 0 Long text',
						allowed: true,
					},
					{
						content: 'Content Tab Link 001',
						value: '1',
						title: 'Tab Link 1',
						allowed: true,
					},
					{
						content: 'Content Tab Link 002',
						value: '2',
						title: 'Tab Link 2',
						allowed: true,
					},
					{
						content: 'Content Tab Link 003',
						value: '3',
						title: 'Tab Link 3',
						allowed: true,
					},
					{
						content: 'Content Tab Link 004',
						value: '4',
						title: 'Tab Link 4',
						allowed: true,
					},
				]}
				//TODO: review this to remove lint comment
				// eslint-disable-next-line react/no-children-prop
				children={undefined}
			></Tabs>
		</div>
	);
};
