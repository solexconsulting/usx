import React from 'react';
import Button from '../../../../usx-react/src/components/button/Button.tsx';
import buttonConfig from '../../../../usx-react/src/components/button/config.json';
import { buildArgTypes } from '../../utils/storyHelpers.jsx';

const generatedArgTypes = buildArgTypes(buttonConfig.props || {});

export default {
  title: 'React/USWDS/Button',
  component: Button,
  tags: ['USWDS', 'autodocs'],
  layout: 'fullwidth',
  argTypes: generatedArgTypes,
  excludeStories: ['storyDefs', 'renderAllVariants'],
};

// Default variant
export const Default = {
  args: {
    children: 'Default',
    variant: 'primary'
  }
};


export const Download = {
  name: 'Download action',
  args: {
    href: '/liberty-island-notes.txt',
    download: 'Liberty Island notes.txt',
    children: 'Download island notes',
    variant: 'unstyled',
  },
};

export const TagStyledAction = {
  name: 'Button styled as a tag',
  args: {
    children: 'Choose topic',
    variant: 'unstyled',
    className: 'usa-tag usx-tag usx-tag--outline usx-tag--interactive',
    onClick: () => alert('Topic selected'),
  },
  tags: ['USX'],
};

const stateButtons = (variant, extra = {}) => [
  { children: 'Default', variant, ...extra },
  { children: 'Hover', variant, className: 'usa-button--hover', ...extra },
  { children: 'Active', variant, className: 'usa-button--active', ...extra },
  { children: 'Focus', variant, className: 'usa-focus', ...extra },
  { children: 'Disabled', variant, disabled: true, ...extra },
  { children: 'aria-disabled', variant, 'aria-disabled': 'true', ...extra },
];

const allVariantGroups = [
  ...[
    ['Primary', 'primary'],
    ['Secondary', 'secondary'],
    ['Accent Cool', 'accent-cool'],
    ['Accent Warm', 'accent-warm'],
    ['Base', 'base'],
    ['Outline', 'outline'],
  ].map(([heading, variant]) => ({
    heading,
    buttons: [...stateButtons(variant), { children: 'Unstyled button', variant: 'unstyled' }],
  })),
  {
    heading: 'Outline Inverse',
    inverse: true,
    buttons: [
      ...stateButtons('outline', { inverse: true }),
      { children: 'Unstyled button', variant: 'unstyled', inverse: true },
    ],
  },
  {
    heading: 'Big',
    buttons: [
      { children: 'Default', big: true },
      { children: 'Active', big: true, className: 'usa-button--active' },
      { children: 'Disabled', big: true, disabled: true },
      { children: 'aria-disabled', big: true, 'aria-disabled': 'true' },
      { children: 'Unstyled button', big: true, variant: 'unstyled' },
    ],
  },
  { heading: 'Unstyled', buttons: stateButtons('unstyled') },
];

// Shared with the Django stories, which pass in a renderer for the Django-rendered button.
export const renderAllVariants = (renderButton) => (
  <>
    {allVariantGroups.map(({ heading, inverse, buttons }) => {
      const row = buttons.map((props, index) => (
        <React.Fragment key={index}>
          {index > 0 && ' '}
          {renderButton(props)}
        </React.Fragment>
      ));
      return (
        <React.Fragment key={heading}>
          <h3>{heading}</h3>
          {inverse ? (
            <div className="bg-surface-inverse padding-1" style={{ marginLeft: '-1rem', width: 'fit-content' }}>
              {row}
            </div>
          ) : (
            row
          )}
        </React.Fragment>
      );
    })}
  </>
);

export const AllVariants = {
  render: () => renderAllVariants((props) => <Button {...props} />),
};

export const DefaultHover = {
  args: {
    children: 'Hover',
    variant: undefined,
    className: 'usa-button--hover'
  }
};

export const DefaultActive = {
  args: {
    children: 'Active',
    variant: undefined,
    className: 'usa-button--active'
  }
};

export const DefaultFocus = {
  args: {
    children: 'Focus',
    variant: undefined,
    className: 'usa-focus'
  }
};

export const DefaultDisabled = {
  args: {
    children: 'Disabled',
    variant: undefined,
    disabled: true
  }
};

export const DefaultAriaDisabled = {
  args: {
    children: 'aria-disabled',
    variant: undefined,
    'aria-disabled': true
  }
};

