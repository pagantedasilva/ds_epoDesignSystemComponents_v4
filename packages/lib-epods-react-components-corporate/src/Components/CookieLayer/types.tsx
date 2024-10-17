export type CookieLayerProps = React.ComponentPropsWithRef<'div'>;

export type CookieLayerLinkProps = CookieLayerProps & { url?: string };
export type CookieLayerButtonProps = CookieLayerProps & { clickAction?: () => void };
