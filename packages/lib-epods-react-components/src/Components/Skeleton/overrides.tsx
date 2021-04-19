export const overrides = (backgroundColor: any, borderRadius: any, rowHeight: any) => {
    return {
        Root: {
            style: () => {
                return backgroundColor
                    ? {
                            backgroundColor: backgroundColor ? backgroundColor : '#EEEEEE',
                            borderRadius: borderRadius ? borderRadius : '2px',
                      }
                    : {
                            borderRadius: borderRadius ? borderRadius : '2px',
                      };
            },
        },
        Row: {
            style: {
                height: rowHeight ? rowHeight : '32px',
                marginBottom: '16px',
                borderRadius: borderRadius ? borderRadius : '2px',
            },
        },
    }
}