// @ts-nocheck
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames/bind';
import { observer } from 'mobx-react';

// import { ContextMenu, ContextMenuTrigger, MenuItem } from 'react-contextmenu';
// import ContextMenuLabel from '../../ContextMenuLabel';

import SessionTab from '../SessionTab/SessionTab';
import RemoveSession from '../RemoveSession/RemoveSession';
import SessionEvents from '../SessionEvents';

import styles from './TabMenuButton.scss';
import { Input, Icon, DropdownButton } from '../../../../../Components';

export interface EventsStoreContextProps {
  smsEventsStore: any;
  smsEventsService: any;
  legacyUcsEventsStore: any;
}

const EventsStoreContext = React.createContext<EventsStoreContextProps>({
  smsEventsStore: {},
  smsEventsService: {},
  legacyUcsEventsStore: {},
} as EventsStoreContextProps);

const SESS_TITLE_MAX_LEN = 35;
const testId = 'session-tabs-menu';
const contextMenuStyleOverrides = { maxWidth: '30rem' };

@observer
class TabMenuButton extends Component {
  static contextType = EventsStoreContext;

  constructor(props) {
    super(props);
    this.state = {
      open: false,
      edit: false,
      name: props.name,
      savedName: props.name,
      loaded: false,
    };
    this.inputRef = React.createRef();
    this.labelRef = React.createRef();
    this.tabRef = React.createRef();
  }

  toggleOpen = () => {
    this.setState((prevState) => {
      prevState.open = !prevState.open;
      return prevState;
    });
  };

  handleClose = () => {
    this.setState({
      open: false,
    });
  };

  handleRemoveActiveSession = () => {
    this.handleClose();
    this.props.removeActiveSession();
  };

  handleCloneActiveSession = () => {
    this.handleClose();
    this.props.cloneActiveSession();
  };

  handleNameChange = (e) => {
    this.setState({ name: e.target.value });
  };

  handleInputBlur = (e) => {
    const prevTarget = e?.relatedTarget?.parentNode?.previousElementSibling;
    if (prevTarget !== this.inputRef.current) {
      this.setState({ edit: false });
    }
    if (this.state.name === '') {
      this.setState({ name: this.state.savedName });
    } else {
      this.props.editName(this.state.name, this.tabRef.current);
      this.setState({ savedName: this.state.name });
    }
  };

  handleInput = (e) => {
    if (e.key === 'Enter') {
      this.handleInputBlur(e);
    }
  };

  handleClick = (e) => {
    const { isActive, onClick } = this.props;
    if (
      isActive &&
      !this.state.edit &&
      e.target &&
      (e.target === this.labelRef.current || e.target === this.tabRef.current)
    ) {
      this.handleEdit();
    }
    onClick(e);
  };

  handleEdit = () => {
    this.setState({ edit: true, open: false });
  };

  handleMenuIsShown = () => {
    this.setState({ open: true });
  };

  handleMenuIsHidden = () => {
    this.setState({ loaded: false, open: false });
  };

  _renderInput() {
    const { edit, name } = this.state;
    const { id } = this.props;

    return (
      <div
        className={`tabName ${edit ? "edit" : ""}`}
        data-testid={`${testId}-input-container`}
      >
        {edit ? (
          <Input
            value={name}
            maxLength={SESS_TITLE_MAX_LEN}
            autoFocus={false}
            onChange={this.handleNameChange}
            clearable={true}
            inputRef={this.inputRef}
            onBlur={this.handleInputBlur}
            className={styles.input}
            onKeyDown={this.handleInput}
            id={`${testId}-input-${id}`}
            overrides={{
              ClearIcon: {
                style: {
                  display: 'flex',
                },
              },
            }}
          />
        ) : (
          <span ref={this.labelRef} className={styles.label} data-testid={`${testId}-input-label`}>
            {name}
          </span>
        )}
      </div>
    );
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    const { isActive, id, activeSessionId } = this.props;
    const { loaded, open, edit } = this.state;
    if (isActive && id === activeSessionId && !loaded && open) {
      this.setState({ loaded: true });
    }
    if (edit && prevState.edit !== edit && this.inputRef?.current) {
      this.inputRef.current.focus({ preventScroll: true });
    } else if (edit && !isActive && this.inputRef?.current) {
      this.handleInputBlur();
    }
    if (this.props.isReordering && open) {
      this.handleClose();
    }
  }

