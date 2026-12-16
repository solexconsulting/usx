# USX Viz accessibility audit

## Scope and standards

This audit covers the full chart, the independently mounted plot and data controls,
and the 60 catalog examples across ten chart families. It covers web rendering,
including the choices an application makes about data, text, layout, and theme.

- The federal Revised Section 508 Standards incorporate WCAG 2.0 Level A and AA
  for covered web content. The U.S. Access Board also publishes a test baseline for
  evaluating that content. [Revised Section 508 Standards](https://www.access-board.gov/ict/#e205-electronic-content)
  and [ICT Testing Baseline for Web](https://ictbaseline.access-board.gov/web-baselines/).
- For covered U.S. state and local government web content, the ADA Title II web
  rule specifies WCAG 2.1 Level AA. [U.S. Department of Justice guidance](https://www.ada.gov/resources/small-entity-compliance-guide/).
- Viz uses WCAG 2.2 Level AA as its engineering target. Its newer criteria address
  features Viz uses, including drag alternatives, target size, and sticky controls
  that could cover keyboard focus. [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

The results apply to the components and examples exercised in this audit. WCAG
conformance applies to complete pages and processes. A product's Section 508
determination also depends on the deployed application and its actual content.
[WCAG conformance requirements](https://www.w3.org/TR/WCAG22/#conformance-reqs).

## Follow-up audit on December 14, 2026

The browser review covered the 60 catalog examples across all 11 built-in
themes at 320 CSS pixels. It sampled SVG label and line contrast, enabled
control colors, and page overflow. It also included axe scans of 228
chart/theme combinations with data tables open, enlarged text with custom
spacing, keyboard walkthroughs, and forced-colors checks.

### Findings addressed

- Manually drawn SVG labels defaulted to black in four dark presets. The
  affected charts included heatmaps, donut and stacked composition charts,
  and performance charts. The donut's **Total** label reached 1:1 in NASA.
  Labels now inherit the USX foreground, including system text color in
  forced-colors mode. [WCAG 1.4.3 Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
- Heatmap row and month labels clipped at 320 CSS pixels with 200% text and
  custom spacing. Heatmaps now measure the labels to allocate room and fit
  column headings to their cells. The explorer and data table give the full
  labels when the plot abbreviates a heading.
  [WCAG 1.4.4 Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html),
  [WCAG 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), and
  [WCAG 1.4.12 Text Spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).
- Overlapping pointer targets favored the last drawn sample, particularly on
  narrow density curves. At 320 CSS pixels, the pointer reached the intended
  sample at just 2 of 122 sample centers in **Density Curves** before the fix.
  Hover and click now resolve the nearest sample among the hit targets under
  the pointer. At 320 CSS pixels, the follow-up probe reached all 122 sample
  centers in **Density Curves** and all 183 in **Three Appointment Channels**.
  Escape keeps the preview dismissed until the pointer moves to another sample
  or leaves the plot. The native explorer provides exact access when samples
  coincide.
  [WCAG 1.4.13 Content on Hover or Focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).

The follow-up run found zero axe violations across 228 scans. Across 660
chart/theme combinations, the sampled SVG labels, plotted lines, and enabled
control foregrounds met the measured contrast thresholds. At 320 CSS pixels,
the page stayed within the viewport and wide plots remained individually
scrollable. With enlarged text and custom spacing, all 60 examples passed the
SVG label bounds check. The package suite passed all 20 tests.

### Remaining gaps and verification

- **Selection visibility.** The GOV.UK yellow selection line measured about
  1.05:1 against the selected state fill in the U.S. states example. The
  explorer shows the selected state and value in text. Users with low vision
  can still have trouble locating that selection on the map. Evaluate a
  single inset indicator with at least 3:1 contrast on representative light
  and dark marks, including custom themes.
  [WCAG 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- **Pattern recognition in forced colors.** Unannotated heatmaps and
  choropleths retain cell and region boundaries, but their intensity fills
  collapse to the system canvas color. The table and explorer retain exact
  values. For applications where spotting concentrations is the main task,
  evaluate a non-color visual encoding or a text explanation of the pattern
  that accompanies the exact values.
  [WCAG 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) and
  [W3C guidance on complex images](https://www.w3.org/WAI/tutorials/images/complex/).
- **Label readability at high magnification.** Some native selects abbreviate
  long values when text is enlarged. The live reading and data table expose
  the full strings. Check whether users can readily identify the chosen item
  and find the full reading without repeated scrolling.
- **Accessibility in deployed applications.** Verify actual screen-reader
  announcements, keyboard focus with the application's fixed headers, and
  chart descriptions with the application's real data. The Chromium
  accessibility tree provides evidence of names, roles, and table structure.
  Verify spoken output with NVDA and JAWS on Windows, VoiceOver on macOS and
  iOS, and TalkBack on Android where supported. Switch access and speech input
  also require hands-on testing on the deployed page.
  [U.S. Access Board ICT Testing Baseline for Web](https://ictbaseline.access-board.gov/web-baselines/).

Test with users who depend on screen readers, magnification, keyboard or
switch input, and high-contrast settings. Ask them to compare two periods,
identify a missing value and a zero, find Wisconsin by keyboard and by
pointer, and locate a cluster in a dense chart. Record whether they find the
same answer, how often selection lands on the wrong item, and which view
they prefer for scanning versus lookup. Include users who rely on concise
labels and summaries to manage reading and attention demands.
[W3C guidance on involving users in accessibility evaluation](https://www.w3.org/WAI/test-evaluate/involving-users/).

## Prior audit findings and changes

| Finding                                                                                                                          | Impact and resolution                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A wide plot could receive Tab focus while hidden from assistive technology.                                                      | At 320 CSS pixels, focus entered the annual calendar's scrolling plot with no accessible name. Overflowing plots now have a named region, scroll guidance, and an explicit keyboard stop. Arrow keys scroll the region. When an update removes the scroll stop, focus can move to **View data**. [Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html) and [Focus order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html). |
| The standalone plot offered pointer selection without a keyboard equivalent of its own. Its data table was only visually hidden. | Standalone plots now show the summary, interpretation notes, and a visible **View data** disclosure. Pointer selection defaults on for complete charts and composed plots with accessible controls. For a standalone plot, enable selection when an equivalent keyboard explorer is available. [Complex image alternatives](https://www.w3.org/WAI/tutorials/images/complex/).                                                                          |
| The hover preview disappeared on the way to the preview itself.                                                                  | The preview remains available while the pointer moves within the plot and preview area. Escape dismisses it. It sits above the chart, so reading or dismissing it leaves the map available for selection. [Content on hover or focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html).                                                                                                                                      |
| Explorer labels and annotated heatmap values needed contrast corrections.                                                        | Explorer labels use the chart foreground. Heatmap text uses the same foreground for the SVG fill and computed text color. Tests calculate the contrast between each sampled label and its actual cell fill across the built-in presets. [Contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).                                                                                                                          |
| Enlarged text could clip SVG axis labels.                                                                                        | Axis gutters, tick spacing, and label positions now respond to the chart’s computed text size. The plot recalculates its layout when text is enlarged. [Resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).                                                                                                                                               |

## Interaction and experience

- **Read and explore.** The visible summary gives the main takeaway. **Explore
  chart** uses native selects and Previous and Next buttons. Its live reading
  includes the observation, series, units, and value. **View data** provides a
  captioned table with row and column headers. Missing values and zero have
  distinct text. These routes support screen-reader table navigation and let
  keyboard users reach a particular value without tabbing through every mark.
  [Info and relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
  and [Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
- **Compare without relying on hue.** Grouped bars and composition charts use
  patterns. Time series use dash and marker encoding. Heatmaps and geographic
  charts offer exact readings in the explorer and table. Those alternatives are
  especially useful when custom or forced colors make adjacent shades harder to
  distinguish. [Use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
  and [Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- **Navigate maps with the controls you prefer.** Zoom and pan have labeled
  buttons in addition to pinch and drag. Selection through the map and region
  dropdown updates the same reading. The compact toolbar stays in the map area
  and is tested for visible keyboard focus. The data table remains available at
  any zoom level. [Pointer gestures](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html),
  [Dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html),
  and [Focus visibility](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html).
- **Keep the reading stable.** Hover previews are brief, and selecting an item
  puts its full value in a consistent place. The chart does not auto-advance.
  Authors should name the question the chart answers in its title, explain the
  result and any material limitations in its summary, and use labels that make
  sense when spoken aloud.

The useful alternative depends on the chart. For line and area charts, describe
the important gap, comparison, or interval in the summary and keep the dated
observations in the table. For distributions, give the interval boundaries and
explain whether the chart shows counts or density. Scatter and bubble charts
need the horizontal value, vertical value, and bubble size where applicable.
Part-to-whole charts should give the counts and shares, including when shares
are unavailable. Metrics should state the current value, target, and status in
text. For maps and heatmaps, name the location or time period and describe the
main pattern as well as making each value available. [W3C guidance on complex images](https://www.w3.org/WAI/tutorials/images/complex/).

## Additional verification and author considerations

- The package browser suite covers all 60 examples with axe, native keyboard
  controls and data tables. It also covers pointer selection, pinch zoom,
  scroll-region focus and focus recovery, the preview's Escape behavior, and
  forced-colors rendering of selected marks.
- The browser suite checks representative legend, label, field, mark, and
  focus colors across the built-in presets. Custom themes need their own
  contrast checks. The suite also confirms that plots recalculate their layout
  after text size changes.
- The `locale` option formats numbers and dates. Built-in interaction labels
  and fallback messages are English. A deployment in another language needs
  a localized control path and language checks in its delivered pages.
  [Language of parts](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html).

Run `pnpm --filter @solexllc/usx-viz test` with Chromium available to reproduce
the package checks. Use the agency's Section 508 test process on the finished
application before an accessibility conformance report or procurement claim.
