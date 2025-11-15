"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide10Reprimand() {
  return (
    <VocabWordSlide
      word="Reprimand"
      partOfSpeech="V."
      definition="To scold; find fault with; (n.) a rebuke."
      synonyms={['Reproach', 'Reproof']}
      antonyms={['Pat on the back']}
      examples={[
        "You'll get a five thousand pound fine and a severe reprimand for having police lights on your car in the UK.",
        'When I misbehaved in school, my teacher sent me home with a written reprimand for my parents to sign.'
      ]}
      color="#dc2626"
      orbAnimation="flash"
    />
  )
}
