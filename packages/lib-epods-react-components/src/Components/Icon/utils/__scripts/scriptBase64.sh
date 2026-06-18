#!/bin/bash

# cd ds_epoDesignSystemComponents_v4/packages/lib-epods-react-components/src/Components/Icon/utils/__scripts
# run ./scriptBase64.sh 
# Troubleshooting if Permission denied
# run chmod +x ./scriptBase64.sh

# save legature list from base64 styles
SCSS_FILE="../../../../Themes/CssFramework/iconography/sass/_epoiconsfull.scss"
OUTPUT_FILE="../ligature_list.ts"
TMP_FILE="ligature_list1.ts"

# extracts icon names from a _epoiconsfull.scss file by removing the .icon- prefix and then sorts them in descending order
ICON_NAMES=$(grep -oP '\.icon-\K[a-zA-Z0-9_-]+' "$SCSS_FILE" | sort -r)

echo "export const ligatureList = [" > "$TMP_FILE"
for icon in $ICON_NAMES; do
    echo "  '$icon'," >> "$TMP_FILE"
done
echo "];" >> "$TMP_FILE"

rm "$OUTPUT_FILE"

# remove duplicate ligatures from the ligature_list (case-sensitive)
awk '!seen[$0]++' "$TMP_FILE" > "$OUTPUT_FILE"
rm "$TMP_FILE"

echo "Extracted icon ligature list saved to $OUTPUT_FILE"