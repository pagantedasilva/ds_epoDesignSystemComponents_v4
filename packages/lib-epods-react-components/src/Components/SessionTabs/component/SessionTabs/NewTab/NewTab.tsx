import React from 'react';
import { Link } from '../../../../Link';
import { useStyletron } from '../../../../../Themes';

const linkTestId = 'add-new-session';

const NewTab = (props: any) => {
  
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
        position: "relative",
        top: "6px",
        marginLeft: "var(--epods--space-inset-l)",
        marginRight: "var(--epods--space-inset-l)",
        userSelect: "none"
      })}
      data-testid={`${linkTestId}-link-container`}
    >
      <Link
        title="Add new session"
        data-testid={`${linkTestId}-link`}
        // @ts-ignore
        tabindex="0"
        role="button"
        onKeyPress={e => {
          if (e.key === "Enter") {
            handleCreateSession();
          }
        }}
      >
        <span onClick={() => { handleCreateSession() }}>+ New session</span>
      </Link>
    </div>
  );
}

export default NewTab;
