import React from 'react';
import { render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { UploadDoc as Upload } from '../storybook/UploadDoc';
import { Feedback } from '../../Feedback';

const UploadComponent = (props: any) => {
	const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);

	const onUpload = () => {
		setIsUploadSuccessFull(true);
	};

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<Upload name="defaultUpload" onUpload={onUpload} accept="image/*" url="./upload.php" />
			<div style={{ paddingTop: '1.8rem' }}>
				{isUploadSuccessFull && (
					<Feedback text="" title="Success:" kind="positive">
						<div style={{ minWidth: '58.5rem' }}>Files uploaded</div>
					</Feedback>
				)}
			</div>
		</div>
	);
};

describe('Upload component', () => {
	test('is rendered', () => {
		const UploadWithTheme = wrappedWithTheme(<UploadComponent testId="epo-upload" />);

		render(<UploadWithTheme />);
		expect(screen.getByTestId('epo-upload')).toMatchSnapshot();
		// expect(screen.getByText('Table title')).toBeInTheDocument();
		// expect(screen.getByText('Cloud text')).toBeInTheDocument();
		// expect(screen.getByText('Downloads text')).toBeInTheDocument();
		// expect(screen.getByText('Desktop text')).toBeInTheDocument();
		// expect(screen.getByText('Tag 4')).toBeInTheDocument();
	});
});