  render() {
    const {
      id,
      isActive,
      alignRight,
      navigateToDejavuFamily,
      sessionsCount,
      onRunATopUp,
      onEditATopUpSearchDate,
      aTopUpSearchDate,
    } = this.props;
    const { open, edit, loaded } = this.state;
    const contextMenuId = `sessionTab_${id}`;
    return (
      <SessionTab
        isActive={isActive}
        onClick={this.handleClick}
        isOpen={open}
        ref={this.tabRef}
        edit={this.state.edit}
      >
        {this._renderInput()}

        {
          <>
            {/* <ContextMenuTrigger
              id={contextMenuId}
              holdToDisplay={0}
              attributes={{
                onMouseDown: (e) => {
                  e.clientX = this.tabRef.current.getBoundingClientRect().right - 18;
                  e.clientY = 42;
                },
              }}
            >
              {edit ? (
                <span />
              ) : ( */}
            {/*  <Icon
                  icon="more_vert"
                  className={`infoIcon ${isActive ? "active" : ""}`}
                /> */}
            {edit ? (
              <span />
            ) : (
              <div onClick={(e) => e.stopPropagation()} style={{ textAlign: "left" }}> {/* TODO: check if needed after integrating the context menu */}
                <DropdownButton
                  icon="more_vert"
                  aria-label="tab options"
                  iconChevron={false}
                  theme="minimal"
                  size="compact"
                  onItemSelect={(item: any) => console.log('selected item', item)}
                  items={[{ label: 'Item one' }, { label: 'Item two' }, { label: 'Item three' }, { label: 'Item four' }]}
                />
              </div>
            )}
            {/* )}
            </ContextMenuTrigger> */}

            {/* <ContextMenu
              id={contextMenuId}
              onShow={this.handleMenuIsShown}
              onHide={this.handleMenuIsHidden}
              className={testId}
              style={contextMenuStyleOverrides}
            >
              <SessionEvents
                events={this.context.legacyUcsEventsStore.sessionSearchEvents}
                id={id}
                loaded={loaded}
                navigateToDejavuFamily={navigateToDejavuFamily}
                alignRight={alignRight}
                isActive={isActive}
              />
              {!!onRunATopUp && (
                <MenuItem
                  onClick={() => onRunATopUp({ isRunFromSession: true })}
                  attributes={{ 'data-testid': `${testId}-item-run-top-up` }}
                >
                  <ContextMenuLabel>Run ATopUp</ContextMenuLabel>
                </MenuItem>
              )}

              {!!onRunATopUp && (
                <MenuItem
                  disabled={!onEditATopUpSearchDate}
                  onClick={() => onEditATopUpSearchDate()}
                  attributes={{ 'data-testid': `${testId}-item-edit-top-up` }}
                >
                  <ContextMenuLabel>Search Date [{aTopUpSearchDate || 'Not Set'}]</ContextMenuLabel>
                </MenuItem>
              )}

              <MenuItem divider={true} />
              <MenuItem
                onClick={this.handleCloneActiveSession}
                attributes={{ 'data-testid': `${testId}-item-clone` }}
              >
                <ContextMenuLabel icon="content_copy">
                  <span>Clone</span>
                </ContextMenuLabel>
              </MenuItem>
              <MenuItem
                onClick={this.handleEdit}
                attributes={{ 'data-testid': `${testId}-item-rename` }}
              >
                <ContextMenuLabel icon="mode_edit">
                  <span>Rename</span>
                </ContextMenuLabel>
              </MenuItem>
              <RemoveSession
                removeActiveSession={this.handleRemoveActiveSession}
                sessionsCount={sessionsCount}
              />
            </ContextMenu> */}
          </>
        }
      </SessionTab>
    );
  }
}

TabMenuButton.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  template: PropTypes.object,
  onRunATopUp: PropTypes.func,
  onEditATopUpSearchDate: PropTypes.func,
  aTopUpSearchDate: PropTypes.string,
  isActive: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
  editName: PropTypes.func.isRequired,
  removeActiveSession: PropTypes.func.isRequired,
  cloneActiveSession: PropTypes.func.isRequired,
  alignRight: PropTypes.bool.isRequired,
  sessionsCount: PropTypes.number,
  navigateToDejavuFamily: PropTypes.func.isRequired,
  activeSessionId: PropTypes.number.isRequired,
  isReordering: PropTypes.bool.isRequired,
};

export default TabMenuButton;
