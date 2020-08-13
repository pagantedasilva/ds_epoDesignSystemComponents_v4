import React, { useState, useEffect } from 'react';
import { Drawer } from '../';
import { Button } from '../../button';

export const DemoDrawer = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)} />

            <Drawer
                anchor={'right'}
                title={'Drawer'}
                isOpen={isOpen}
                onClose={() => {setIsOpen(false)}}
            >
            <p>
                Content
            </p>
        </Drawer>
		</>
	);
};