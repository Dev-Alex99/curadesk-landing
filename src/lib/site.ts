export const SITE = {
  name: 'CuraDesk',
  url: 'https://curadesk.com.br',
  appUrl: 'https://app.curadesk.com.br',
  whatsappNumber: '5573982318417',
  whatsappDisplay: '+55 (73) 98231-8417',
  title: 'CuraDesk — Gestão clínica e prontuário eletrônico para clínicas brasileiras',
  description:
    'Plataforma multiclínica de gestão clínica e prontuário eletrônico: recepção com painel na TV, evolução SOAP, curvas da OMS, prontuário sigiloso de psicologia (CFP) e dados hospedados no Brasil.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
