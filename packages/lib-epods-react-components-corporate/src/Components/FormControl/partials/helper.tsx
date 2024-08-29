import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import React from 'react';
import { useStyletron } from '../../../Themes';
import { captionStyles } from '../styles';
import { CaptionProps } from '../types';

export const Helper = (props: CaptionProps) => {
  const { caption, error } = props;
  const [css] = useStyletron();

  return (
    <div className={css({ ...captionStyles(props) })}>
      {error && <MIcon icon="error" size="var(--epods--font-size-c5)" />}
      {caption}
    </div>
  );
};
