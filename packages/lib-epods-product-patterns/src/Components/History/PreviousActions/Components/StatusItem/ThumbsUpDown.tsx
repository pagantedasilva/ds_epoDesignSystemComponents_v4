import React from 'react';
import { styled, StyletronComponent } from 'styletron-react';

import { ThumbDown } from '@epo/epods-react-components/../Icons/ThumbDown';
import { ThumbUp } from '@epo/epods-react-components/../Icons/ThumbUp';

const ThumbsUpDown = ({ isUp, dataQa }: { isUp?: boolean; dataQa?: string }) => (
	<>
		{isUp ? (
			<ThumbUp data-qa={dataQa} style={{ color: 'var(--epods--color-green-800)' }} />
		) : (
			<ThumbDown data-qa={dataQa} style={{ color: 'var(--epods--color-red-900)' }} />
		)}
	</>
);

export default ThumbsUpDown;
