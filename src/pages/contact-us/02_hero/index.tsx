import { useState } from 'react'
import { useVariant } from '../../../shared/device'
import { intents, type ContactHeroProps } from './data'
import Desktop from './desktop'
import Mobile from './mobile'
import Tablet from './tablet'

export default function ContactHero() {
  const [name, setName] = useState('')
  const [intent, setIntent] = useState<string>(intents[0])
  const [message, setMessage] = useState('')

  return useVariant<ContactHeroProps>(
    { desktop: Desktop, tablet: Tablet, mobile: Mobile },
    { name, onName: setName, intent, onIntent: setIntent, message, onMessage: setMessage },
  )
}