export const DefaultUnstyled = {
  args: {
    children: 'Unstyled button',
    variant: 'unstyled',
  }
};

// Secondary variant
export const Secondary = {
  args: {
    children: 'Default',
    variant: 'secondary'
  }
};

export const SecondaryHover = {
  args: {
    children: 'Hover',
    variant: 'secondary',
    className: 'usa-button--hover'
  }
};

export const SecondaryActive = {
  args: {
    children: 'Active',
    variant: 'secondary',
    className: 'usa-button--active'
  }
};

export const SecondaryFocus = {
  args: {
    children: 'Focus',
    variant: 'secondary',
    className: 'usa-focus'
  }
};

export const SecondaryDisabled = {
  args: {
    children: 'Disabled',
    variant: 'secondary',
    disabled: true
  }
};

export const SecondaryAriaDisabled = {
  args: {
    children: 'aria-disabled',
    variant: 'secondary',
    'aria-disabled': true
  }
};

// Accent Cool variant
export const AccentCool = {
  args: {
    children: 'Default',
    variant: 'accent-cool'
  }
};

export const AccentCoolHover = {
  args: {
    children: 'Hover',
    variant: 'accent-cool',
    className: 'usa-button--hover'
  }
};

export const AccentCoolActive = {
  args: {
    children: 'Active',
    variant: 'accent-cool',
    className: 'usa-button--active'
  }
};

export const AccentCoolFocus = {
  args: {
    children: 'Focus',
    variant: 'accent-cool',
    className: 'usa-focus'
  }
};

export const AccentCoolDisabled = {
  args: {
    children: 'Disabled',
    variant: 'accent-cool',
    disabled: true
  }
};

export const AccentCoolAriaDisabled = {
  args: {
    children: 'aria-disabled',
    variant: 'accent-cool',
    'aria-disabled': true
  }
};

// Accent Warm variant
export const AccentWarm = {
  args: {
    children: 'Default',
    variant: 'accent-warm'
  }
};

export const AccentWarmHover = {
  args: {
    children: 'Hover',
    variant: 'accent-warm',
    className: 'usa-button--hover'
  }
};

export const AccentWarmActive = {
  args: {
    children: 'Active',
    variant: 'accent-warm',
    className: 'usa-button--active'
  }
};

export const AccentWarmFocus = {
  args: {
    children: 'Focus',
    variant: 'accent-warm',
    className: 'usa-focus'
  }
};

export const AccentWarmDisabled = {
  args: {
    children: 'Disabled',
    variant: 'accent-warm',
    disabled: true
  }
};

export const AccentWarmAriaDisabled = {
  args: {
    children: 'aria-disabled',
    variant: 'accent-warm',
    'aria-disabled': true
  }
};

// Base variant
export const Base = {
  args: {
    children: 'Default',
    variant: 'base'
  }
};

export const BaseHover = {
  args: {
    children: 'Hover',
    variant: 'base',
    className: 'usa-button--hover'
  }
};

export const BaseActive = {
  args: {
    children: 'Active',
    variant: 'base',
    className: 'usa-button--active'
  }
};

export const BaseFocus = {
  args: {
    children: 'Focus',
    variant: 'base',
    className: 'usa-focus'
  }
};

export const BaseDisabled = {
  args: {
    children: 'Disabled',
    variant: 'base',
    disabled: true
  }
};

export const BaseAriaDisabled = {
  args: {
    children: 'aria-disabled',
    variant: 'base',
    'aria-disabled': true
  }
};

// Outline variant
export const Outline = {
  args: {
    children: 'Default',
    variant: 'outline'
  }
};

export const OutlineHover = {
  args: {
    children: 'Hover',
    variant: 'outline',
    className: 'usa-button--hover'
  }
};

export const OutlineActive = {
  args: {
    children: 'Active',
    variant: 'outline',
    className: 'usa-button--active'
  }
};

export const OutlineFocus = {
  args: {
    children: 'Focus',
    variant: 'outline',
    className: 'usa-focus'
  }
};

export const OutlineDisabled = {
  args: {
    children: 'Disabled',
    variant: 'outline',
    disabled: true
  }
};

export const OutlineAriaDisabled = {
  args: {
    children: 'aria-disabled',
    variant: 'outline',
    'aria-disabled': true
  }
};

export const OutlineInverse = {
  render: () => (
    <div className="bg-surface-inverse padding-1">
      <Button variant="outline" inverse>Default</Button>
    </div>
  )
}

