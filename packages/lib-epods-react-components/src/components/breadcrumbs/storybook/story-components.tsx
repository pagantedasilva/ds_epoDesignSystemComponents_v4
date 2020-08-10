import React, { useState, useEffect } from 'react';
import { Breadcrumbs } from '../';
import { Link } from '../../link';
import { Panel } from '../../panel';

export const Demo = () => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<Breadcrumbs>
				<Link url="#parent">Home</Link>
				<Link url="#parent">Parent</Link>
				<span>Current</span>
			</Breadcrumbs>
		</div>
	);
};
