import React from 'react';
import Link from '../../../usx-components/src/link/Link';
import Prose from '../../../usx-components/src/prose/Prose';

export default {
  id: 'documentation-research-tabs', title: 'Design guidance/Research/Tabs',
};

export const CaseStudy = {
  name: 'Tabs',
  render: () => (
    <Prose as="article">
      <h1>Tabs: design decisions</h1>
      <p>
        Tabs let people switch among related sections on one page. This is a USX component, not a
        USWDS component. The USWDS tabs proposal remains open with a research gap, so these
        decisions need verification with users.
      </p>

      <h2>Use tabs for related content</h2>
      <ul>
        <li>Use short, descriptive labels for sections that make sense one at a time.</li>
        <li>Put the section people need most first. Keep the full set small enough to discover.</li>
        <li>
          Use page navigation for different pages, ordinary sections when people need to compare
          content, and a segmented button group for a small choice between views of the same data.
        </li>
        <li>Do not mix page navigation and in-page panels within one set of tabs.</li>
      </ul>

      <h2>Start with a usable document</h2>
      <p>
        React and Django render equivalent markup from the same props: a list of links to uniquely
        identified, headed sections, with every section visible. The host supplies the labels,
        section content, stable IDs, and a heading level that fits the page. Until enhancement,
        CSS hides the link list and leaves every headed section visible as ordinary page content.
        This avoids repeating the headings as links when all sections are already exposed.
      </p>
      <p>
        The shared Tabs enhancement adds the tablist, tab, and tabpanel roles, connects each tab
        to its panel, marks the selected tab, and hides inactive panels. It checks the markup
        before initialization. Without enhancement, the sections remain readable.
      </p>

      <h2>Selection and keyboard behavior</h2>
      <p>
        Use manual activation: Left and Right Arrow move focus through horizontal tabs; Home and
        End reach the edges; Enter or Space selects the focused tab. Selection keeps focus on the
        tab, and Tab proceeds to the first focusable item in the selected panel or onward in
        document order. Only the selected tab belongs in the normal Tab order. Manual
        activation lets keyboard users inspect labels without changing the panel or URL on every
        arrow press. The first tab is selected initially unless the page fragment identifies a
        valid panel.
      </p>
      <p>
        Activating a tab updates the URL fragment without moving focus or scrolling. Back and
        Forward restore the corresponding selection. A fragment for another part of the page
        does not change the selected tab. This preserves direct links while keeping the interaction
        within the page.
      </p>

      <h2>Appearance options</h2>
      <h3>Connected box</h3>
      <p>
        In the <Link href="https://design.cms.gov/components/tabs/">CMS example</Link>, borders
        frame the tabs and panel. The selected tab shares the panel surface, and the border between
        them disappears. This makes their relationship unmistakable and gives self-contained
        content a clear boundary. It also adds visual weight to a page and requires careful border
        joins, especially when tabs stack or the theme changes.
      </p>
      <h3>Underlined row</h3>
      <p>
        A line runs beneath the tab row, with a stronger line under the selected label. The panel
        remains part of the page rather than a framed box. This leaves more room for article-like
        content and makes the narrow layout simpler. Its connection to the selected tab is less
        literal, so the panel must sit close to the row and retain a clear heading.
      </p>
      <h3>USX decision: underlined row</h3>
      <p>
        Use the underlined option because Tabs are for sections within a page, where an extra
        container would compete with the page layout. It also avoids border seams
        when the choices stack at high zoom. The connected box remains a possible future variant
        if a real use case needs stronger containment; it is not assumed to be less accessible.
      </p>
      <ul>
        <li>
          Use a flat, left-aligned tab row immediately above the panel. A thin, subtle rule runs
          beneath the full row; the panel has no enclosing border, shadow, or filled card surface.
        </li>
        <li>
          Use 1.1rem labels at the host font weight with 1.25px letter spacing, 1.25rem inline
          padding, and a 3rem minimum height. Keep labels on one line in the horizontal layout.
          Tabs have no decorative icons, counts, or close controls.
        </li>
        <li>
          Mark the selected tab with a 0.25rem primary-color underline and primary-colored label.
          Use muted labels for other tabs and primary-colored labels on hover. Keep the same font
          weight and clear background in every state. The muted labels and hover color draw from the
          <Link href="https://dbgap.ncbi.nlm.nih.gov/study/phs003974.v1.p1/#phenotype-datasets">
            dbGaP study page
          </Link>.
        </li>
        <li>
          Give keyboard focus the existing USX focus outline. It stays visible whether the tab
          is selected or not. In forced-colors mode, retain a visible border or underline for
          selection rather than relying on color or weight alone.
        </li>
        <li>
          Give panel content 1.5rem of space below the tab row. Render its heading as ordinary
          page content. Use existing text, border, primary, and focus roles so light and
          dark themes follow the host; add no new Tabs-specific token by default.
        </li>
      </ul>
      <h2>Responsive layout</h2>
      <p>
        Keep the row horizontal while every label fits. By default, stack full-width choices when
        it overflows and wrap long labels, with the selected marker on the inline-start edge.
        The <code>overflow="scroll"</code> option instead keeps a horizontally scrollable row,
        which can suit many short labels. Its scrollbar is thin, with no hover-dependent styling.
        Keyboard focus brings offscreen tabs into view; padding keeps the outline visible. The
        enhancement keeps <code>aria-orientation</code> and arrow-key behavior in step with the
        chosen layout. Never clip labels or hide choices in an overflow menu.
      </p>

      <h2>Evidence and limits</h2>
      <ul>
        <li>
          <Link href="https://github.com/uswds/uswds/discussions/5765">USWDS tabs proposal</Link>
          : its open research question is a reason to treat this as a USX extension, not an
          upstream pattern with established validation.
        </li>
        <li>
          <Link href="https://www.nngroup.com/articles/tabs-used-right/">Tabs, Used Right</Link>
          : few related categories, concise labels, likely content first, and no mixing of page
          navigation with in-page tabs.
        </li>
        <li>
          <Link href="https://design-system.nationalarchives.gov.uk/components/tabs/">
            National Archives tabs
          </Link>
          : linked sections and headings provide a useful no-JavaScript model; its documentation
          also reports problems with long labels and small screens.
        </li>
        <li>
          <Link href="https://design.cms.gov/components/tabs/">CMS tabs</Link>: anchor links
          support direct links and progressive enhancement; its guidance discourages wrapping a
          tab row onto multiple lines.
        </li>
        <li>
          <Link href="https://design.va.gov/components/tabs/">VA tabs</Link>: its guidance
          distinguishes tabs from segmented view controls and warns that its own implementation
          has mobile accessibility issues. It is a caution, not a behavior to copy.
        </li>
        <li>
          <Link href="https://inclusive-components.design/tabbed-interfaces/">
            Tabbed Interfaces
          </Link>
          : starts with linked sections and argues for a stacked layout when space runs out.
        </li>
        <li>
          <Link href="https://www.w3.org/WAI/ARIA/apg/patterns/tabs/">WAI-ARIA Tabs Pattern</Link>
          : roles, relationships, focus order, and manual keyboard activation.
        </li>
      </ul>
      <p>
        The supplied <Link href="https://www.militaryonesource.mil/">Military OneSource</Link>
        screenshot shows a horizontal navigation choice opening a large menu. Within it, a
        vertical category list changes the adjacent group of links. Its selected states and
        two-column layout are useful visual references, but the screenshot does not establish
        keyboard or screen reader behavior. This navigation pattern is outside the initial
        in-page Tabs scope.
      </p>
      <p>
        None of these sources substitutes for testing USX with keyboard, screen reader, zoom,
        touch, and forced-colors users.
      </p>

      <h2>Verification before release</h2>
      <p>
        Check the no-JavaScript document and failed enhancement; React/Django markup parity;
        click, keyboard, fragment, and history behavior; and narrow, zoomed, right-to-left, and
        forced-colors layouts. Confirm keyboard access to text-only panels, which are currently
        outside the Tab order. Include these cases in the HTML snapshot plays. Close, reorder,
        disabled, and lazy-loaded tabs are outside the first version.
      </p>
    </Prose>
  ),
};