export const OutlineInverseHover = {
  render: () => (
    <div className="bg-surface-inverse padding-1">
      <Button variant="outline" inverse className="usa-button--hover">Hover</Button>
    </div>
  )
}

export const OutlineInverseActive = {
  render: () => (
    <div className="bg-surface-inverse padding-1">
      <Button variant="outline" inverse className="usa-button--active">Active</Button>
    </div>
  )
}

export const OutlineInverseFocus = {
  render: () => (
    <div className="bg-surface-inverse padding-1">
      <Button variant="outline" inverse className="usa-focus">Focus</Button>
    </div>
  )
}

export const OutlineInverseDisabled = {
  args: {
    children: 'Disabled',
    variant: 'outline',
    inverse: true,
    disabled: true
  },
  render: (args) => (
    <div className="bg-surface-inverse padding-1">
      <Button {...args} />
    </div>
  )
};

export const OutlineInverseAriaDisabled = {
  args: {
    children: 'aria-disabled',
    variant: 'outline',
    inverse: true,
    'aria-disabled': true
  },
  render: (args) => (
    <div className="bg-surface-inverse padding-1">
      <Button {...args} />
    </div>
  )
};

// Big button
export const Big = {
  args: {
    children: 'Default',
    big: true
  }
};

export const BigDisabled = {
  args: {
    children: 'Disabled',
    big: true,
    disabled: true
  }
};

export const BigAriaDisabled = {
  args: {
    children: 'aria-disabled',
    big: true,
    'aria-disabled': true
  }
};

export const BigUnstyled = {
  args: {
    children: 'Unstyled button',
    big: true,
    variant: 'unstyled',
  }
};

export const Tight = {
  args: { children: 'Tight', variant: 'primary', tighten: true },
  tags: ['USX'],
};

export const BigTight = {
  args: { ...Tight.args, children: 'Big tight', big: true },
  tags: ['USX'],
};

const iconOnlyArgs = {
  variant: 'primary',
  iconProps: [{ name: 'search' }],
  extraAttributes: { 'aria-label': 'Search' },
};

export const IconOnly = { args: iconOnlyArgs };
export const IconOnlyTight = { args: { ...iconOnlyArgs, tighten: true }, tags: ['USX'] };
export const IconOnlyBig = { args: { ...iconOnlyArgs, big: true } };
export const IconOnlyBigTight = {
  args: { ...iconOnlyArgs, big: true, tighten: true },
  tags: ['USX'],
};
export const IconOnlyGhost = { args: { ...iconOnlyArgs, ghost: true }, tags: ['USX'] };

export const MultipleIcons = {
  args: {
    children: 'Multiple icons',
    variant: 'primary',
    iconProps: [
      { name: 'star', position: 'left' },
      { name: 'arrow_back', position: 'left' },
      { name: 'arrow_forward', position: 'right' },
      { name: 'file_download', position: 'right' }
    ]
  },
};

export const Ghost = {
  args: {
    children: 'Ghost',
    ghost: true
  },
  tags: ['USX'],
};

export const GhostPrimary = {
  args: {
    children: 'Primary Ghost',
    variant: 'primary',
    ghost: true,
  },
  tags: ['USX'],
};

export const GhostSecondary = {
  args: {
    children: 'Secondary Ghost',
    variant: 'secondary',
    ghost: true,
  },
  tags: ['USX'],
};

export const GhostAccentCool = {
  args: {
    children: 'Accent Cool Ghost',
    variant: 'accent-cool',
    ghost: true,
  },
  tags: ['USX'],
};

export const GhostAccentWarm = {
  args: {
    children: 'Accent Warm Ghost',
    variant: 'accent-warm',
    ghost: true,
  },
  tags: ['USX'],
};

export const GhostBase = {
  args: {
    children: 'Base Ghost',
    variant: 'base',
    ghost: true,
  },
  tags: ['USX'],
};

export const GhostInverse = {
  args: {
    children: 'Inverse Ghost',
    inverse: true,
    ghost: true,
  },
  tags: ['USX'],
  render: (args) => (
    <div className="bg-surface-inverse padding-1">
      <Button {...args} />
    </div>
  )
}

export const GhostDisabled = {
  args: {
    children: 'Ghost Disabled',
    variant: 'primary',
    ghost: true,
    disabled: true
  },
  tags: ['USX'],
};

