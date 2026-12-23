# @solexllc/usx-uswds-fixes

Use these Sass corrections for upstream USWDS styling issues shared by plain USWDS and USX applications.

```scss
@use 'pkg:@solexllc/usx-uswds-fixes';
```

The [React workspace stylesheet](../usx-react/src/styles/core.scss) already includes the fixes. Add each upstream correction in `src/components/_<component>.scss` and forward it from [src/index.scss](src/index.scss). Keep USX branding and theme rules in [component source](../usx-components/README.md).
