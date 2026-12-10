import type { Certification } from '../../types/certification'

export const cursoIntroductorio: Certification = {
  id: 'sena-introductorio-fpi',
  title: 'Curso Introductorio a la Formación Profesional Integral',
  shortTitle: 'Formación Profesional Integral',
  category: 'course',
  categoryLabel: 'Curso Complementario',
  institution: 'SENA - Servicio Nacional de Aprendizaje',
  campus: 'Centro de Servicios y Gestión Empresarial (Regional Antioquia)',
  city: 'Medellín, Colombia',
  issuedDate: '16/10/2023',
  registerNumber: '94171080',
  totalHours: 40,
  evaluationScore: 4.5,
  evaluationLabel: 'Apto (A) · Equivalencia 4.5',
  verificationPortalUrl: 'http://certificados.sena.edu.co',
  summary:
    'Fundamentación metodológica del modelo de formación profesional integral por competencias del SENA, proyecto de vida y aprendizaje autónomo orientado al sector productivo.',
  highlights: [
    'Intensidad horaria certificada de 40 horas.',
    'Evaluación aprobatoria Apto (A) con equivalencia numérica de 4.5.',
    'Registro oficial SENA N.° 94171080 del 16 de octubre de 2023.',
  ],
  skills: [
    'Aprendizaje por Competencias',
    'Autogestión',
    'Ética Profesional',
    'Trabajo Colaborativo',
  ],
  documents: [
    {
      code: '9402002856201CC1004640647C',
      kind: 'certificate',
      label: 'Certificado de Formación',
      registerNumber: '94171080',
      issuedDate: '16/10/2023',
      signerName: 'Rubén Darío Martínez Villa',
      signerRole: 'Subdirector (E) Centro de Servicios y Gestión Empresarial',
    },
    {
      code: '9402002856201CC1004640647E',
      kind: 'evaluation',
      label: 'Certificado de Evaluación (Apto / 4.5)',
      issuedDate: '16/10/2023',
      signerName: 'Rubén Darío Martínez Villa',
      signerRole: 'Subdirector (E) Centro de Servicios y Gestión Empresarial',
    },
  ],
}
