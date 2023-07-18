/** @jsx jsx */
/** @jsxFrag React.Fragment */
import { css, jsx } from '@emotion/react';

// import { MenuItem } from 'react-contextmenu';
// import ContextMenuLabel from '../../ContextMenuLabel';

import { EventItem } from '../SessionEvents.types';

const labelCss = css`
  vertical-align: middle;
`;

interface DocumentMenuItemProps {
  item: EventItem;
  onClick: (familyId: string) => void;
  'data-testid': string;
}

const DocumentMenuItem = (props: DocumentMenuItemProps) => {
  const { item, onClick, 'data-testid': testId } = props;
  const PUB_NUMBER_DATE_LENGTH = 8;
  const content = JSON.parse(item.content);
  let pubId;
  if (content.isNpl) {
    pubId = content.publicationId;
  } else if (content.publicationIdShort) {
    pubId = content.publicationIdShort;
  } else if (content.publicationId) {
    pubId = content.publicationId.substring(
      0,
      content.publicationId.length - PUB_NUMBER_DATE_LENGTH
    );
  }
  const familyId = content.isNpl ? `NPL_${content.familyId}` : content.familyId;
  return (
    <div></div>
    // <MenuItem
    //   onClick={() => onClick(familyId)}
    //   attributes={{ 'data-testid': `${testId}-document` }}
    // >
    //   <ContextMenuLabel icon="visibility">
    //     <span css={labelCss} data-testid={`${testId}-document-label`}>
    //       {pubId}
    //     </span>
    //   </ContextMenuLabel>
    // </MenuItem>
  );
};

export default DocumentMenuItem;
