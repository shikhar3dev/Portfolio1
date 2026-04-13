import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { portfolioData } from '../config/portfolioData'

const MotionSection = motion.section
const MotionButton = motion.button

function respond(input) {
  const chatbotContent = portfolioData.chatbot
  const q = input.toLowerCase()

  const rule = chatbotContent.responseRules.find((entry) =>
    entry.keywords.some((keyword) => q.includes(keyword)),
  )

  if (rule) {
    return rule.response
  }

  return chatbotContent.fallbackResponse
}

export function ChatAssistant() {
  const chatbotContent = portfolioData.chatbot
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: chatbotContent.starterMessage,
    },
  ])

  const quickReplies = useMemo(() => chatbotContent.suggestions, [chatbotContent.suggestions])

  const send = (text) => {
    const value = text.trim()
    if (!value) return

    setMessages((prev) => [...prev, { role: 'user', text: value }])
    setInput('')

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', text: respond(value) }])
    }, 250)
  }

  return (
    <div className="fixed bottom-5 right-5 z-[65]">
      <AnimatePresence>
        {open && (
          <MotionSection
            className="mb-4 w-[22rem] max-w-[92vw] rounded-3xl border border-cyan-300/30 bg-slate-950/88 p-4 shadow-[0_0_48px_rgba(34,211,238,0.22)] backdrop-blur-lg"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
          >
            <header className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-xs uppercase tracking-[0.22em] text-cyan-200">
                {chatbotContent.title}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full border border-cyan-200/50 px-2 py-[2px] text-xs text-cyan-100"
              >
                {chatbotContent.closeLabel}
              </button>
            </header>

            <div className="chat-scroll mb-3 max-h-64 space-y-2 overflow-y-auto pr-1">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={
                    message.role === 'user'
                      ? 'ml-8 rounded-xl bg-cyan-400/15 px-3 py-2 text-sm text-cyan-100'
                      : 'mr-8 rounded-xl bg-violet-400/15 px-3 py-2 text-sm text-violet-100'
                  }
                >
                  {message.text}
                </div>
              ))}
            </div>

            <div className="mb-3 flex flex-wrap gap-2">
              {quickReplies.map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => send(quick)}
                  className="rounded-full border border-violet-300/35 px-2 py-1 text-[11px] text-violet-100 transition hover:border-cyan-200/70 hover:text-cyan-100"
                >
                  {quick}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault()
                send(input)
              }}
              className="flex gap-2"
            >
              <input
                className="flex-1 rounded-xl border border-slate-600/80 bg-slate-900/80 px-3 py-2 text-sm text-slate-100 outline-none focus:border-cyan-300/80"
                placeholder={chatbotContent.inputPlaceholder}
                value={input}
                onChange={(event) => setInput(event.target.value)}
              />
              <button className="btn-primary px-4 py-2 text-[11px]" type="submit">
                {chatbotContent.sendLabel}
              </button>
            </form>
          </MotionSection>
        )}
      </AnimatePresence>

      <MotionButton
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-full border border-cyan-300/60 bg-slate-950/80 px-4 py-3 text-xs uppercase tracking-[0.2em] text-cyan-100 shadow-[0_0_32px_rgba(34,211,238,0.35)] backdrop-blur"
        whileHover={{ y: -3, scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {chatbotContent.launcherLabel}
      </MotionButton>
    </div>
  )
}
