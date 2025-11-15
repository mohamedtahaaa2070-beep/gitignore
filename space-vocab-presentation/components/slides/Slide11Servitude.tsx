"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide11Servitude() {
  return (
    <VocabWordSlide
      word="Servitude"
      partOfSpeech="N."
      definition="Slavery, forced labor."
      synonyms={['Bondage', 'Thralldom']}
      antonyms={['Liberty']}
      examples={[
        'My daughter has to work in servitude until she can earn enough money to replace the big-screened television she broke.',
        'In the past, attempts to commit murder were punishable by penal servitude for life.'
      ]}
      color="#6366f1"
      orbAnimation="break"
    />
  )
}
