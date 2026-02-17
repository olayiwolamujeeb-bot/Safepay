import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {FaPaperPlane,FaPaperclip,FaMicrophone,FaStop,FaCheckDouble,FaShieldAlt,
  FaCircle,FaLock,} from 'react-icons/fa'
import Navbar from '../components/Navbar'

type ChatMessage = {
  id: number
  from: 'me' | 'seller'
  text?: string
  time: string
  seen?: boolean
  reaction?: string
  type: 'text' | 'voice' | 'file' | 'payment'
  fileName?: string
  fileSize?: string
  audioUrl?: string
}

type MessageLocationState = {
  seller?: string
}

const scamKeywords = ['otp', 'pin', 'bank transfer', 'send code']

function timeNow() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Messages() {
  const location = useLocation()
  const state = location.state as MessageLocationState | null

  const seller = state?.seller ?? 'SafePay Merchant'

  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [aiWarning, setAiWarning] = useState<string | null>(null)
  const [isRecording, setIsRecording] = useState(false)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const chatEndRef = useRef<HTMLDivElement | null>(null)

  const nextId = () => Date.now()

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  /* ---------------- AI SCAM DETECTION ---------------- */
  const detectScam = (text: string) => {
    const found = scamKeywords.find(keyword =>
      text.toLowerCase().includes(keyword),
    )
    setAiWarning(
      found
        ? '⚠️ Potential scam detected. Never share OTP or PIN.'
        : null,
    )
  }

  /* ---------------- SEND TEXT ---------------- */
  const sendMessage = () => {
    if (!draft.trim()) return

    detectScam(draft)

    setMessages(prev => [
      ...prev,
      {
        id: nextId(),
        from: 'me',
        text: draft,
        time: timeNow(),
        type: 'text',
        seen: true,
      },
    ])

    setDraft('')
  }

  /* ---------------- FILE UPLOAD ---------------- */
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0]
    if (!file) return

    setMessages(prev => [
      ...prev,
      {
        id: nextId(),
        from: 'me',
        time: timeNow(),
        type: 'file',
        fileName: file.name,
        fileSize: `${(file.size / 1024).toFixed(1)} KB`,
      },
    ])
  }

  /* ---------------- VOICE RECORDING ---------------- */
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    })

    const mediaRecorder = new MediaRecorder(stream)
    mediaRecorderRef.current = mediaRecorder
    audioChunksRef.current = []

    mediaRecorder.ondataavailable = event => {
      audioChunksRef.current.push(event.data)
    }

    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunksRef.current, {
        type: 'audio/webm',
      })
      const audioUrl = URL.createObjectURL(audioBlob)

      setMessages(prev => [
        ...prev,
        {
          id: nextId(),
          from: 'me',
          time: timeNow(),
          type: 'voice',
          audioUrl,
        },
      ])
    }

    mediaRecorder.start()
    setIsRecording(true)
  }

  const stopRecording = () => {
    mediaRecorderRef.current?.stop()
    setIsRecording(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050816] via-[#0B1120] to-[#0F172A] text-white">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-6">
        <section className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col h-[80vh]">

          {/* HEADER */}
          <header className="flex justify-between items-center px-6 py-4 border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold">
                {seller[0]}
              </div>
              <div>
                <h1 className="font-semibold">{seller}</h1>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <FaCircle className="text-green-400 text-[8px]" />
                  Online
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs bg-indigo-600/20 px-3 py-1 rounded-full">
              <FaShieldAlt className="text-indigo-400" />
              Encrypted
            </div>
          </header>

          {/* AI WARNING */}
          {aiWarning && (
            <div className="bg-red-600/20 text-red-400 text-xs p-3 text-center">
              {aiWarning}
            </div>
          )}

          {/* CHAT BODY */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            <AnimatePresence>
              {messages.map(message => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-[75%] ml-auto"
                >
                  <div className="rounded-2xl px-4 py-3 text-sm bg-indigo-600">

                    {message.type === 'text' && message.text}

                    {message.type === 'file' && (
                      <div>
                        📎 {message.fileName}
                        <div className="text-xs opacity-70">
                          {message.fileSize}
                        </div>
                      </div>
                    )}

                    {message.type === 'voice' && message.audioUrl && (
                      <audio
                        controls
                        src={message.audioUrl}
                        className="w-full"
                      />
                    )}

                    {message.reaction && (
                      <div className="text-xs mt-1">
                        {message.reaction}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-1">
                    {message.time}
                    <FaCheckDouble className="text-blue-400" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            <div ref={chatEndRef} />
          </div>

          {/* INPUT */}
          <div className="border-t border-white/10 p-4 bg-white/5 backdrop-blur-xl">
            <div className="flex items-center gap-3 bg-white/10 rounded-full px-4 py-2">

              {/* FILE INPUT */}
              <input
                type="file"
                hidden
                ref={fileInputRef}
                onChange={handleFileUpload}
              />

              <FaPaperclip
                className="cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              />

              {/* VOICE BUTTON */}
              {isRecording ? (
                <FaStop
                  className="cursor-pointer text-red-500"
                  onClick={stopRecording}
                />
              ) : (
                <FaMicrophone
                  className="cursor-pointer"
                  onClick={startRecording}
                />
              )}

              <input
                value={draft}
                onChange={e => setDraft(e.target.value)}
                placeholder="Type secure message..."
                className="flex-1 bg-transparent outline-none text-sm"
              />

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={sendMessage}
                className="bg-indigo-600 p-3 rounded-full"
              >
                <FaPaperPlane />
              </motion.button>
            </div>

            <div className="flex justify-between mt-3 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <FaLock /> End-to-End Encrypted
              </span>
            </div>
          </div>

        </section>
      </main>
    </div>
  )
}
