import { createContext, useContext, useEffect, useRef, type RefObject } from 'react'
import { translateText, type LanguageCode } from './translations'

export interface LanguageContextValue {
  language: LanguageCode
  setLanguage: (lang: LanguageCode) => void
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
})

export function useLanguage() {
  return useContext(LanguageContext)
}

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'CODE', 'PRE'])
const TRANSLATABLE_ATTRS = ['placeholder', 'aria-label', 'title', 'alt'] as const

function shouldSkipElement(el: Element | null): boolean {
  if (!el) return false
  if (SKIP_TAGS.has(el.tagName)) return true
  if (el.closest('[data-no-translate="true"]')) return true
  return false
}

export function useDomTranslator(
  rootRef: RefObject<HTMLElement | null>,
  language: LanguageCode,
  activeKey?: string,
) {
  const originalTextMap = useRef(new WeakMap<Text, string>())
  const lastAppliedTextMap = useRef(new WeakMap<Text, string>())
  const originalAttrMap = useRef(new WeakMap<Element, Record<string, string>>())
  const lastAppliedAttrMap = useRef(new WeakMap<Element, Record<string, string>>())

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    let applying = false

    const applyToTextNode = (node: Text) => {
      if (shouldSkipElement(node.parentElement)) return
      const current = node.nodeValue ?? ''
      if (!/[a-zA-Z]|\p{Script=Telugu}|\p{Script=Devanagari}/u.test(current)) return

      const prevApplied = lastAppliedTextMap.current.get(node)
      let original = originalTextMap.current.get(node)

      if (original === undefined || (current !== prevApplied && /[a-zA-Z]/.test(current))) {
        original = current
        originalTextMap.current.set(node, original)
      }

      const nextValue = language === 'en' ? original : translateText(original, language)
      if (node.nodeValue !== nextValue) {
        node.nodeValue = nextValue
      }
      lastAppliedTextMap.current.set(node, nextValue)
    }

    const applyToElementAttrs = (el: Element) => {
      if (el.closest('[data-no-translate="true"]')) return
      let origAttrs = originalAttrMap.current.get(el)
      let lastAttrs = lastAppliedAttrMap.current.get(el)

      for (const attr of TRANSLATABLE_ATTRS) {
        const val = el.getAttribute(attr)
        if (!val) continue

        if (!origAttrs) {
          origAttrs = {}
          originalAttrMap.current.set(el, origAttrs)
        }
        if (!lastAttrs) {
          lastAttrs = {}
          lastAppliedAttrMap.current.set(el, lastAttrs)
        }

        if (origAttrs[attr] === undefined || (val !== lastAttrs[attr] && /[a-zA-Z]/.test(val))) {
          origAttrs[attr] = val
        }

        const original = origAttrs[attr]
        const nextVal = language === 'en' ? original : translateText(original, language)
        if (val !== nextVal) {
          el.setAttribute(attr, nextVal)
        }
        lastAttrs[attr] = nextVal
      }
    }

    const scanSubtree = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        applyToTextNode(node as Text)
        return
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return
      const el = node as Element
      if (el.getAttribute('data-no-translate') === 'true') return

      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
        acceptNode(candidate) {
          if (
            candidate.nodeType === Node.ELEMENT_NODE &&
            (candidate as Element).getAttribute('data-no-translate') === 'true'
          ) {
            return NodeFilter.FILTER_REJECT
          }
          return NodeFilter.FILTER_ACCEPT
        },
      })

      let curr: Node | null = walker.currentNode
      while (curr) {
        if (curr.nodeType === Node.TEXT_NODE) {
          applyToTextNode(curr as Text)
        } else if (curr.nodeType === Node.ELEMENT_NODE) {
          applyToElementAttrs(curr as Element)
        }
        curr = walker.nextNode()
      }
    }

    const runWithPausedObserver = (fn: () => void) => {
      if (applying) return
      applying = true
      try {
        fn()
      } finally {
        applying = false
      }
    }

    runWithPausedObserver(() => scanSubtree(root))

    const observer = new MutationObserver((mutations) => {
      if (applying) return
      runWithPausedObserver(() => {
        for (const m of mutations) {
          if (m.type === 'characterData' && m.target.nodeType === Node.TEXT_NODE) {
            applyToTextNode(m.target as Text)
          } else if (m.type === 'attributes' && m.target.nodeType === Node.ELEMENT_NODE) {
            applyToElementAttrs(m.target as Element)
          } else if (m.type === 'childList') {
            for (const added of m.addedNodes) {
              scanSubtree(added)
            }
          }
        }
      })
    })

    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder', 'aria-label', 'title', 'alt'],
    })

    return () => observer.disconnect()
  }, [rootRef, language, activeKey])
}
