import React from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../../../../Button';
import { NewTabProps } from 'src/Components/TabsAdvanced/types';

const linkTestId = 'add-new-session';

export const NewTab: React.FC<NewTabProps> = (props) => {
  const [css] = useStyletron();

  const handleCreateSession = () => {
    const { createTab, allowCreate } = props;
    if (allowCreate) {
      createTab();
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
        onClick={() => handleCreateSession()}
        iconBefore="add"
      >
        New tab
      </Button>
    </div>
  );
};
