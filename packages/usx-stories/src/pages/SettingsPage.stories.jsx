import React, { useState } from 'react';
import Skipnav from '../../../usx-components/src/skipnav/Skipnav.tsx';
import Banner from '../../../usx-components/src/banner/Banner.tsx';
import MiscBanner from '../../../usx-components/src/misc-banner/MiscBanner.tsx';
import Header from '../../../usx-components/src/header/Header.tsx';
import Footer from '../../../usx-components/src/footer/Footer.tsx';
import Alert from '../../../usx-components/src/alert/Alert.tsx';
import ButtonGroup from '../../../usx-components/src/button-group/ButtonGroup.tsx';
import CheckboxGroup from '../../../usx-components/src/checkbox-group/CheckboxGroup.tsx';
import Fieldset from '../../../usx-components/src/fieldset/Fieldset.tsx';
import Identifier from '../../../usx-components/src/identifier/Identifier.tsx';
import Input from '../../../usx-components/src/input/Input.tsx';
import Layout from '../../../usx-components/src/layout/Layout.tsx';
import Page from '../../../usx-components/src/page/Page.tsx';
import Select from '../../../usx-components/src/select/Select.tsx';
import Section from '../../../usx-components/src/section/Section.tsx';
import SideNav from '../../../usx-components/src/sidenav/SideNav.tsx';
import { headerArgs, footerArgs, identifierArgs, miscBannerArgs } from './commonArgs.js';

export default {
    id: 'examples-data-collection', title: 'Pages/Data Collection',
    parameters: {
        layout: 'fullscreen',
    },
};

function SettingsExample() {
    const [saved, setSaved] = useState(false);

    return (
        <>
            <Skipnav target="settings-page-example" />
            <Banner id="example-1-banner" ariaLabel="Example banner" />
            <MiscBanner {...miscBannerArgs} />
            <Header id="settings-header" {...headerArgs} />
            <Layout
                variant="grid"
                leftSidebar={
                    <SideNav
                        items={[
                            { text: 'Personal Information', href: '#personal-information' },
                            { text: 'Notification Preferences', href: '#notification-preferences' },
                        ]}
                        sticky={true}
                    />
                }
            >
                <Page as="div" id="settings-page-example" title="Settings">
                    <Section title="Profile Settings">
                        {saved && (
                            <Alert
                                variant="success"
                                heading="Settings Updated"
                                className="margin-bottom-4"
                            >
                              Your profile settings have been successfully updated.
                            </Alert>
                        )}

                        <form
                            className="usa-form maxw-tablet"
                            onChange={() => setSaved(false)}
                            onSubmit={(event) => {
                                event.preventDefault();
                                setSaved(true);
                            }}
                            onReset={() => setSaved(false)}
                        >
                            <Fieldset id="personal-information" legend="Personal Information" largeLegend={true}>
                                <Input
                                    id="display-name"
                                    name="displayName"
                                    label="Display Name"
                                    type="text"
                                    defaultValue="John Doe"
                                />

                                <Input
                                    id="email"
                                    name="email"
                                    label="Email Address"
                                    type="email"
                                    defaultValue="john.doe@example.com"
                                />

                                <div className="margin-bottom-3">
                                    <Select
                                        id="timezone"
                                        name="timezone"
                                        label="Timezone"
                                        options={[
                                            { value: 'America/New_York', label: 'Eastern Time (ET)' },
                                            { value: 'America/Chicago', label: 'Central Time (CT)' },
                                            { value: 'America/Denver', label: 'Mountain Time (MT)' },
                                            { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
                                            { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
                                            { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)' },
                                        ]}
                                        defaultValue="America/New_York"
                                    />
                                </div>

                                <div className="margin-bottom-3">
                                    <Select
                                        id="language"
                                        name="language"
                                        label="Language"
                                        options={[
                                            { value: 'en', label: 'English' },
                                            { value: 'es', label: 'Español' },
                                            { value: 'fr', label: 'Français' },
                                            { value: 'de', label: 'Deutsch' },
                                            { value: 'ja', label: '日本語' },
                                        ]}
                                        defaultValue="en"
                                    />
                                </div>

                                <CheckboxGroup
                                    id="notification-preferences"
                                    name="notifications"
                                    legend="Notification Preferences"
                                    tile
                                    checkboxProps={[
                                        {
                                            id: 'email-notifications',
                                            value: 'email',
                                            label: 'Email notifications',
                                            description: 'Receive important updates via email',
                                            defaultChecked: true,
                                        },
                                        {
                                            id: 'marketing-emails',
                                            value: 'marketing',
                                            label: 'Marketing emails',
                                            description: 'Receive promotional content and newsletters',
                                        },
                                        {
                                            id: 'security-alerts',
                                            value: 'security',
                                            label: 'Security alerts',
                                            description: 'Get notified about security-related events',
                                            defaultChecked: true,
                                        },
                                    ]}
                                />

                                <div className="margin-top-4">
                                    <ButtonGroup
                                        buttonProps={[
                                            { children: 'Save Changes', variant: 'primary', type: 'submit' },
                                            { children: 'Reset to Defaults', variant: 'secondary', type: 'reset' },
                                        ]}
                                    />
                                </div>
                            </Fieldset>
                        </form>
                    </Section>
                </Page>
            </Layout>
            <Footer {...footerArgs} signUp={{ ...footerArgs.signUp, emailId: 'footer-email-settings' }} />
            <Identifier {...identifierArgs} />
        </>
    );
}

export const SettingsPage = {
    render: () => <SettingsExample />,
};
