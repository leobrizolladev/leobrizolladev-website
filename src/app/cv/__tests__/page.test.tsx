import { render, screen } from '@testing-library/react';
import CVPage from '../page';

describe('CV Page', () => {
  it('renderiza seções principais do currículo', () => {
    render(<CVPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Leonardo Brizolla/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Resumo Profissional/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /Competências/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Compass\.uol/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Software Engineer · Front-end/i)
    ).toBeInTheDocument();
  });

  it('disponibiliza download em PDF', () => {
    render(<CVPage />);

    const downloadLink = screen.getByRole('link', { name: /Baixar PDF/i });
    expect(downloadLink).toHaveAttribute(
      'href',
      '/leonardo-brizolla-cv-2025.pdf'
    );
    expect(downloadLink).toHaveAttribute(
      'download',
      'leonardo-brizolla-cv-2025.pdf'
    );
  });
});
