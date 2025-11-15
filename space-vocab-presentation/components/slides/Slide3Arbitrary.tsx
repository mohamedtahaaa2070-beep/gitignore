"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide3Arbitrary() {
  return (
    <VocabWordSlide
      word="Arbitrary"
      partOfSpeech="Adj."
      definition="Unreasonable; based on one's wishes or whims without regard for reason or fairness."
      synonyms={['Capricious', 'High-handed', 'Autocratic']}
      antonyms={['Reasoned', 'Rational', 'Objective', 'Equitable']}
      examples={[
        'A judge may be criticized for rulings that appear to be arbitrary and without legal precedent.',
        "I don't know why I chose that one; it was a completely arbitrary decision."
      ]}
      color="#a855f7"
      orbAnimation="expand"
    />
  )
}
