import React, { useEffect, useState } from 'react';
import { withPermissions  } from '../../Utilities/hoc/withPermissions';
import { View } from './view';
import { ISmartProps } from './types';
import { IItem } from '../Sidebar/types';
import { useWindowSize } from '../../Utilities/utils/hooks/hooks';

export const EpoShell = (props: ISmartProps) => {
	const [width] = useWindowSize();
	const [combineDrawerItems, setCombineDrawerItems] = useState<IItem[] | undefined>([]);

	useEffect(() => {
		if (width <= 1279 && props.menuItems && props.headerDrawerItems) {
			setCombineDrawerItems([
				...props.headerDrawerItems,
				...[
					{
						itemsGroup: props.menuItems,
					},
				],
			]);
		}
	}, [props.headerDrawerItems, props.menuItems, width]);

	return <View {...props} combineDrawerItems={combineDrawerItems} />;
};

export const Shell = withPermissions(EpoShell);
