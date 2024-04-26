import React from 'react';
import { OpenInNew } from '../../../../../lib-epods-react-components/src/Icons/OpenInNew';
import { Button } from '..';

export default {
	title: 'Basics/Button/Variants/Link',
	component: Button,
	args: {
		story: "dev" // STORYBOOK :: SEARCH AND REPLACE
	},
};

export const Link = () => {
	return (
		<>
			<div className="mb-m">
				<Button $as="a"
					target="_blank"
					href={'#'}
					iconBefore="open_in_new"
					className="mr-s">
					Primary link
				</Button>
				<Button $as="a"
					target="_blank"
					href={'#'}
					theme="secondary" iconBefore="open_in_new"
					className="mr-s">
					Secondary link
				</Button>
				<Button $as="a"
					target="_blank"
					href={'#'}
					theme="tertiary" iconBefore="open_in_new"
					className="mr-s">
					Tertiary link
				</Button>
			</div>
		</>
	);
};
