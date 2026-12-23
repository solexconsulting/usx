import React from 'react';
import Skipnav from '../../../usx-components/src/skipnav/Skipnav.tsx';
import Banner from '../../../usx-components/src/banner/Banner.tsx';
import MiscBanner from '../../../usx-components/src/misc-banner/MiscBanner.tsx';
import Header from '../../../usx-components/src/header/Header.tsx';
import Footer from '../../../usx-components/src/footer/Footer.tsx';
import Identifier from '../../../usx-components/src/identifier/Identifier.tsx';
import Button from '../../../usx-components/src/button/Button.tsx';
import Card from '../../../usx-components/src/card/Card.tsx';
import Checkbox from '../../../usx-components/src/checkbox/Checkbox.tsx';
import CheckboxGroup from '../../../usx-components/src/checkbox-group/CheckboxGroup.tsx';
import Fieldset from '../../../usx-components/src/fieldset/Fieldset.tsx';
import Input from '../../../usx-components/src/input/Input.tsx';
import Layout from '../../../usx-components/src/layout/Layout.tsx';
import Page from '../../../usx-components/src/page/Page.tsx';
import Prose from '../../../usx-components/src/prose/Prose.tsx';
import Section from '../../../usx-components/src/section/Section.tsx';
import TextArea from '../../../usx-components/src/text-area/TextArea.tsx';
import { headerArgs, footerArgs, identifierArgs, miscBannerArgs } from './commonArgs.js';

export default {
  id: 'examples-data-collection', title: 'Pages/Data Collection',
  parameters: {
    layout: 'fullscreen',
  },
};

export const ContactForm = {
  render: () => (
    <>
      <Skipnav target="contact-form-example" />
      <Banner
        id="example-1-banner"
        ariaLabel="Example banner"
      />
      <MiscBanner {...miscBannerArgs} />
      <Header
        id="contact-header"
        {...headerArgs}
      />
      <Layout
        variant="grid"
        rightSidebar={
          <Card
            title="Contact Details"
            className="margin-top-5 margin-x-neg-1"
            description={
              <Prose>
                <p><strong>Phone:</strong> (555) 123-4567</p>
                <p><strong>Email:</strong> info@example.com</p>
                <p><strong>Address:</strong><br />
                  123 Main Street<br />
                  Anytown, USA 12345</p>
              </Prose>
            }
          />
        }
      >
        <Page id="contact-form-example" title="Contact Us">
          <p className="text-intro maxw-tablet margin-bottom-3">Get in touch with our team for any questions or support.</p>

          <Section>
            <form className="usa-form maxw-tablet">
              <Fieldset legend="Contact Information" largeLegend={true}>
                <div className="grid-row grid-gap">
                  <div className="tablet:grid-col-6">
                    <Input
                      id="first-name"
                      name="firstName"
                      label="First name"
                      type="text"
                      autoComplete="given-name"
                      required
                    />
                  </div>
                  <div className="tablet:grid-col-6">
                    <Input
                      id="last-name"
                      name="lastName"
                      label="Last name"
                      type="text"
                      autoComplete="family-name"
                      required
                    />
                  </div>
                </div>

                <Input
                  id="email"
                  name="email"
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  required
                />

                <Input
                  id="phone"
                  name="phone"
                  label="Phone number"
                  type="tel"
                  autoComplete="tel"
                />

                <Input
                  id="subject"
                  name="subject"
                  label="Subject"
                  type="text"
                  required
                />

                <TextArea
                  id="message"
                  name="message"
                  label="Message"
                  rows={6}
                  required
                />

                <CheckboxGroup
                  id="referral-sources"
                  name="referral"
                  legend="How did you hear about us?"
                  checkboxProps={[
                    { id: 'referral-website', value: 'website', label: 'Website' },
                    { id: 'referral-social', value: 'social', label: 'Social media' },
                    { id: 'referral-friend', value: 'friend', label: 'Friend or colleague' },
                    { id: 'referral-other', value: 'other', label: 'Other' },
                  ]}
                />

                <Checkbox
                  id="newsletter"
                  name="newsletter"
                  value="subscribe"
                  label="Subscribe to our newsletter"
                  description="Get updates about our latest news and events."
                />

                <Button type="submit" variant="primary">Send Message</Button>
              </Fieldset>
            </form>
          </Section>
        </Page>
      </Layout>
      <Footer {...footerArgs} signUp={{ ...footerArgs.signUp, emailId: 'footer-email-contact' }} />
      <Identifier {...identifierArgs} />
    </>
  ),
};
