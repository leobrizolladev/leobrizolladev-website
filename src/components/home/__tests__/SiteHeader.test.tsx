import { render, screen } from '@testing-library/react';
import { SiteHeader } from '../SiteHeader';

describe('SiteHeader', () => {
  it('exibe CTA para download do CV com atributo download', () => {
    render(<SiteHeader />);

    const downloadLink = screen.getByRole('link', { name: /Baixar CV/i });
    expect(downloadLink).toHaveAttribute(
      'href',
      '/leonardo-brizolla-cv-2025.pdf'
    );
    expect(downloadLink).toHaveAttribute(
      'download',
      'leonardo-brizolla-cv-2025.pdf'
    );
  });

  it('usa e-mail atualizado no botão de contato', () => {
    render(<SiteHeader />);

    const contactLinks = screen.getAllByRole('link', { name: /Contato/i });
    const mailLink = contactLinks.find((link) =>
      link.getAttribute('href')?.startsWith('mailto:')
    );
    if (!mailLink) {
      throw new Error('Link de contato com mailto não encontrado');
    }
    expect(mailLink).toHaveAttribute('href', 'mailto:leobrizolla@proton.me');
  });
});
