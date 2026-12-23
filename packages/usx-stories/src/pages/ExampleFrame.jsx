import React from 'react';
import Skipnav from '../../../usx-components/src/skipnav/Skipnav.tsx';
import Banner from '../../../usx-components/src/banner/Banner.tsx';
import Header from '../../../usx-components/src/header/Header.tsx';
import Footer from '../../../usx-components/src/footer/Footer.tsx';
import Identifier from '../../../usx-components/src/identifier/Identifier.tsx';
import { headerArgs, footerArgs, identifierArgs } from './commonArgs.js';

export default function ExampleFrame({ children, target = 'example-content' }) {
  return (
    <>
      <Skipnav target={target} />
      <Banner id={`${target}-banner`} ariaLabel="Example banner" />
      <Header id={`${target}-header`} {...headerArgs} />
      {children}
      <Footer
        {...footerArgs}
        signUp={{ ...footerArgs.signUp, emailId: `${target}-footer-email` }}
      />
      <Identifier {...identifierArgs} />
    </>
  );
}
