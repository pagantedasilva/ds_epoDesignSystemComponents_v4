import React from 'react';
import { Skeleton as SkeletonUI } from 'baseui/skeleton';
import { ISkeletonProps } from './doc';

// export { ISkeletonProps } from './doc';

/*
export { Skeleton } from "baseui/skeleton";
/*/
export const Skeleton = (props: ISkeletonProps) => {
	const { backgroundColor, borderRadius, rowHeight, ...rest } = props;
	return (
		<SkeletonUI
			{...rest}
			overrides={{
				Root: {
					style: () => {
						return backgroundColor
							? {
									backgroundColor: backgroundColor ? backgroundColor : '#EEEEEE',
									borderRadius: borderRadius ? borderRadius : '2px',
							  }
							: {
									borderRadius: borderRadius ? borderRadius : '2px',
							  };
					},
				},
				Row: {
					style: {
						height: rowHeight ? rowHeight : '32px',
						marginBottom: '16px',
						borderRadius: borderRadius ? borderRadius : '2px',
					},
				},
			}}
		/>
	);
};
//*/
