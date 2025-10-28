import React from 'react';
import '@testing-library/jest-dom';

jest.mock('next/link', () => {
  function MockLink({ children, href, ...rest }) {
    return (
      <a
        href={typeof href === 'string' ? href : (href?.pathname ?? '#')}
        {...rest}
      >
        {children}
      </a>
    );
  }
  MockLink.displayName = 'MockLink';
  return MockLink;
});
