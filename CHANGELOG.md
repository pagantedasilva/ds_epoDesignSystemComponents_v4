# Changelog
All notable changes to this project will be documented in this file.

## 2017-01-31
### Added
-  Added Readme.md file to the libraries

## 2017-06-20
### Added
- Add CHANGELOG file for each library
- 
### Changed
- Updated version of @types/react to 16.9.19 to avoid conficts
- Updated script to execute in jenkinsfile (prod)
    - (line 52)  sh "npm run install-all"  ====> sh "npm run install-all-ci"
    - Add script "install-all-ci" to packaje.son

## 2020-01-20  ## [Released]
### Added
- Released first version of the libraries





## 2022-06-08
## to add from feat/information-architecture:
Fix: Header: replace styled components by styletron css method
Fix: Dialog: not maxWidth when full size
Fix: DropdownButton - Improved the closeOnScroll when scoped to a reference
Fix: LayerTooltip - Fixed default text color	
Fix: Sidebar:
- New onChange method triggered on every change (collapsed / expanded changes) 
- Replace tooltip with LayerTooltip 
- Icons now accept React.Node (SVG icons)
Fix: Typography - Label - add posibility of using like link


## 2022-06-23
Feedback: Experimental: Toaster container
Sidebar: allow to change asOverlay property on runtime
Treeview: new LinkLabel subComponent + refactor styling
Typography: new C5s component (pending final name from UX)

2022-06-23
ButtonGroup: refactor types
Card: refactor styling 
Checkbox: refactor types


2022-06-23
Datepicker: expose formatString property
# 2022-06-23

Icons: inherit color from all parent until path html tag which has the fill atribute currentColor
Layer: propagete onClick from child element
List: allow to have tooltips
List: fix styling for disabled options