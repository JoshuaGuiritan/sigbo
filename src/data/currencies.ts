export type Currency = {
  code: string
  name: string
}

export const currencies = [
  { code: "PHP", name: "Philippine peso" },
  { code: "IDR", name: "Indonesian rupiah" },
  { code: "USD", name: "US dollar" },
  { code: "EUR", name: "Euro" },
  { code: "SGD", name: "Singapore dollar" },
  { code: "MYR", name: "Malaysian ringgit" },
  { code: "JPY", name: "Japanese yen" },
  { code: "KRW", name: "Korean won" },
  { code: "AUD", name: "Australian dollar" },
  { code: "GBP", name: "British pound" },
  { code: "THB", name: "Thai baht" },
  { code: "CNY", name: "Chinese yuan" },
] as const satisfies readonly Currency[]

export type CurrencyCode = (typeof currencies)[number]["code"]

export function currencyName(code: string) {
  return currencies.find((item) => item.code === code)?.name ?? code
}
