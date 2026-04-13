import { useEffect, useState } from 'react'

export function useTypewriter(words, speed = 80, pause = 1600) {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!words.length) return

    const currentWord = words[wordIndex % words.length]
    const shouldSwitch = !isDeleting && text === currentWord
    const shouldDeleteComplete = isDeleting && text === ''

    const timeout = setTimeout(
      () => {
        if (shouldSwitch) {
          setIsDeleting(true)
          return
        }

        if (shouldDeleteComplete) {
          setIsDeleting(false)
          setWordIndex((prev) => prev + 1)
          return
        }

        setText((prev) =>
          isDeleting
            ? currentWord.substring(0, prev.length - 1)
            : currentWord.substring(0, prev.length + 1),
        )
      },
      shouldSwitch ? pause : isDeleting ? speed / 2 : speed,
    )

    return () => clearTimeout(timeout)
  }, [isDeleting, pause, speed, text, wordIndex, words])

  return text
}
