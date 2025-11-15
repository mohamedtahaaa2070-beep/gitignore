"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide7Militant() {
  return (
    <VocabWordSlide
      word="Militant"
      partOfSpeech="Adj."
      definition="Given to fighting; active and aggressive in support of a cause; (n.) an activist."
      synonyms={['Truculent']}
      antonyms={['Unassertive', 'Peaceable', 'Passive']}
      examples={[
        'In the struggle for civil rights, Martin Luther King, Jr., advocated peaceful rather than militant protest.',
        'Elizabeth Cady Stanton was a militant in the fight for woman suffrage.'
      ]}
      color="#f59e0b"
      orbAnimation="pulse"
    />
  )
}
