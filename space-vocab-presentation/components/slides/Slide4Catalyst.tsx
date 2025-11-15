"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide4Catalyst() {
  return (
    <VocabWordSlide
      word="Catalyst"
      partOfSpeech="N."
      definition="A substance that causes or hastens a chemical reaction; any agent that causes change."
      synonyms={['Stimulus', 'Spur', 'Instigator']}
      antonyms={['Inhibitor']}
      examples={[
        'Enzymes are catalysts that aid in the digestion of food.',
        'The bombing attack was the catalyst for war.'
      ]}
      color="#10b981"
      orbAnimation="explode"
    />
  )
}
