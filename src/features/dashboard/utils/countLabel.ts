const PLURAL_RULES = new Intl.PluralRules('pl-PL')

export type NounForms = { one: string; few: string; many: string }

export function countLabel(count: number, forms: NounForms) {
  const rule = PLURAL_RULES.select(count)
  const noun = rule === 'one' ? forms.one : rule === 'few' ? forms.few : forms.many
  return `${count} ${noun}`
}
