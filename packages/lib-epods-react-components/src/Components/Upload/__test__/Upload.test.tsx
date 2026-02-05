import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Feedback } from '../../Feedback';
import { FileUpload } from '../../Upload';
import { View } from '../view';

const UploadComponent = (props: any) => {
  const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);

  const onUpload = () => {
    setIsUploadSuccessFull(true);
  };

  const myRefBasic: any = React.createRef();

  return (
    <div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
      <FileUpload
        ref={myRefBasic}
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
      <button data-testid="delete-all" onClick={() => myRefBasic.current.clear()}>
        Delete all
      </button>
    </div>
  );
};

describe('Upload component', () => {
  const testId = 'epo-upload';
  const UploadWithThemeDefault = wrappedWithTheme(<UploadComponent testId={testId} />);

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test.skip('has no a11y errors', async () => {
    const { container } = render(<UploadWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test.skip('is rendered', () => {
    render(<UploadWithThemeDefault />);
    expect(screen.getByTestId('epo-upload')).toMatchSnapshot();
    expect(screen.getByText('Drag and drop files here to upload')).toBeInTheDocument();
  });

  test('chooselabel', () => {
    render(<FileUpload chooseLabel="custom-label" name="defaultUpload" accept="image/*" url="./upload.php" />);
    expect(screen.getByText('custom-label')).toBeInTheDocument();
  });

  test('mode basic', () => {
    const { getByTestId } = render(
      <FileUpload
        name="defaultUpload"
        accept="image/*"
        url="./upload.php"
        multiple={false}
        date-testid="epo-upload"
        mode="basic"
      />
    );

    expect(getByTestId('epo-upload')).toHaveAttribute('mode', 'basic');
  });

  test('upload list Delete All button is pressed', () => {
    const onTemplateClear = jest.fn();

    const UploadWithTheme = wrappedWithTheme(<UploadComponent testId={`${testId}-clear`} onClear={onTemplateClear} />);
    render(<UploadWithTheme />);

    expect(screen.getByTestId('epo-upload-clear')).toMatchSnapshot();
    expect(screen.getByText('Drag and drop files here')).toBeInTheDocument();
    const btn = screen.getByTestId('delete-all');
    fireEvent.click(btn);
  });
});

describe('View (Upload) component', () => {
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('with properties defined', () => {
    const ViewDefault = wrappedWithTheme(
      <View
        testId="id-test"
        chooseLabel="Choose Here"
        mode="basic"
        uploadOptions={{
          label: 'uploadOptionsLabel',
          icon: 'Warning',
          iconOnly: false,
          className: 'uploadOptionsClass',
          style: undefined,
        }}
        cancelOptions={{
          label: 'cancelOptionsLabel',
          icon: 'Warning',
          iconOnly: false,
          className: 'cancelOptionsClass',
          style: undefined,
        }}
      ></View>
    );

    const { container } = render(<ViewDefault />);
    expect(container.querySelector("div[data-testid='id-test'][mode='basic']")).toBeInTheDocument();
  });

  test('with properties as undefined', () => {
    const ViewDefault = wrappedWithTheme(<View></View>);
    const { container } = render(<ViewDefault />);
    expect(container.querySelector("div[data-testid='epo-upload']")).toBeInTheDocument();
  });
});
