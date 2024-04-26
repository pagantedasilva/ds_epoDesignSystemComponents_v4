import React from 'react';

import { FormCard, FormCardHeader, FormCardItemLabel, FormCardItemValue, FormCardList } from '../FormCard';

export default {
	title: 'Information/FormCard',
	component: FormCard,
	argTypes: {},
};

export const _Playground = () => {
	return (
		<>
		<FormCard headerIcon="home" headerCardNumber={1} headerCard="First card" className="mb-m">
			<FormCardList>
				<FormCardItemLabel>Item 01</FormCardItemLabel>
				<FormCardItemValue>Form Card Item Value</FormCardItemValue>
				<FormCardItemLabel>Form Card Item Label 01</FormCardItemLabel>
				<FormCardItemValue>Form Card Item Value</FormCardItemValue>
			</FormCardList>
		</FormCard>
		<FormCard mode="list" headerIcon="home" headerCardNumber={1} headerCard="First card">
			asdfsadfsdf
		</FormCard>
		</>
	);
};

