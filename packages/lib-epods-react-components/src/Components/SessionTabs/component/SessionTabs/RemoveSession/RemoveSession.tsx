// @ts-nocheck
import React, { Component } from 'react';
import { Confirm, ContextMenuLabel } from '@epo/web-common';
import styles from './RemoveSession.scss';
import PropTypes from 'prop-types';
// import { MenuItem } from 'react-contextmenu';

class RemoveSession extends Component {
  constructor(props) {
    super(props);
    this.state = {
      removeConfirm: false,
    };
  }

  handleRemove = () => {
    if (!this.state.removeConfirm) {
      this.showConfirm();
    }
  };

  showConfirm = () => {
    this.setState({ removeConfirm: true });
  };

  hideConfirm = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    this.setState({ removeConfirm: false });
  };

  removeSession = () => {
    this.hideConfirm();
    this.props.removeActiveSession();
  };

  render() {
    return (
      <></>
      // <MenuItem
      //   onClick={this.handleRemove}
      //   disabled={this.props.sessionsCount === 1}
      //   attributes={{ 'data-testid': 'session-tabs-menu-item-delete' }}
      // >
      //   <ContextMenuLabel icon="delete">
      //     <span>Delete</span>
      //   </ContextMenuLabel>
      //   {this.state.removeConfirm ? (
      //     <Confirm
      //       title="Delete"
      //       okLabel="Yes"
      //       cancelLabel="No"
      //       onOk={this.removeSession}
      //       onCancel={this.hideConfirm}
      //     >
      //       <div>Deleted sessions cannot be recovered, do you want to proceed?</div>
      //       <div />
      //     </Confirm>
      //   ) : null}
      // </MenuItem>
    );
  }
}

export default RemoveSession;

RemoveSession.propTypes = {
  removeActiveSession: PropTypes.func,
  sessionsCount: PropTypes.number,
};
