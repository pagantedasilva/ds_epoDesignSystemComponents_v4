import { createCardSubcomponent } from '../CardSubcomponents/utils/functions';
import {
  buttonMenuRootStyles,
  contentRootStyles,
  footerRootStyles,
  keyPointsRootStyles,
  noMediaRootStyles,
  overlayDividerRootStyles,
  overlayRootStyles,
  overlayTextRootStyles,
  overlayTitleRootStyles,
  rootStyles,
  tagRootStyles,
  tagSectionRootStyles,
} from './styles';

export const ContentCard = createCardSubcomponent(rootStyles);
export const ContentCardNoMedia = createCardSubcomponent(noMediaRootStyles);
export const ContentCardTag = createCardSubcomponent(tagRootStyles);
export const ContentCardButtonMenu = createCardSubcomponent(buttonMenuRootStyles);
export const ContentCardContent = createCardSubcomponent(contentRootStyles);
export const ContentCardKeyPoints = createCardSubcomponent(keyPointsRootStyles);
export const ContentCardTagSection = createCardSubcomponent(tagSectionRootStyles);
export const ContentCardFooter = createCardSubcomponent(footerRootStyles);
export const ContentCardOverlay = createCardSubcomponent(overlayRootStyles);
export const ContentCardOverlayTitle = createCardSubcomponent(overlayTitleRootStyles);
export const ContentCardOverlayDivider = createCardSubcomponent(overlayDividerRootStyles);
export const ContentCardOverlayText = createCardSubcomponent(overlayTextRootStyles, 'h5');
