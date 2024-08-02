import React from 'react';
import { Link } from '../../../../Link';
import { useStyletron } from '../../../../../Themes';
import { Button } from '../../../../Button';

const linkTestId = 'add-new-session';

export const NewTab = (props: any) => {
  const [css] = useStyletron();

  const handleCreateSession = (template = null) => {
    const { createTab, allowCreate } = props;
    if (allowCreate) {
      createTab(template);
    }
  };

  return (
    <div
      className={css({
        position: 'relative',
        userSelect: 'none',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
      })}
      data-testid={`${linkTestId}-link-container`}
    >
      <Button
        theme="tertiary-phantom"
        data-testid={`${linkTestId}-link`}
        onClick={(e) => handleCreateSession()}
        iconBefore="add"
      >
        New tab
      </Button>
    </div>
  );
};
