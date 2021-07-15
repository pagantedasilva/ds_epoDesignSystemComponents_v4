import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { DocSkeleton as Skeleton, IPropTypes } from './SkeletonDoc';

export default {
	title: 'Experimental/Skeleton',
	component: Skeleton,
	argTypes: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = ({ height = '100px', width = '100px', ...rest }: IPropTypes) => {
	return <Skeleton {...rest} height={height} width={width} />;
};

export const Animated = (args: IPropTypes) => {
	return <Skeleton {...args} height="100px" width="100px" borderRadius="50%" animation />;
};

export const Shapes = ({ width = '200px', rows = 3, ...rest }: IPropTypes) => {
	return (
		<div style={{ display: 'flex', flexDirection: 'row', width: '350px', justifyContent: 'space-between' }}>
			<Skeleton height="100px" width="100px" {...rest} />
			<Skeleton height="100px" width="100px" borderRadius="50%" {...rest} />
			<Skeleton
				width="100px"
				{...rest}
				rows={rows}
				overrides={{
					Row: {
						style: {
							height: '2.2rem',
							marginBottom: '1.6rem',
						},
					},
				}}
			/>
		</div>
	);
};

export const Combinations = (args: IPropTypes) => {
	return (
		<>
			<div style={{ display: 'flex', justifyContent: 'space-between', width: '350px' }}>
				<Skeleton {...args} height="130px" width="130px" borderRadius="50%" animation />
				<Skeleton {...args} width="200px" rows={3} animation />
			</div>
			<div style={{ display: 'flex', justifyContent: 'space-between', width: '350px', marginTop: '20px' }}>
				<Skeleton {...args} height="130px" width="130px" animation />
				<Skeleton {...args} width="200px" rows={3} animation />
			</div>
		</>
	);
};
