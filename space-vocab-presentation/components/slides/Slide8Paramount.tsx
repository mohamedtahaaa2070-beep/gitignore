"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide8Paramount() {
  return (
    <VocabWordSlide
      word="Paramount"
      partOfSpeech="Adj."
      definition="Chief in importance, above all others."
      synonyms={['Supreme', 'Primary', 'Dominant']}
      antonyms={['Secondary', 'Subordinate', 'Ancillary']}
      examples={[
        'The safety of the passengers is paramount to the airline industry.',
        "The patient's well-being was the doctor's paramount concern during the surgery."
      ]}
      color="#fbbf24"
      orbAnimation="rise"
    />
  )
}
