import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { FileUpload } from '../../Upload';
import { Feedback } from '../../Feedback';
import { View } from '../view';



const UploadComponent = (props: any) => {
	const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);

	const onUpload = () => {
		setIsUploadSuccessFull(true);
	};
	const myRef: any = React.createRef();

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
			<FileUpload
				ref={myRef}
				testId={props.testId}
				name="defaultUpload"
				onUpload={onUpload}
				accept="image/*"
				url="./upload.php"
			/>
			<div style={{ paddingTop: '18px' }}>
				{isUploadSuccessFull && (
					<Feedback text="" title="Success:" kind="positive">
						<div style={{ minWidth: '585px' }}>Files uploaded</div>
					</Feedback>
				)}
			</div>
			<button data-testid="delete-all" onClick={() => myRef.current.clear()}>Delete all</button>
		</div>
	);
};

describe('Upload component', () => {
	const testId = 'epo-upload';
	const UploadWithThemeDefault = wrappedWithTheme(<UploadComponent testId={testId} />);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<UploadWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		render(<UploadWithThemeDefault />);
		expect(screen.getByTestId('epo-upload')).toMatchSnapshot();
		expect(screen.getByText('Drag and drop files here to upload')).toBeInTheDocument();
	});

	test('upload list Delete All button is pressed', () => {
		const onTemplateClear = jest.fn();

		const UploadWithTheme = wrappedWithTheme(
			<UploadComponent testId={`${testId}-clear`} onClear={onTemplateClear} />,
		);
		render(<UploadWithTheme />);

		expect(screen.getByTestId('epo-upload-clear')).toMatchSnapshot();
		expect(screen.getByText('Drag and drop files here to upload')).toBeInTheDocument();
		const btn = screen.getByTestId('delete-all');
		fireEvent.click(btn);
	});
});



describe('View component', () => {

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('with testID defined', () => {
		const ViewDefault = wrappedWithTheme(<View testId={undefined}></View>);

		render(<ViewDefault />);
	});

	test('with testID undefined', () => {
		const ViewDefault = wrappedWithTheme(<View testId="test1"></View>);

		render(<ViewDefault />);
	});

	test('with chooseLabel and mode', () => {
		const ViewDefault = wrappedWithTheme(<View chooseLabel='Choose Here' mode='basic'></View>);

		render(<ViewDefault />);
	});

	test('with chooseLabel', () => {
		const ViewDefault = wrappedWithTheme(<View chooseLabel='Choose Here'></View>);

		render(<ViewDefault />);
	});

	test('with mode', () => {
		const ViewDefault = wrappedWithTheme(<View mode='basic'></View >);

		render(<ViewDefault />);
	});


	test('with uploadOptions', () => {
		const ViewDefault = wrappedWithTheme(<View uploadOptions={{ label: "uploadOptionsLabel", icon: "Warning", iconOnly: false, className: "uploadOptionsClass", style: undefined }}></View>);

		render(<ViewDefault />);
	});

	test('with cancelOptions', () => {
		const ViewDefault = wrappedWithTheme(<View cancelOptions={{ label: "cancelOptionsLabel", icon: "Warning", iconOnly: false, className: "cancelOptionsClass", style: undefined }}></View >);

		render(<ViewDefault />);
	});
});
