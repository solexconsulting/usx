import assert from 'node:assert/strict';
import { themeSlug } from '@solexllc/usx-theme/derive';
import { PRESETS } from '@solexllc/usx-theme/presets';

export async function testThemes(browserTest) {
  await browserTest(
    'visual selection and chart controls use the shared USX focus color',
    async ({ page }) => {
      const host = page.locator('#catalog');
      await host.evaluate((node) => {
        const button = document.createElement('button');
        button.className = 'usa-button usa-button--outline usx-button';
        button.textContent = 'Reference outline button';
        node.append(button);
      });
      const reference = host.getByRole('button', { name: 'Reference outline button' });
      const zoomIn = host.getByRole('button', { name: 'Zoom in' });
      const buttonStyle = (button) =>
        button.evaluate((node) => {
          const { boxShadow, outlineColor, outlineWidth, outlineOffset } = getComputedStyle(node);
          return { boxShadow, outlineColor, outlineWidth, outlineOffset };
        });

      for (const theme of ['default', 'gov-uk', 'midnight']) {
        await host.evaluate((node, theme) => {
          node.dataset.usxTheme = theme;
          if (theme === 'midnight') {
            node.style.setProperty('--usx-color-focus', '#a13fc5');
            node.style.setProperty('--usx-button-outline-border-width', '3px');
          }
          window.fixture.showCatalogExample('usStates');
        }, theme);
        await reference.focus();
        const expected = await buttonStyle(reference);
        await page.keyboard.press('Tab');
        assert.ok(await zoomIn.evaluate((button) => button.matches(':focus-visible')), theme);
        assert.deepEqual(await buttonStyle(zoomIn), expected, theme);

        const regionStyle = await host.locator('path[data-viz-selected]').evaluate((region) => {
          const { stroke, strokeWidth, clipPath } = getComputedStyle(region);
          return { stroke, strokeWidth, clipPath };
        });
        assert.equal(regionStyle.stroke, expected.outlineColor, theme);
        assert.equal(parseFloat(regionStyle.strokeWidth) / 2, parseFloat(expected.outlineWidth));
        assert.notEqual(regionStyle.clipPath, 'none', theme);

        await page.evaluate(() => window.fixture.showCatalogExample('horizontalBar'));
        const rowOutline = await host
          .locator('.usx-viz__bar-row[data-viz-selected]')
          .evaluate((row) => {
            const { outlineColor, outlineWidth, outlineOffset } = getComputedStyle(row);
            return { outlineColor, outlineWidth, outlineOffset };
          });
        assert.equal(rowOutline.outlineColor, expected.outlineColor, theme);
        assert.equal(parseFloat(rowOutline.outlineOffset), -parseFloat(rowOutline.outlineWidth));
      }
    }
  );

  await browserTest(
    'built-in presets preserve text, mark, and focus contrast',
    async ({ page }) => {
      const lineDisclosure = page.locator('#line summary');
      await lineDisclosure.press('Enter');
      await lineDisclosure.focus();
      await page.keyboard.press('Tab');
      assert.equal(
        await page
          .locator('#line .usx-viz__table-scroll')
          .evaluate((node) => node === document.activeElement && node.matches(':focus-visible')),
        true
      );
      const contrasts = await page.evaluate((themes) => {
        const { barHost, lineHost, groupedHost } = window.fixture;
        const context = document.createElement('canvas').getContext('2d');
        const luminance = (color) => {
          context.clearRect(0, 0, 1, 1);
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          const channels = Array.from(context.getImageData(0, 0, 1, 1).data)
            .slice(0, 3)
            .map((value) => {
              const unit = value / 255;
              return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
            });
          return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
        };
        const contrast = (a, b) => {
          const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y);
          return (hi + 0.05) / (lo + 0.05);
        };
        return themes.map((theme) => {
          barHost.dataset.usxTheme = theme;
          lineHost.dataset.usxTheme = theme;
          groupedHost.dataset.usxTheme = theme;
          const surface = getComputedStyle(lineHost).backgroundColor;
          const ink = getComputedStyle(lineHost.querySelector('figure')).color;
          const axis = getComputedStyle(lineHost.querySelector('.usx-viz__axis text')).fill;
          const lines = [...lineHost.querySelectorAll('.usx-viz__line-chart .usx-viz__line')];
          const track = getComputedStyle(barHost.querySelector('.usx-viz__bar')).backgroundColor;
          const mark = getComputedStyle(barHost.querySelector('.usx-viz__mark')).fill;
          const focusStyle = getComputedStyle(lineHost.querySelector('.usx-viz__table-scroll'));
          const outlineContrast = contrast(focusStyle.outlineColor, surface);
          const edgeContrast = focusStyle.boxShadow.includes(ink) ? contrast(ink, surface) : 0;
          const groupSurface = getComputedStyle(
            groupedHost.querySelector('.usx-viz__group-guide')
          ).fill;
          const groupColors = groupedHost.querySelectorAll(
            '.usx-viz__grouped-chart .usx-viz__mark, .usx-viz__grouped-chart .usx-viz__series--1.usx-viz__column'
          );
          const field = getComputedStyle(groupedHost.querySelector('select'));
          const explorerSurface = getComputedStyle(groupedHost).backgroundColor;
          const explorerInk = getComputedStyle(groupedHost.querySelector('figure')).color;
          const button = getComputedStyle(groupedHost.querySelector('.usx-viz__step:last-child'));
          const catalog = document.querySelector('#catalog');
          catalog.dataset.usxTheme = theme;
          const heatmap = window.fixture.showCatalogExample('annotatedHeatmap').element;
          const heatmapAxis = Array.from(heatmap.querySelectorAll('text.usx-viz__axis'), (label) =>
            contrast(getComputedStyle(label).fill, getComputedStyle(catalog).backgroundColor)
          );
          const cells = [...heatmap.querySelectorAll('rect.usx-viz__shade')];
          const heatmapText = [...heatmap.querySelectorAll('.usx-viz__heat-value')].map((label) => {
            const x = Number(label.getAttribute('x'));
            const y = Number(label.getAttribute('y'));
            const cell = cells.find((cell) => {
              const bounds = cell.getBBox();
              return (
                x > bounds.x &&
                x < bounds.x + bounds.width &&
                y > bounds.y &&
                y < bounds.y + bounds.height
              );
            });
            return contrast(getComputedStyle(label).fill, getComputedStyle(cell).fill);
          });
          return {
            theme,
            axis: contrast(axis, surface),
            line: Math.min(
              ...lines.map((path) => contrast(getComputedStyle(path).stroke, surface))
            ),
            bar: contrast(mark, track),
            focus: Math.max(outlineContrast, edgeContrast),
            fieldBorder: contrast(field.borderColor, explorerSurface),
            explorerText: {
              figure: contrast(explorerInk, explorerSurface),
              field: contrast(field.color, field.backgroundColor),
              button: contrast(button.color, explorerSurface),
              label: contrast(
                getComputedStyle(groupedHost.querySelector('.usx-viz__field-label')).color,
                explorerSurface
              ),
              legend: contrast(
                getComputedStyle(groupedHost.querySelector('.usx-viz__explorer-heading')).color,
                explorerSurface
              ),
            },
            heatmapText: Math.min(...heatmapAxis, ...heatmapText),
            grouped: Math.min(
              ...Array.from(groupColors, (mark) =>
                contrast(getComputedStyle(mark).fill, groupSurface)
              )
            ),
          };
        });
      }, Object.keys(PRESETS).map(themeSlug));
      for (const result of contrasts) {
        assert.ok(
          result.axis >= 4.5 &&
            result.line >= 3 &&
            result.bar >= 3 &&
            result.focus >= 3 &&
            result.fieldBorder >= 3 &&
            Object.values(result.explorerText).every((value) => value >= 4.5) &&
            result.heatmapText >= 4.5 &&
            result.grouped >= 3,
          JSON.stringify(result)
        );
      }
    }
  );

  await browserTest(
    'forced colors use system foreground and highlight colors',
    async ({ page }) => {
      await page.emulateMedia({
        forcedColors: 'active',
        colorScheme: 'dark',
        reducedMotion: 'reduce',
      });
      const forcedColors = await page.evaluate(() => {
        const sample = document.createElement('span');
        sample.style.color = 'CanvasText';
        sample.style.outlineColor = 'Highlight';
        sample.style.forcedColorAdjust = 'none';
        document.body.append(sample);
        const { color: ink, outlineColor: highlight } = getComputedStyle(sample);
        sample.remove();
        return {
          ink,
          highlight,
          line: getComputedStyle(document.querySelector('#line .usx-viz__line')).stroke,
          mark: getComputedStyle(document.querySelector('#line .usx-viz__mark')).fill,
          selectedBar: getComputedStyle(
            document.querySelector('#grouped .usx-viz__column[data-viz-selected]')
          ).stroke,
        };
      });
      assert.equal(forcedColors.line, forcedColors.ink);
      assert.equal(forcedColors.mark, forcedColors.ink);
      assert.equal(forcedColors.selectedBar, forcedColors.highlight);
    }
  );

  await browserTest(
    'chart components match shared USX styles and inherit scoped theme tokens',
    async ({ page }) => {
      await page.evaluate(() => window.fixture.showCatalogExample('markedLine'));
      const host = page.locator('#catalog');
      const fallbackFamily = await host.evaluate((node) => {
        node.style.setProperty('--usx-font-family', 'initial');
        const family = getComputedStyle(node.querySelector('figure')).fontFamily;
        node.style.removeProperty('--usx-font-family');
        return family;
      });
      assert.equal(fallbackFamily.split(',').at(-1).trim(), 'sans-serif');

      const comparisons = await host.evaluate((node) => {
        const reference = document.createElement('div');
        reference.innerHTML = [
          '<label class="usa-label usx-label">Month <select class="usa-select usx-select"><option>May</option></select></label>',
          '<button class="usa-button usa-button--outline usx-button">Next</button>',
          '<table class="usa-table usx-table"><caption>Reference table</caption><thead><tr><th>Quantity</th></tr></thead><tbody><tr><td>12</td></tr></tbody></table>',
          '<details class="usx-details usx-details--borderless"><summary class="usx-summary"><span class="usx-summary-text">View data</span></summary></details>',
        ].join('');
        node.append(reference);
        const typography = (element) => {
          const {
            fontFamily,
            fontSize,
            fontWeight,
            lineHeight,
            backgroundColor,
            borderColor,
            borderRadius,
          } = getComputedStyle(element);
          return {
            fontFamily,
            fontSize,
            fontWeight,
            lineHeight,
            backgroundColor,
            borderColor,
            borderRadius,
          };
        };
        const roles = [
          ['.usx-viz__field', '.usa-label'],
          ['.usx-viz__select', '.usa-select'],
          ['.usx-viz__step:last-child', '.usa-button'],
          ['.usx-viz__table', '.usa-table'],
          ['.usx-viz__table caption', '.usa-table caption'],
          ['.usx-viz__table thead th', '.usa-table thead th'],
          ['.usx-viz__disclosure .usx-summary-text', '.usx-summary-text'],
        ];
        const results = roles.map(([chart, native]) => ({
          role: native,
          chart: typography(node.querySelector(chart)),
          native: typography(reference.querySelector(native)),
        }));
        reference.remove();
        return results;
      });
      for (const { role, chart, native } of comparisons) assert.deepEqual(chart, native, role);

      const themed = await host.evaluate((node) => {
        node.style.setProperty('--usx-font-family', '"Courier New", monospace');
        node.style.setProperty('--usx-font-family-heading', 'Georgia, serif');
        node.style.setProperty('--usx-font-size-base', '20px');
        node.style.setProperty('--usx-font-size-h2', '36px');
        node.style.setProperty('--usx-font-size-h4', '26px');
        node.style.setProperty('--usx-font-weight-bold', '800');
        const get = (selector) => getComputedStyle(node.querySelector(selector));
        const sizes = {
          summary: get('.usx-viz__summary').fontSize,
          tick: get('.usx-viz__axis text').fontSize,
        };
        const font = [
          '.usx-viz__summary',
          '.usx-viz__axis text',
          '.usx-viz__select',
          '.usx-viz__step',
          '.usx-viz__table',
        ].map((selector) => get(selector).fontFamily);
        const title = get('.usx-viz__title');
        const heading = [title.fontFamily, title.fontSize, title.fontWeight];
        window.fixture.showCatalogExample('kpi');
        const metric = get('.usx-viz__metric-number');
        return {
          sizes,
          font,
          heading,
          metric: [metric.fontFamily, metric.fontSize, metric.fontWeight],
        };
      });
      assert.deepEqual(themed.sizes, { summary: '20px', tick: '17.4px' });
      assert.ok(themed.font.every((family) => family === '"Courier New", monospace'));
      assert.deepEqual(themed.heading, ['Georgia, serif', '26px', '800']);
      assert.deepEqual(themed.metric, ['Georgia, serif', '36px', '800']);
    }
  );
}
