/** Datos de los asistentes de ejemplo. */
export interface WizardData {
  username: string; email: string; password: string; confirm: string
  firstName: string; lastName: string; country: string | null; language: string | null
  address: string; reference: string; zip: string; city: string
  microblog: string; network: string; professional: string; portfolio: string
}

export const emptyWizard = (): WizardData => ({
  username: '', email: '', password: '', confirm: '',
  firstName: '', lastName: '', country: null, language: null,
  address: '', reference: '', zip: '', city: '',
  microblog: '', network: '', professional: '', portfolio: '',
})
