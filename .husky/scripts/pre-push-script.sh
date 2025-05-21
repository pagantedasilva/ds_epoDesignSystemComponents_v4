#!/bin/bash

FILES_CHANGED_SINCE_LAST_COMMIT=$(git diff --name-only @{push}.. | grep -E '\.(ts|tsx|js|jsx)$' || true)

PROTECTED_BRANCH='develop'
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)

if [[ "$CURRENT_BRANCH" = "$PROTECTED_BRANCH" ]]; then
  echo "❌ Pushing to $PROTECTED_BRANCH branch is prohibited."
  exit 1
fi

if [ -z "$FILES_CHANGED_SINCE_LAST_COMMIT" ]; then
  echo "✅ No relevant files changed. Skipping tests."
  exit 0
fi

echo "📦 Checking changed files in workspaces..."

# Packages to check the changed files from.
PACKAGES_TO_CHECK=(
  "packages/lib-epods-ckeditor-build"
  "packages/lib-epods-ckeditor-component"
  "packages/lib-epods-product-patterns"
  "packages/lib-epods-react-components"
  "packages/lib-epods-react-components-corporate"
  "packages/lib-epods-svg-icons"
)

OVERALL_TESTS_PASSED=true
TESTS_WERE_RUN=false

# Find a package that contains the changed file(s)
for PACKAGE in "${PACKAGES_TO_CHECK[@]}"; do
  PACKAGE_FILES_CHANGED=$(echo "$FILES_CHANGED_SINCE_LAST_COMMIT" | grep "^$PACKAGE/" || true)

  if [ -z "$PACKAGE_FILES_CHANGED" ]; then
    continue
  fi

  echo "🧪 Analyzing changes for $PACKAGE..."
  TEST_PATTERNS_OR_FILES_FOR_PACKAGE=()

   while IFS= read -r CHANGED_FILE_FULL_PATH; do
    ## Trim the path, to start from src, ex.: packages/lib-epods-react-components/src/Components/Button/index.tsx -> src/Components/Button/index.tsx
    RELATIVE_FILE_PATH_IN_PACKAGE="${CHANGED_FILE_FULL_PATH#$PACKAGE/}"

    # If the file changed is the test file, add it directly to the test patterns array
    if [[ "$RELATIVE_FILE_PATH_IN_PACKAGE" =~ \.(test|spec)\.(ts|tsx|js|jsx)$ ]]; then
      echo "Adding changed test file directly: $RELATIVE_FILE_PATH_IN_PACKAGE"
      TEST_PATTERNS_OR_FILES_FOR_PACKAGE+=("$RELATIVE_FILE_PATH_IN_PACKAGE")
    else
      # Trim the relative file path to find the test files to execute
      COMPONENT_DIR_RELATIVE_TO_PACKAGE=$(dirname "$RELATIVE_FILE_PATH_IN_PACKAGE")

      # Ensure that component path consistenly ends with a slash (/)
      COMPONENT_DIR_WITH_SLASH="$COMPONENT_DIR_RELATIVE_TO_PACKAGE/"
      if [[ "$COMPONENT_DIR_RELATIVE_TO_PACKAGE" == "." ]]; then
        COMPONENT_DIR_WITH_SLASH=""
      fi

      # Create test pattern for a component and add it to the array  
      TEST_PATTERN_FOR_COMPONENT="${COMPONENT_DIR_WITH_SLASH}.*\.(test|spec)\.(ts|tsx|js|jsx)$"
      TEST_PATTERNS_OR_FILES_FOR_PACKAGE+=("$TEST_PATTERN_FOR_COMPONENT")
    fi
  done < <(echo "$PACKAGE_FILES_CHANGED") 

  # Don't run the same test(s) twice, if the files are in the same component's directory
  UNIQUE_TEST_ITEMS_FOR_PACKAGE=($(echo "${TEST_PATTERNS_OR_FILES_FOR_PACKAGE[@]}" | tr ' ' '\n' | sort -u | tr '\n' ' '))

  if [ ${#UNIQUE_TEST_ITEMS_FOR_PACKAGE[@]} -gt 0 ]; then
    echo "⚡ Running tests for $PACKAGE:"
    for item in "${UNIQUE_TEST_ITEMS_FOR_PACKAGE[@]}"; do
      echo "  - $item"
    done

    # Run tests for a specific component / file that was changed. If tests fail, stop the script execution.
    TESTS_WERE_RUN=true
    (cd "$PACKAGE" && npx jest --env=jsdom "${UNIQUE_TEST_ITEMS_FOR_PACKAGE[@]}" --bail --passWithNoTests)
    if [ $? -ne 0 ]; then
      echo "❌ Tests failed in $PACKAGE."
      OVERALL_TESTS_PASSED=false
      break
    fi
  else
    echo "❌ No specific test patterns or changed test files identified for $PACKAGE based on changes."
    exit 0
  fi
done

if ! $OVERALL_TESTS_PASSED; then
  exit 1
fi

if ! $TESTS_WERE_RUN && [ -z "$FILES_CHANGED_SINCE_LAST_COMMIT" ]; then
    echo "✅ No relevant files changed."
elif $TESTS_WERE_RUN && $OVERALL_TESTS_PASSED; then
    echo "🎉 All relevant tests passed!"
fi

exit 0