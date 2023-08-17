import React, { Component } from 'react';
import { observer } from 'mobx-react';
import SessionTab from '../SessionTab/SessionTab';
import './TabMenuButton.scss';
import { Input, DropdownButton, List } from '../../../../../Components';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../../../../../Components/Contextmenu-next';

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

@observer
class TabMenuButton extends Component<any, any> {
  static contextType = EventsStoreContext;

  inputRef: React.RefObject<any>;
  labelRef: React.RefObject<any>;
  tabRef: React.RefObject<any>;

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
    if (this.props.allowEdit) {
      this.setState({ edit: true, open: false });
    }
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
          <span ref={this.labelRef} className="label" data-testid={`${testId}-input-label`}>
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
      this.handleInputBlur(this.inputRef?.current);
    }
    if (this.props.isReordering && open) {
      this.handleClose();
    }
  }

  componentWillReceiveProps = (nextProps) => {
    if (nextProps.isTabEditing === true) {
      this.handleEdit();
    }
  }

  render() {
    const {
      id,
      isActive,
      isDisabled,
      dropdownOptions,
      contextMenuOptions,
      onDropdownAction,
      popoverRef,
    } = this.props;
    const { open } = this.state;
    return (
      <SessionTab
        isActive={isActive}
        isDisabled={isDisabled}
        // @ts-ignore
        onClick={this.handleClick}
        isOpen={open}
        ref={this.tabRef}
        edit={this.state.edit}
      >
        <SessionTabRender tabId={id} isDisabled={isDisabled} onDropdownAction={onDropdownAction} dropdownOptions={dropdownOptions} contextMenuOptions={contextMenuOptions}>
          {this._renderInput()}

          {!dropdownOptions?.length ? (
            <span style={{ width: "14px", display: "block" }} />
          ) : (
            <div onClick={(e) => e.stopPropagation()} style={{ textAlign: "left" }}> {/* TODO: check if needed after integrating the context menu */}
              <DropdownButton
                tabIndex={isDisabled ? -1 : 0}
                disabled={isDisabled}
                icon="more_vert"
                aria-label="tab options"
                iconChevron={false}
                theme="minimal"
                styleListContainer={{}}
                size="compact"
                ignoreBoundary={true}
                onItemSelect={(item: any) => onDropdownAction(item, id)}
                items={dropdownOptions}
                popoverMountNode={popoverRef}
              />
            </div>
          )}
        </SessionTabRender>
      </SessionTab>
    );
  }
}

const SessionTabRender = (props) => {
  const { menuProps, onContextMenu } = useContextMenu({ onShow, onHide });

  function onShow() { }
  function onHide() { }

  return (
    <>
      <div
        onContextMenu={(props.isDisabled || !(props.contextMenuOptions?.length ?? props.dropdownOptions?.length)) ? undefined : onContextMenu}
        style={{ display: "flex", alignItems: "center" }}
      >
        {props.children}
      </div>
      <ContextMenu {...menuProps} closeOnClick>
        <ContextMenuItem>
          <List
            size={'compact' as any}
            // styleListContainer={{ width: '250px' }}
            styleListContainer={{ textAlign: "left" }}
            hideFocusRing
            items={props.contextMenuOptions ?? props.dropdownOptions}
            onItemSelect={(item: any) => { props.onDropdownAction(item, props.tabId) }}
          />
        </ContextMenuItem>
      </ContextMenu>
    </>
  );
}

export default TabMenuButton;
