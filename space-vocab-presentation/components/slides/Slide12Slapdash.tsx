"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide12Slapdash() {
  return (
    <VocabWordSlide
      word="Slapdash"
      partOfSpeech="Adj."
      definition="Careless and hasty."
      synonyms={['Cursory', 'Perfunctory', 'Slipshod']}
      antonyms={['Painstaking', 'Thorough', 'In-depth']}
      examples={[
        'We ran out of time and had to use a slapdash solution that failed to fix the problem.',
        'Her slapdash approach to studying resulted in a poor grade on the exam.'
      ]}
      color="#ec4899"
      orbAnimation="scatter"
    />
  )
}
