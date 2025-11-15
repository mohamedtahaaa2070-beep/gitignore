"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide5Facilitate() {
  return (
    <VocabWordSlide
      word="Facilitate"
      partOfSpeech="V."
      definition="To make easier, to assist."
      synonyms={['Ease', 'Smooth the way', 'Simplify']}
      antonyms={['Hamper', 'Hinder', 'Obstruct', 'Impede']}
      examples={[
        'The Federal Reserve Board may lower interest rates in order to facilitate economic growth.',
        'Her rise to power was facilitated by her influential friends.'
      ]}
      color="#06b6d4"
      orbAnimation="glide"
    />
  )
}
