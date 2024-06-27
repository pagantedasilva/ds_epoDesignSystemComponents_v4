import { styled, StyletronComponent } from 'styletron-react';
import React from 'react';

import { Badge } from '@epo/epods-react-components/lib/Components/Badge';
import { Check } from '@epo/epods-react-components/lib/Icons/Check';

const ConfirmClass = ({ leadClass }: { leadClass?: any }) => {
	return (
		<ConfirmClassWrapper>
			<Check className="icon-medium text-success" size="24px" />
			<Badge className="my-auto ml-xs" backgroundColor="var(--epods--color-white)">
				{leadClass}
			</Badge>
		</ConfirmClassWrapper>
	);
};

const ConfirmClassWrapper: StyletronComponent<any, any> = styled('div', {
	display: 'flex',
});

export default ConfirmClass;
