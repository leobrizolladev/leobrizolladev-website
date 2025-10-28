import { render, screen } from '@testing-library/react';
import { HeroSection } from '../HeroSection';

describe('HeroSection', () => {
  it('renderiza headline atualizada e CTA de download', () => {
    render(<HeroSection />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Desenvolvedor Front-end \(React\/Next\.js\)/i,
      })
    ).toBeInTheDocument();

    const downloadLink = screen.getByRole('link', { name: /Baixar CV/i });
    expect(downloadLink).toHaveAttribute(
      'href',
      '/leonardo-brizolla-cv-2025.pdf'
    );
  });

  it('mantém CTA secundária para contato', () => {
    render(<HeroSection />);

    const contactLink = screen.getByRole('link', { name: /Falar comigo/i });
    expect(contactLink).toHaveAttribute('href', 'mailto:leobrizolla@proton.me');
  });
});
