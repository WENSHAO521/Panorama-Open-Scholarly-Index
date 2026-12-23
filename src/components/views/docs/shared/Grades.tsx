// A grade such as C-Q2 never breaks across two lines.
export const keepWhole = (values: string) =>
  values.split(' · ').map((v, i, all) => <span key={v} className="whitespace-nowrap">{v}{i < all.length - 1 && ' ·'} </span>)
