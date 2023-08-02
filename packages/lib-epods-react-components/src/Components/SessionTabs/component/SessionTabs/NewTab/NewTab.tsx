// @ts-nocheck
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';
import { Link } from '../../../../Link';
import { useStyletron } from '../../../../../Themes';

const linkTestId = 'add-new-session';

const NewTabRender = (props: any) => {
  const [css] = useStyletron();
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
        title={props.titleCreate}
        data-testid={`${linkTestId}-link`}
        tabindex="0"
        role="button"
        onKeyPress={e => {
          if (e.key === "Enter") {
            props.handleCreateSession();
          }
        }}
      >
        <span onClick={() => { props.handleCreateSession() }}>+ New session</span>
      </Link>
    </div>
  );
}

@observer
class NewTab extends Component {
  handleCreateSession = (template) => {
    const { createTab, isNewSessionAllowed } = this.props;
    if (isNewSessionAllowed) {
      createTab(template);
    }
  };

  handleChangeDefaultSessionType = (template) => {
    this.props.changeDefaultSessionTemplate(template.id).then(() => {
      this.handleCreateSession(template);
    });
  };

  render() {
    const titleCreate = "Add new session";
    const totalLength = 0; //templates.user.length + templates.system.length;
    return (
      <NewTabRender totalLength={totalLength} titleCreate={titleCreate} handleCreateSession={this.handleCreateSession} />
    );
  }
}

NewTab.propTypes = {
  createTab: PropTypes.func,
  changeDefaultSessionTemplate: PropTypes.func,
  getShortcutCombination: PropTypes.func,
  isNewSessionAllowed: PropTypes.bool,
};

export default NewTab;
