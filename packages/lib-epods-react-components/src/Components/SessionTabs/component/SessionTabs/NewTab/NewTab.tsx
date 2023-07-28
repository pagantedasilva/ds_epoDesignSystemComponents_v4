// @ts-nocheck
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import { Link } from '../../../../Link';
// import { MenuItem } from 'react-contextmenu';
import { StatefulPopover as Popover } from '../../../../Popover';

import { useStyletron } from '../../../../../Themes';

// import SessionTemplatesStore from 'modules/SessionTemplates/stores/SessionTemplatesStore';
import ContextMenuLabel from '../../ContextMenuLabel';

// const rootCss = css`
//   position: relative;
//   top: 6px;
//   margin-left: var(--epods--space-inset-l);
//   margin-right: var(--epods--space-inset-l);
//   user-select: none;
// `;

// const linkCss = css`
//   font-family: inherit;
//   font-size: var(--epods--font-size-p);
//   &:hover {
//     color: var(--epods--color-blue-800);
//   }
// `;

// const dividerCss = css`
//   width: 100%;
//   border: 0;
//   border-bottom: 1px solid rgba(0, 0, 0, 0.15);

//   &:hover {
//     cursor: unset;
//   }
// `;

// const hiddenDividerCss = css`
//   ${dividerCss};
//   border: 0;
// `;

// const tabContentCss = css`
//   .header + .react-contextmenu-item {
//     font-size: var(--epods--font-size-h5);
//     font-weight: bold;
//     background-color: transparent !important;
//     margin-top: 0;

//     &:hover {
//       border-color: transparent;
//     }
//   }

//   .react-contextmenu-item {
//     background: transparent;
//     border: 1px solid transparent;
//     font-size: var(--epods--font-size-p);
//     margin-top: 0.5rem;
//     &:hover {
//       border-color: var(--epods--color-grey-950);
//       border-radius: 3px;
//     }
//   }
// `;

const popoverCss = {
  zIndex: 100,
  maxWidth: '300px',
  color: 'var(--epods--color-grey-950)',
};

const popoverOverrides = (totalLength) => ({
  Inner: {
    style: popoverCss,
  },
  Body: {
    style: {
      ...popoverCss,
      maxHeight: '500px',
      overflowY: totalLength > 8 ? 'auto' : 'unset',
    },
  },
});

const testIdPrefix = 'session-list-template';

// const TabMenuItem = observer(({ template, handleChangeDefaultSessionType }) => {
//   return (
//     <MenuItem
//       title={template.name}
//       key={`${template.id}-${template.shortName}`}
//       onClick={() => {
//         handleChangeDefaultSessionType(template);
//       }}
//       attributes={{ 'data-testid': `${testIdPrefix}-menu-item` }}
//     >
//       <ContextMenuLabel>
//         <span data-testid={`${testIdPrefix}-name`}>{template.shortName || template.name}</span>
//       </ContextMenuLabel>
//     </MenuItem>
//   );
// });

// const TabContent = observer(({ templates, handleChangeDefaultSessionType }) => (
//   <div css={tabContentCss} data-testid={`${testIdPrefix}-menu-content`}>
//     {templates.system.length ? (
//       <>
//         <div className="header" />
//         {/* <MenuItem attributes={{ 'data-testid': `${testIdPrefix}-header` }}>
//           <ContextMenuLabel>
//             <span data-testid={`${testIdPrefix}-header-name`}>System templates</span>
//           </ContextMenuLabel>
//         </MenuItem> */}
//         <div css={dividerCss} />
//       </>
//     ) : null}
//     {/* {templates.system.map((template) => (
//       <TabMenuItem
//         key={template.id}
//         template={template}
//         handleChangeDefaultSessionType={handleChangeDefaultSessionType}
//       />
//     ))} */}
//     {templates.user.length ? (
//       <>
//         <div className="header" />
//         {/* <MenuItem attributes={{ 'data-testid': `${testIdPrefix}-header` }}>
//           <ContextMenuLabel>
//             <span data-testid={`${testIdPrefix}-header-name`}>Custom templates</span>
//           </ContextMenuLabel>
//         </MenuItem> */}
//         <div css={hiddenDividerCss} />
//       </>
//     ) : null}
//     {/* {templates.user.map((template) => (
//       <TabMenuItem
//         key={template.id}
//         template={template}
//         handleChangeDefaultSessionType={handleChangeDefaultSessionType}
//       />
//     ))} */}
//   </div>
// ));

const linkTestId = 'add-new-session';

// const NewTabRender = (totalLength = 0, titleCreate = "") => {
const NewTabRender = (props: any) => {
  const [css] = useStyletron();
  return (
      <div
        // css={rootCss} 
        className={css({
          position: "relative",
          top: "6px",
          marginLeft: "var(--epods--space-inset-l)",
          marginRight: "var(--epods--space-inset-l)",
          userSelect: "none"
        })}
        data-testid={`${linkTestId}-link-container`}
      >
        <div>
          {/* <Popover
            inverted
            showArrow={false}
            placement={'bottom'}
            ignoreBoundary={true}
            returnFocus={true}
            content={({ close }) => (
              <></>
              // <TabContent
              //   templates={templates}
              //   handleChangeDefaultSessionType={(template) => {
              //     close();
              //     this.handleChangeDefaultSessionType(template);
              //   }}
              // />
            )}
            overrides={popoverOverrides(totalLength)}
            data-testid={`${linkTestId}-popover`}
          > */}
            <Link 
              title={props.titleCreate} 
              // css={linkCss} 
              data-testid={`${linkTestId}-link`}
            >
              <span onClick={() => { props.handleCreateSession() }}>+ New session</span>
            </Link>
          {/* </Popover> */}
        </div>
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
    // const { isNewSessionAllowed, getShortcutCombination } = this.props;
    // const disabledTitle = "Can't create a session while another is in progress";
    // // const templates = SessionTemplatesStore.menuTemplates;
    // const titleCreate = isNewSessionAllowed
    //   ? `Add new session (${getShortcutCombination('CREATE_SESSION')}) from template`
    //   : disabledTitle;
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
