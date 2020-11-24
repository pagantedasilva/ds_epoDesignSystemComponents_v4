import React from 'react';
import { FileUpload } from '../';

export const Demo = () => {
	return (
		<div>
            <div className="card">
                <h5>Advanced</h5>
                <FileUpload name="demo[]" url="./upload.php" accept="image/*" maxFileSize={1000000} />
            </div>
        </div>
	);
};
