import React, { useState } from 'react';
import { Button, Dialog, Input } from 'index';

import '@epo/css-framework-alpha/lib/index.min.css';

const SearchInput = () => {
	const [input, setInput] = useState();
	const [isOpenDialog, setIsOpenDialog] = useState(false);

	return (
		<>
			<div className="epo-flex">
				<div>
					<Input
						value={input}
						onChange={(e: any) => setInput(e.target.value)}
						placeholder="Search place holder"
						clearable
					/>
				</div>
				<div>
					<Button noMargin iconBefore="search" onClick={() => setIsOpenDialog(true)}></Button>
				</div>
			</div>
			<Dialog
				onCancelButton={() => setIsOpenDialog(false)}
				isOpen={isOpenDialog}
				header="Searching..."
				onPrimaryButton={() => setIsOpenDialog(false)}
			>
				<div className="epo-grid epo-flex-flow-column">
					<div className="epo-flex epo-col">Serch data </div>
					<div className="epo-flex epo-col">{input}</div>
				</div>
			</Dialog>
		</>
	);
};

export default SearchInput;
