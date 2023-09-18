import * as React from 'react';
import FeedbackError from '../../Icons/FeedbackError';

export const AppCard = (props: { project: string }) => {
	const { project } = props;
	return (
		<section>
			<FeedbackError></FeedbackError>
			<p>{project}</p>
		</section>
	);
};