export const GhostAriaDisabled = {
  args: {
    children: 'Ghost aria-disabled',
    variant: 'primary',
    ghost: true,
    'aria-disabled': true
  },
  tags: ['USX'],
};

export const GhostWithIcon = {
  args: {
    children: 'Ghost with icon',
    variant: 'primary',
    ghost: true,
    iconProps: [{ name: 'arrow_back', size: 2 }]
  },
  tags: ['USX'],
};

export const Loading = {
  args: {
    children: 'Loading',
    variant: 'primary',
    loading: true
  },
  tags: ['USX'],
};

export const LoadingDisabled = {
  args: {
    children: 'Loading',
    variant: 'primary',
    loading: true,
    disabled: true
  },
  tags: ['USX'],
};

export const storyDefs = {
  Default: buttonConfig.default,
  DefaultHover: DefaultHover.args,
  DefaultActive: DefaultActive.args,
  DefaultFocus: DefaultFocus.args,
  DefaultDisabled: DefaultDisabled.args,
  DefaultAriaDisabled: DefaultAriaDisabled.args,
  DefaultUnstyled: DefaultUnstyled.args,

  Secondary: Secondary.args,
  SecondaryHover: SecondaryHover.args,
  SecondaryActive: SecondaryActive.args,
  SecondaryFocus: SecondaryFocus.args,
  SecondaryDisabled: SecondaryDisabled.args,
  SecondaryAriaDisabled: SecondaryAriaDisabled.args,

  AccentCool: AccentCool.args,
  AccentCoolHover: AccentCoolHover.args,
  AccentCoolActive: AccentCoolActive.args,
  AccentCoolFocus: AccentCoolFocus.args,
  AccentCoolDisabled: AccentCoolDisabled.args,
  AccentCoolAriaDisabled: AccentCoolAriaDisabled.args,

  AccentWarm: AccentWarm.args,
  AccentWarmHover: AccentWarmHover.args,
  AccentWarmActive: AccentWarmActive.args,
  AccentWarmFocus: AccentWarmFocus.args,
  AccentWarmDisabled: AccentWarmDisabled.args,
  AccentWarmAriaDisabled: AccentWarmAriaDisabled.args,

  Base: Base.args,
  BaseHover: BaseHover.args,
  BaseActive: BaseActive.args,
  BaseFocus: BaseFocus.args,
  BaseDisabled: BaseDisabled.args,
  BaseAriaDisabled: BaseAriaDisabled.args,

  Outline: Outline.args,
  OutlineHover: OutlineHover.args,
  OutlineActive: OutlineActive.args,
  OutlineFocus: OutlineFocus.args,
  OutlineDisabled: OutlineDisabled.args,
  OutlineAriaDisabled: OutlineAriaDisabled.args,
  OutlineInverse: { children: 'Default', variant: 'outline', inverse: true },
  OutlineInverseHover: { children: 'Hover', variant: 'outline', inverse: true, className: 'usa-button--hover' },
  OutlineInverseActive: { children: 'Active', variant: 'outline', inverse: true, className: 'usa-button--active' },
  OutlineInverseFocus: { children: 'Focus', variant: 'outline', inverse: true, className: 'usa-focus' },
  OutlineInverseDisabled: OutlineInverseDisabled.args,
  OutlineInverseAriaDisabled: OutlineInverseAriaDisabled.args,

  Big: Big.args,
  BigDisabled: BigDisabled.args,
  BigAriaDisabled: BigAriaDisabled.args,
  BigUnstyled: BigUnstyled.args,
  Tight: Tight.args,
  BigTight: BigTight.args,
  IconOnly: IconOnly.args,
  IconOnlyTight: IconOnlyTight.args,
  IconOnlyBig: IconOnlyBig.args,
  IconOnlyBigTight: IconOnlyBigTight.args,
  IconOnlyGhost: IconOnlyGhost.args,

  Ghost: Ghost.args,
  GhostPrimary: GhostPrimary.args,
  GhostSecondary: GhostSecondary.args,
  GhostAccentCool: GhostAccentCool.args,
  GhostAccentWarm: GhostAccentWarm.args,
  GhostBase: GhostBase.args,
  GhostInverse: GhostInverse.args,
  GhostDisabled: GhostDisabled.args,
  GhostAriaDisabled: GhostAriaDisabled.args,
  GhostWithIcon: GhostWithIcon.args,

  MultipleIcons: MultipleIcons.args,
  Loading: Loading.args,
  LoadingDisabled: LoadingDisabled.args,
};
