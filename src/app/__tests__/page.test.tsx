import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

jest.mock('@vercel/analytics', () => ({ track: jest.fn() }));

import Home from '../page';

describe('Home Page', () => {
  it('renderiza headline principal e CTA', () => {
    render(<Home />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Desenvolvedor Front-end \(React\/Next\.js\)/i,
      })
    ).toBeInTheDocument();

    const downloadLinks = screen.getAllByRole('link', { name: /Baixar CV/i });
    expect(downloadLinks.length).toBeGreaterThanOrEqual(1);
  });

  it('exibe métricas e seções principais', () => {
    render(<Home />);

    expect(screen.getByText(/Experiência front-end/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Tecnologia com propósito e estética/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /Ferramentas que domino e exploro/i,
      })
    ).toBeInTheDocument();
  });
});
