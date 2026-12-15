export const roundedLinkBase =
  'rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400'

export const roundedLinkVariants = {
  primary: 'bg-orange-500 text-black hover:bg-orange-400',
  outline: 'border border-orange-500 text-orange-400 hover:bg-orange-500/10',
}

export const roundedLinkVariantProp = {
  type: String,
  default: 'primary',
  validator: (value) => Object.hasOwn(roundedLinkVariants, value),
}
