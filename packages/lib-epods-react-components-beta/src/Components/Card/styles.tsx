import { marginSize, paddingSize } from "../../Utilities/utils/Theming";
import { IDummyProps } from "./types";

export const CardGeneralStyles = {
  cardTitleStyle: (props: IDummyProps, theme: any) => {
    const withEllipsis = props.headerEllipsis
      ? {
        textOverflow: 'ellipsis',
        width: '100%',
        overflow: 'hidden',
        wordBreak: 'break-all',
        whiteSpace: 'pre',
      }
      : {};

    return {
      ...withEllipsis,
      ...theme.typography.fontBaseH4,
      display: "display",
      paddingRight: "var(--epods--space-inset-s)"
    };
  },

  cardRootStyle: () => {
    return {
      ...paddingSize("0px", "0px", "0px", "0px"),
      height: "100%"
    };
  },

  cardContentStyle: () => {
    const marginValue = "var(--epods--space-inset-m)";

    return {
      ...marginSize(marginValue, marginValue, marginValue, marginValue),
      ...paddingSize("0px", "0px", "0px", "0px"),
      display: "flex",
      flexDirection: "column",
      height: "100%"
    };
  },

  cardBodyStyle: () => {
    const marginValue = "var(--epods--space-inset-m)";
    return {
      ...marginSize(marginValue, "0px", marginValue, "0px"),
      ...paddingSize("0px", "0px", "0px", "0px"),
      flex: "1 1 auto",
      overflowY: "auto",
      maxHeight: "100%"
    };
  }
};