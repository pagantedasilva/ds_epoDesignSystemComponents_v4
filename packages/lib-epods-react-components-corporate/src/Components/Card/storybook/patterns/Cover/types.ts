export type CoverButtonAction = {
  type: 'button';
  text: string;
  icon?: string;
  onClick?: () => void;
};

export type CoverLinkAction = {
  type: 'link';
  text: string;
  href: string;
};

export type CoverAction = CoverButtonAction | CoverLinkAction;

export type CoverLayout = 'overlay' | 'stacked';

export type CoverCTAsProps = {
  actions?: CoverAction[];
  variant: CoverLayout;
};

export type CoverProps = {
  backgroundImage: string;
  title?: string;
  description?: string;
  actions?: CoverAction[];
  icon?: string;
};
