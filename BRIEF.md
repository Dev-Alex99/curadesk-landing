# Brief: landing comercial de CuraDesk (curadesk.com.br)

## Objetivo
Página de venta de **CuraDesk**, plataforma de gestión clínica y prontuário eletrônico para clínicas brasileñas (multi-clínica, SaaS). Público: dueños y administradores de clínicas pequeñas y medianas (pediatría, ginecología, alergología, psicología, clínica general) en Brasil. Objetivo de conversión: **solicitar una demostración** (formulario o WhatsApp).

## Reglas
- Textos de la página en **portugués de Brasil**, tono cercano y profesional.
- **Nada inventado:** ni testimonios, ni logos de clientes, ni cifras de usuarios, ni certificaciones (no decir "certificado SBIS/CFM"). Precios: dejar una sección "Planos" con "Fale com a gente" hasta que Alejandro defina precios.
- LGPD: política de privacidad y aviso de cookies; no usar trackers sin consentimiento.
- La app real vive en `https://app.curadesk.com.br`: botón "Entrar" arriba a la derecha apunta ahí.

## Marca (decidida el 2026-12-11: "B · Acolhida")
- SVGs en esta carpeta: `b-acolhida-mark.svg`, `-lockup.svg`, `-mono-*.svg`, `-dark.svg`. Símbolo: un arco de entrada con la puerta iluminada (la clínica empieza en la acogida).
- Colores: jade (primario) + lavanda (acento); neutros cálidos. Los valores exactos están en el repo de la app: `src/lib/brand/tokens.ts` y `src/app/globals.css`.
- Tipografía: **Sora** (títulos) + **IBM Plex Sans** (texto), Google Fonts.

## Lo que hace CuraDesk hoy (solo esto se puede anunciar)
- Recepción: agenda del día, check-in, sala de espera por estado, prioridades legales, panel de llamada en TV.
- Atención médica: evolución SOAP, CID-10/CIAP-2, recetas y documentos en PDF con la identidad de cada clínica y código de verificación.
- Datos clínicos estructurados: signos vitales, curvas de crecimiento OMS en pediatría, formularios por especialidad.
- Psicología: prontuário aislado y cifrado, solo accesible por la psicóloga (CFP).
- Seguridad: verificación en dos etapas, auditoría de cada acceso a datos clínicos, registros firmados inmutables, datos alojados en Brasil.
- Multi-clínica: cada clínica con sus datos totalmente separados; un profesional puede trabajar en varias.

## Técnica y despliegue
- Proyecto **separado** del repo de la app (repo nuevo `curadesk-landing`). Sitio estático (Astro o Next.js export), rápido (LCP < 2 s en móvil), accesible (WCAG AA), responsive.
- Se desplegará en el mismo VPS con Coolify en `curadesk.com.br` y `www`; el despliegue lo hace Claude Code (cuando esté listo, avisar y dar la URL del repo). Incluir `Dockerfile` o salida estática servible.
- SEO básico: título, descripción, Open Graph con imagen, `sitemap.xml`, `robots.txt`.

## Secciones sugeridas
Hero (qué es + CTA demo) · Problema/solución · Funcionalidades por rol (recepción, médico, psicóloga, administración) · Seguridad y LGPD · Especialidades · Planos · FAQ · Contacto/Demo · Rodapé (CNPJ cuando exista, privacidad, contacto).

## Preguntas abiertas (para Alejandro)
WhatsApp/email de contacto para demos, CNPJ de la empresa, precios.
