import React, { useState, useEffect } from 'react';
import { Dialog } from '../..';
import { Button } from '../../../Button';

export const DemoDialog = () => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<>
			<Button onClick={() => setIsOpen(true)} />
			<Dialog isOpen={isOpen} header="Dialog Header" onClose={() => setIsOpen(false)}>
				<p>
					In the above code sample, clicking the button invokes a handler function that is passed into the
					child Color Form component via props from the parent Color component. This function then triggers
					the parent component to add the new color to the state, and triggers a re-render via the setState
					function.
				</p>
			</Dialog>
		</>
	);
};
