import { test } from 'node:test';
import { testCatalog } from './browser/catalog.mjs';
import { testComposition } from './browser/composition.mjs';
import { testDataAndLifecycle } from './browser/data-and-lifecycle.mjs';
import { browserPath, startBrowserTests } from './browser/fixture.mjs';
import { testInteraction } from './browser/interaction.mjs';
import { testMaps } from './browser/maps.mjs';
import { testReflow } from './browser/reflow.mjs';
import { testThemes } from './browser/themes.mjs';

test(
  'USX Viz in Chromium',
  { skip: !browserPath && 'Install Playwright Chromium or set PLAYWRIGHT_CHROMIUM_PATH.' },
  async (context) => {
    const browserTest = await startBrowserTests(context);

    await testDataAndLifecycle(browserTest);
    await testCatalog(browserTest);
    await testReflow(browserTest);
    await testThemes(browserTest);
    await testInteraction(browserTest);
    await testMaps(browserTest);
    await testComposition(browserTest);
  }
);
