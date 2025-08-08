// TODO: handle different prop cases
export function deprecatedPropsWarning<T extends object>(props: T, warningMap: { [key in keyof T]?: string }): void {
    // if (process.env.NODE_ENV === 'development') {
    Object.keys(props).forEach((prop) => {
        if (warningMap[prop]) {
            console.warn(
                warningMap[prop]
                    ? `Warning: ${prop} is deprecated and will be removed in the future version. Use ${warningMap[prop]} instead.`
                    : `Warning: ${prop} is deprecated and will be removed in the future version.`
            );
        }
    });
    // }
}
