import React from 'react';
import reactSnapshot from '../../../../usx-react/src/components/swap/swap.react-snapshot.html?raw';
import djangoSnapshot from '../../../../usx-react/src/components/swap/swap.django-snapshot.html?raw';
import { expect, fn, userEvent, waitFor } from 'storybook/test';
import Swap from '../../../../usx-react/src/components/swap/Swap.tsx';
import { storyDefs } from './Swap.React.stories.jsx';
import { createAllVariantsPlay } from '../../utils/playHelpers.js';
import { componentInit } from '../../utils/storyHelpers.jsx';

export default {
  title: 'HTML/USX/Swap',
  tags: ['USX', 'autodocs'],
  decorators: componentInit('swap'),
};

// Story keys read "Default - Icon"; the section title drops the dash.
const titleOf = (key) => key.replace(/\s*-\s*/g, ' ');
const visible = (element) => {
  const { opacity, visibility, display } = getComputedStyle(element);
  return display !== 'none' && visibility !== 'hidden' && Number(opacity) > 0.5;
};

const checkSwap = (def) => async (swap) => {
  await expect(swap.tagName).toBe(def.as === 'button' ? 'BUTTON' : 'LABEL');
  await expect(swap).toHaveClass('usx-swap');
  for (const variant of ['active', 'rotate', 'flip']) {
    await (variant === def.variant ? expect(swap) : expect(swap).not).toHaveClass(
      `usx-swap--${variant}`
    );
  }
  const input = swap.querySelector('input[type="checkbox"]');
  const on = swap.querySelector('.usx-swap-on');
  const off = swap.querySelector('.usx-swap-off');
  await expect(input !== null).toBe(def.as !== 'button' && def.includeInput !== false);
  await expect(on).toBeTruthy();
  await expect(off).toBeTruthy();
  if (typeof def.onContent === 'string') {
    await expect(on).toHaveTextContent(def.onContent);
    await expect(off).toHaveTextContent(def.offContent);
  } else if (def.onContent) {
    // Icon content: the two states show different icons or colours.
    await expect(on.innerHTML).not.toBe(off.innerHTML);
  }

  if (def.as === 'button') {
    await waitFor(() => expect(swap).toHaveAttribute('data-enhanced', 'true'));
    await expect(swap).toHaveAttribute('aria-pressed', String(!!def.defaultPressed));
    await waitFor(() =>
      expect([visible(on), visible(off)]).toEqual([!!def.defaultPressed, !def.defaultPressed])
    );
    let clicks = 0;
    swap.addEventListener('click', () => {
      clicks += 1;
    });
    await userEvent.click(swap);
    await expect(swap).toHaveAttribute('aria-pressed', String(!def.defaultPressed));
    await waitFor(() =>
      expect([visible(on), visible(off)]).toEqual([!def.defaultPressed, !!def.defaultPressed])
    );
    await userEvent.click(swap);
    await expect(swap).toHaveAttribute('aria-pressed', String(!!def.defaultPressed));
    await expect(clicks).toBe(2);
    return;
  }

  if (!input) {
    // The active variant has no input and should stay on.
    await waitFor(() => expect([visible(on), visible(off)]).toEqual([true, false]));
    return;
  }

  // Flip turns the content over rather than fading it, so its state shows in the transform.
  const flips = def.variant === 'flip';
  const turn = () => [on, off].map((element) => getComputedStyle(element).transform);
  const before = turn();
  const initiallyChecked = def.inputChecked ?? def.inputDefaultChecked ?? false;
  await expect(input.checked).toBe(initiallyChecked);
  if (!flips) await waitFor(() => expect([visible(on), visible(off)]).toEqual([initiallyChecked, !initiallyChecked]));

  // Clicking flips the checkbox and which content shows, and clicking again flips it back.
  await userEvent.click(swap);
  await expect(input.checked).toBe(!initiallyChecked);
  if (flips) await waitFor(() => expect(turn()).not.toEqual(before));
  else await waitFor(() => expect([visible(on), visible(off)]).toEqual([!initiallyChecked, initiallyChecked]));
  await userEvent.click(swap);
  await expect(input.checked).toBe(initiallyChecked);
  if (flips) await waitFor(() => expect(turn()).toEqual(before));
  else await waitFor(() => expect([visible(on), visible(off)]).toEqual([initiallyChecked, !initiallyChecked]));
};

const play = createAllVariantsPlay(
  Object.fromEntries(Object.entries(storyDefs).map(([key, def]) => [titleOf(key), checkSwap(def)]))
);

export const AllVariantsReact = {
  name: 'All Variants (React)',
  parameters: {
    docs: {
      source: {
        code: reactSnapshot,
      },
    },
  },
  render: () => {
    return <div dangerouslySetInnerHTML={{ __html: reactSnapshot }} />;
  },
  play,
};

export const AllVariantsDjango = {
  name: 'All Variants (Django)',
  parameters: {
    docs: {
      source: {
        code: djangoSnapshot,
      },
    },
  },
  render: () => {
    return <div dangerouslySetInnerHTML={{ __html: djangoSnapshot }} />;
  },
  play,
};

export const ButtonClickCallback = {
  args: { ...storyDefs['Button - Text'], onClick: fn() },
  render: (args) => <Swap {...args} />,
  play: async ({ args, canvasElement }) => {
    const button = canvasElement.querySelector('button.usx-swap');
    await waitFor(() => expect(button).toHaveAttribute('data-enhanced', 'true'));
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(button).toHaveAttribute('aria-pressed', 'true');
  },
};
