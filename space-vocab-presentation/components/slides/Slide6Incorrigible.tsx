"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide6Incorrigible() {
  return (
    <VocabWordSlide
      word="Incorrigible"
      partOfSpeech="Adj."
      definition="Not able to be corrected; beyond control."
      synonyms={['Unruly', 'Intractable', 'Incurable', 'Inveterate']}
      antonyms={['Tractable', 'Docile', 'Curable', 'Reparable']}
      examples={[
        'Criminals deemed incorrigible can expect to receive maximum sentences for their offenses against society.',
        'He is always the class clown, and his teachers say he is incorrigible.'
      ]}
      color="#ef4444"
      orbAnimation="spin"
    />
  )
}
