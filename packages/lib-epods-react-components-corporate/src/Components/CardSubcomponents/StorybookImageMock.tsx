import React from 'react';
import { InsertPhotoOutline } from '@epo/epods-react-components/lib/Icons/InsertPhotoOutline';
import { useStyletron } from '../../Themes';

type MockImageProps = {
  children?: React.ReactNode;
} & React.ComponentProps<'div'>;

const fakeImageStyles = {
  height: '216px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#E9EEF1',
};

export const StorybookImageMock = (props: MockImageProps) => {
  const { children, className = '', ...rest } = props;
  const [css] = useStyletron();

  return (
    <div className={`${css({ ...fakeImageStyles })} ${className}`} {...rest}>
      <InsertPhotoOutline className={css({ maxHeight: '100%', maxWidth: '100%' })} color="#BABEC1" size="180px" />
      {children}
    </div>
  );
};
