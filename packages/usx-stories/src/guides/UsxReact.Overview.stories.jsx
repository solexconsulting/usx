import React from 'react';
import Code from '../../../usx-components/src/code/Code';

export default {
  id: 'documentation-usx-react-overview', title: 'Start here/USX React',
};

export const Overview = {
  name: 'USX React',
  render: () => (
    <div className="usa-prose usx-prose" style={{ maxWidth: '840px' }}>
      <h1>@solexllc/usx-react</h1>
      <p>
        <code>@solexllc/usx-react</code> is a set of React function components
        that render the exact same markup and <code>usa-*</code>/<code>usx-*</code>{' '}
        classes documented in <a href="./?path=/story/documentation-usx-overview--overview" target="_top">USX overview</a>. It is a
        convenience layer, not a separate implementation — a component like{' '}
        <code>{'<Accordion />'}</code> exists purely so you can pass typed props
        instead of hand-writing the class names and ARIA wiring yourself.
      </p>

      <h2>This package is optional</h2>
      <p>
        The CSS from <code>@solexllc/usx</code> works on its own with plain
        HTML — no React, no build step beyond compiling Sass. This repository's
        Django integration proves the point: every component has a parallel{' '}
        <code>*.django.html</code> template that renders the identical class
        structure server-side, with zero dependency on{' '}
        <code>@solexllc/usx-react</code> or even Node/React at runtime. Every
        component's Storybook page has a <strong>React</strong>,{' '}
        <strong>Django</strong>, and <strong>HTML</strong> story (see the
        technology toggle in the toolbar) rendering side-by-side proof that all
        three produce the same output.
      </p>
      <p>Use <code>@solexllc/usx-react</code> when:</p>
      <ul>
        <li>You're building a React application and want props/TypeScript types instead of raw class strings.</li>
        <li>You want typed React props for USWDS and USX markup, with the host app loading any required JavaScript behavior.</li>
      </ul>
      <p>Skip it when:</p>
      <ul>
        <li>You're rendering Django templates — use <code>solex-usx-django</code> component tags. See <a href="./?path=/story/documentation-usx-django-overview--overview" target="_top">USX Django overview</a>.</li>
        <li>You only need the CSS and are hand-writing markup, or generating it from another framework entirely.</li>
      </ul>

      <h2>Dependency graph</h2>
      <p>
        <code>@solexllc/usx-react</code> depends on <code>@solexllc/usx</code>,{' '}
        <code>@solexllc/usx-theme</code>, and <code>@solexllc/usx-uswds-fixes</code>{' '}
        — it compiles the themed Sass entry point for you and ships the
        result, so you don't add or configure Sass directly when using it.
        USWDS itself is still <strong>not</strong> bundled by any USX package;
        your application loads USWDS's own CSS/JS exactly as it would without
        USX.
      </p>

      <h2 id="asset-urls">Asset URLs and subpath hosting</h2>
      <p>
        No configuration is needed when assets are available at the default
        root paths, such as <code>/img/sprite.svg</code>. If your assets live
        elsewhere, <code>window.usxBaseUrl</code> optionally changes that prefix.
        For example, assets under <code>/static-root/</code> could use:
      </p>
      <Code
        lines={[
          { code: '<script>window.usxBaseUrl = "/static-root/";</script>' },
        ]}
      />
      <p>
        In this example, Banner loads{' '}
        <code>/static-root/img/us_flag_small.png</code>, Icon uses{' '}
        <code>/static-root/img/sprite.svg</code>, and Spinner uses{' '}
        <code>/static-root/img/usx-sprite.svg</code>. Alert and copy-button
        icons use the same base. An unset or empty value defaults to{' '}
        <code>/</code>; a trailing slash is optional.
      </p>
      <p>
        This is the <strong>static asset root, not the application routing base</strong>.
        The application and its assets can share a location or use different
        locations. Even an application hosted under a subpath needs no setting
        if its assets still use <code>/img/...</code>. USX does not infer the
        asset location from the current page or change your routing.
      </p>
      <p>
        Asset publishing remains part of your application's deployment.
        The setting only changes component image and sprite URLs; it does not
        copy files or rewrite CSS URLs, stylesheet/script URLs, or literal URLs
        in supplied HTML.
      </p>
      <p>
        Banner, Icon, Spinner, Alert, Code, CopyToClipboard, Image, Header, and Footer accept a
        single <code>staticBaseUrl</code> string for a per-component override.
        Resolution is automatic: a non-empty <code>staticBaseUrl</code>, then{' '}
        <code>window.usxBaseUrl</code>, then <code>/</code>. The base stays
        separate from the asset filename:
      </p>
      <Code
        lines={[
          { code: "import { Banner, Icon } from '@solexllc/usx-react';" },
          { code: '' },
          { code: '<Banner flagSrc="flags/agency.png" staticBaseUrl="/other-assets/" />' },
          { code: '<Icon name="check" staticBaseUrl="/other-assets/" />' },
        ]}
      />
      <p>
        These resolve to <code>/other-assets/flags/agency.png</code> and{' '}
        <code>/other-assets/img/sprite.svg#check</code>. Banner's override also
        applies to its other images and nested lock icon. Trailing base slashes
        and leading path slashes are normalized; no manual concatenation or
        helper call is needed. An empty override falls back to the global;
        <code> staticBaseUrl="/"</code> explicitly selects root. Fully qualified
        asset URLs remain unchanged. The legacy <code>staticUrlPrefix</code>{' '}
        prop on Icon/Spinner still accepts a complete sprite URL prefix.
      </p>
      <p>
        Image resolves its source, responsive fallback, and each source-set candidate.
        Header and Footer resolve logos, inverse artwork, and symbols internally;
        Footer also resolves social-image paths. Supply asset-relative filenames,
        not paths already prefixed with the base. Fully qualified and data URLs,
        as well as link destinations, remain unchanged.
      </p>
      <Code
        lines={[
          { code: '<Image src="img/agency-logo.svg" alt="Agency" />' },
          { code: '<Header branding={{ logo: "agency-logo.svg", title: "Agency" }} />' },
          { code: '<Footer branding={{ logo: "agency-logo.svg" }} staticBaseUrl="/other-assets/" />' },
        ]}
      />
      <p>
        When using a global base, define it before rendering. A component's{' '}
        <code>staticBaseUrl</code> also works without <code>window</code> during
        server rendering. Django templates accept the same override and use{' '}
        <code>STATIC_URL</code> as their global fallback. Browsers generally block
        cross-origin <code>{'<use>'}</code> references, even with CORS enabled.
      </p>

      <h2>JavaScript enhancement</h2>
      <p>
        React, Django, and HTML components provide markup. USWDS JavaScript owns
        interactions for components such as Accordion, Combobox, Date Picker,
        the standard File Input, and Table. The <code>uswds.min.js</code> bundle
        enhances markup already in the document when it runs. After your app
        mounts or replaces a component on the client, call that component&apos;s{' '}
        <code>init()</code> on the new markup.
      </p>
      <p>
        USX DataTable uses <code>@solexllc/usx/js/data-table</code> for sorting,
        selection, grouping, and pagination in all three renderers, including
        React. Load USX behavior once through <code>@solexllc/usx/js/start</code>,
        or initialize a DataTable directly with <code>dataTable.init(root)</code>{' '}
        after mounting it. See{' '}
        <a href="./?path=/story/documentation-usx-react-javascript-enhancement--uswds-js-init" target="_top">Behavior → JavaScript Enhancement</a> for
        both USWDS and USX setup, including components that use delegated listeners.
      </p>

      <h2>Where to go next</h2>
      <ul>
        <li><strong>Components/*</strong> — every implemented component, with its React, Django, and HTML variants.</li>
        <li><a href="./?path=/story/documentation-usx-react-javascript-enhancement--uswds-js-init" target="_top">Behavior → JavaScript Enhancement</a> — loading USWDS and USX behavior and enhancing new markup.</li>
        <li><a href="./?path=/story/documentation-usx-overview--overview" target="_top">USX overview</a> — the class/token architecture these components render.</li>
        <li><strong>Foundations → Getting Started</strong> — wiring up runtime theming.</li>
      </ul>
    </div>
  )
};
