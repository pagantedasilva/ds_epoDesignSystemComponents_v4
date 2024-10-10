export type CookieLayerProps = {
    children?: React.ReactNode,
    linkAddress?: string,
    clickAction?: () => void
} & React.ComponentPropsWithRef<'div'>;
