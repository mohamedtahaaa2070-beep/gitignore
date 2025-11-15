"use client"

import VocabWordSlide from '../VocabWordSlide'

export default function Slide9Rebut() {
  return (
    <VocabWordSlide
      word="Rebut"
      partOfSpeech="V."
      definition="To offer arguments or evidence that contradict an assertion; to refute."
      synonyms={['Disprove', 'Confute', 'Shoot holes in']}
      antonyms={['Confirm', 'Corroborate', 'Substantiate']}
      examples={[
        'He was able to rebut the accusations made against him with evidence of his innocence.',
        'Attempts to rebut the myths could be easily batted away as a case of no smoke without fire.'
      ]}
      color="#8b5cf6"
      orbAnimation="counter"
    />
  )
}
