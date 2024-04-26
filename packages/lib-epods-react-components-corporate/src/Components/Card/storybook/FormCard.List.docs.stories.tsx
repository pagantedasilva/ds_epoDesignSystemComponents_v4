import React from 'react';

import { FormCard, FormCardHeader, FormCardItemLabel, FormCardItemValue, FormCardList } from '../FormCard';
import { Toggle } from '@epo/epods-react-components/src/Components/Toggle';

export default {
	title: 'Information/FormCard',
	component: FormCard,
	argTypes: {},
};

export const List = () => {
	return (
		<FormCard mode="list">
			<FormCardHeader headerIcon="home" headerCardNumber={1} mode="list">First card</FormCardHeader>
			asdfsadfsdf
		</FormCard>
	);
};

