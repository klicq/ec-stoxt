import {createContext, useContext, useEffect, useState} from 'react'
import type {Language} from './languages'
import {loaders} from './loaders'

export const pageTitle = document.title
export const LocaleContext = createContext<Language>('en')
const dictionaries: Partial<Record<Language, Record<string,string>>> = {en:{}}
export function useLanguage(requested: Language) {
  const [loaded,setLoaded]=useState<Language>('en')
  useEffect(()=>{
    if(requested==='en' || dictionaries[requested]) return
    let active=true
    loaders[requested]().then(({default:messages})=>{
      if(active){dictionaries[requested]=messages;setLoaded(requested)}
    }).catch(()=>{if(active)setLoaded('en')})
    return ()=>{active=false}
  },[requested])
  return dictionaries[requested] ? requested : loaded
}
export function translator(locale: Language) {
  const dictionary = dictionaries[locale]
  return function msg<T>(value: T): T {
    if (!dictionary || typeof value !== 'string') return value
    const translated = dictionary[value.trim()]
    return typeof translated === 'string' ? value.replace(value.trim(), () => translated) as T : value
  }
}
export function useMessages() {
  return translator(useContext(LocaleContext))
}
