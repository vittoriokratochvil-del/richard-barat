const NB = ' '

/**
 * Česká typografie: nezlomitelné mezery za jednopísmennými předložkami
 * a spojkami, v telefonních číslech, PSČ, u jednotek a číslovek s tečkou.
 */
export const cz = (text: string): string =>
  text
    .replace(/(?<=^|[\s(„])([KkSsVvZzOoUuAaIi]) (?=\S)/g, '$1' + NB)
    .replace(/\+420 (\d{3}) (\d{3}) (\d{3})/g, '+420' + NB + '$1' + NB + '$2' + NB + '$3')
    .replace(/\b(\d{3}) (\d{2})\b(?!\d)/g, '$1' + NB + '$2')
    .replace(/(\d) (?=(?:m²|Kč|%|let|měsíc))/g, '$1' + NB)
    .replace(/(\d+\.) (?=[a-zěščřžýáíéúůďťň])/g, '$1' + NB)
    .replace(/IČO (?=\d)/g, 'IČO' + NB)
