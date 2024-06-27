import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { Close } from '@epo/epods-react-components/Icons/Close';

const RemoveClassConfirmation = ({ leadClass }: { leadClass?: any }) => {
	return (
		<RemoveClassWrapper>
			<Close className="text-danger" size="24px" />
			<Badge className="my-auto ml-xs" backgroundColor="var(--epods--color-white)">
				{leadClass}
			</Badge>
		</RemoveClassWrapper>
	);
};

const RemoveClassWrapper: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
});

export default RemoveClassConfirmation;
