---
'@solexllc/usx-contracts': major
'@solexllc/usx-react': major
'@solexllc/usx-django': major
'@solexllc/usx': patch
---

Use `children` for selected component body content in place of duplicate `content`, `text`, `label`, and `value` props. Chat message bodies now use `children` and `formatText`; Drawer uses `trigger` for opener content. Add `textAs` to Alert and Details, `alertTextAs` to SiteAlert, and `descriptionAs` to Modal so hosts can choose a paragraph or div with the correct class or description ID. Update composed examples and renderer contracts to match.
