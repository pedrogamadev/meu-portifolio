import type { Case } from './types'

export const curriculoclaro: Case = {
  id: 'curriculoclaro',
  group: 'outros',
  published: true,
  order: 3,
  title: 'Currículo Claro',
  tagline: {
    pt: 'Ferramenta web para montar currículos claros, objetivos e ATS-friendly com foco em simplicidade e legibilidade.',
    en: 'Web tool to build clear, objective, ATS-friendly resumes focused on simplicity and readability.',
  },
  status: { pt: 'Em produção', en: 'Live' },
  links: {
    url: 'https://curriculo-claro.vercel.app/',
    github: 'https://github.com/pedrogamadev/Curriculo-Claro',
  },
  repos: [],
  kpis: [],
  roles: [
    { pt: 'Currículo legível por ATS', en: 'ATS-readable resume' },
    { pt: 'PDF gerado no navegador', en: 'PDF generated in the browser' },
    { pt: 'Interface com shadcn/ui', en: 'Interface with shadcn/ui' },
  ],
  decisions: [],
  media: [
    {
      type: 'image',
      src: 'curriculoclaro/1.png',
      alt: {
        pt: 'Editor do Currículo Claro com formulário de contato e prévia do currículo',
        en: 'Currículo Claro editor with contact form and resume preview',
      },
      mock: false,
    },
  ],
  stack: ['React', 'TypeScript', 'Shadcn/UI', 'Tailwind CSS'],
  deepDive: {
    pt: `O Currículo Claro surgiu da observação de que a maioria das ferramentas de criação de currículos prioriza design excessivo em detrimento da leitura por sistemas ATS (Applicant Tracking System) — o software que filtra candidatos antes de chegarem ao recrutador humano.

A ferramenta guia o usuário em seções claras — dados pessoais, experiências, formação e habilidades — com formatação limpa e exportação em PDF otimizado para triagem automatizada.

A interface foi construída com React, TypeScript, Shadcn/UI e Tailwind CSS. Toda a geração do PDF acontece direto no navegador, sem necessidade de backend.

## Para quem foi pensado

Profissionais em busca de recolocação ou novos desafios que querem garantir que seu currículo passe pelos filtros automáticos e chegue ao RH.

## Para quem é viável

Qualquer candidato, especialmente em tecnologia, administração e marketing, onde empresas maiores usam ATS para triagem. Ideal para quem não quer depender de designers ou templates pesados.`,
    en: `Currículo Claro came from observing that most resume-building tools prioritize excessive design over readability by ATS (Applicant Tracking System) software — the tool that filters candidates before they reach a human recruiter.

The tool guides users through clear sections — personal info, experience, education, and skills — with clean formatting and PDF export optimized for automated screening.

The interface was built with React, TypeScript, Shadcn/UI, and Tailwind CSS. All PDF generation happens in the browser, with no backend required.

## Who it was designed for

Professionals looking for new opportunities who want to make sure their resume gets past automated filters and reaches the hiring team.

## Who it works for

Any job seeker, especially in tech, business, and marketing, where larger companies use ATS for screening. Ideal for those who don't want to rely on designers or heavy templates.`,
  },
}
