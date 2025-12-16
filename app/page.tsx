"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"
import {
  Sparkles,
  Command as CommandIcon,
  ArrowUp,
  Mic,
  Paperclip,
  Globe,
  ImageIcon,
  AtSign,
  Zap,
  Copy,
  Check,
  RotateCcw,
  Maximize2,
  Settings,
  ChevronDown,
  Square,
  Loader2,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function Home() {
  const [query, setQuery] = React.useState("")
  const [isFocused, setIsFocused] = React.useState(false)
  const [copied, setCopied] = React.useState<"claude" | "gemini" | "gpt" | null>(null)
  const [activeModel, setActiveModel] = React.useState<"all" | "claude" | "gemini" | "gpt">("all")
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const claudeScrollRef = React.useRef<HTMLDivElement>(null)
  const geminiScrollRef = React.useRef<HTMLDivElement>(null)
  const gptScrollRef = React.useRef<HTMLDivElement>(null)

  // Claude chat hook
  const claude = useChat({
    api: "/api/chat/claude",
    id: "claude",
  })

  // Gemini chat hook (center - using OpenAI endpoint for now)
  const gemini = useChat({
    api: "/api/chat/openai",
    id: "gemini",
  })

  // GPT-4o chat hook
  const gpt = useChat({
    api: "/api/chat/openai",
    id: "gpt",
  })

  // Auto-scroll to bottom when messages update
  React.useEffect(() => {
    if (claudeScrollRef.current) {
      claudeScrollRef.current.scrollTop = claudeScrollRef.current.scrollHeight
    }
  }, [claude.messages])

  React.useEffect(() => {
    if (geminiScrollRef.current) {
      geminiScrollRef.current.scrollTop = geminiScrollRef.current.scrollHeight
    }
  }, [gemini.messages])

  React.useEffect(() => {
    if (gptScrollRef.current) {
      gptScrollRef.current.scrollTop = gptScrollRef.current.scrollHeight
    }
  }, [gpt.messages])

  const handleSubmit = async () => {
    if (!query.trim()) return
    
    const userMessage = query
    setQuery("")
    
    // Send to all 3 AIs simultaneously
    await Promise.all([
      claude.append({ role: "user", content: userMessage }),
      gemini.append({ role: "user", content: userMessage }),
      gpt.append({ role: "user", content: userMessage }),
    ])
  }

  const handleCopy = (model: "claude" | "gemini" | "gpt") => {
    const messages = model === "claude" ? claude.messages : model === "gemini" ? gemini.messages : gpt.messages
    const lastAssistant = messages.filter(m => m.role === "assistant").pop()
    if (lastAssistant) {
      navigator.clipboard.writeText(lastAssistant.content)
      setCopied(model)
      setTimeout(() => setCopied(null), 2000)
    }
  }

  const handleReset = (model: "claude" | "gemini" | "gpt") => {
    if (model === "claude") {
      claude.setMessages([])
    } else if (model === "gemini") {
      gemini.setMessages([])
    } else {
      gpt.setMessages([])
    }
  }

  // Auto-resize textarea
  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [query])

  // Handle enter key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  // Format message content with code blocks
  const formatContent = (content: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g)
    return parts.map((part, i) => {
      if (part.startsWith("```")) {
        const match = part.match(/```(\w+)?\n?([\s\S]*?)```/)
        if (match) {
          const [, lang, code] = match
          return (
            <div key={i} className="my-3 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0a0a]">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2">
                <span className="text-xs text-white/30">{lang || "code"}</span>
                <button className="text-xs text-violet-400 hover:text-violet-300">Copy</button>
              </div>
              <pre className="overflow-x-auto p-4 text-xs">
                <code className="text-white/70">{code.trim()}</code>
              </pre>
            </div>
          )
        }
      }
      return <span key={i} className="whitespace-pre-wrap">{part}</span>
    })
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-[#030303] p-4 pb-6">
      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-[600px] w-[600px] animate-pulse rounded-full bg-gradient-to-r from-violet-600/30 to-indigo-600/30 blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] animate-pulse rounded-full bg-gradient-to-r from-fuchsia-600/20 to-pink-600/20 blur-[130px]" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/3 right-1/3 h-[400px] w-[400px] animate-pulse rounded-full bg-gradient-to-r from-cyan-600/15 to-blue-600/15 blur-[100px]" style={{ animationDelay: "2s" }} />
      </div>

      {/* ============ IMMERSIVE COCKPIT VIEW ============ */}
      <div className="relative z-10 mt-4 w-full max-w-[1800px] flex-1 px-4">
        {/* Header */}
        <div className="mb-6 flex items-center justify-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 backdrop-blur-xl">
              <Zap className="size-4 text-yellow-400" />
              <span className="text-sm font-medium text-white/70">Triple AI Cockpit</span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">LIVE</span>
            </div>
          </div>
        </div>

        {/* Curved Cockpit Container */}
        <div className="relative flex items-stretch justify-center gap-3" style={{ perspective: "1500px", perspectiveOrigin: "center center" }}>
          
          {/* ===== LEFT PANEL - Claude (Curved Left Edge) ===== */}
          <div 
            className="group relative w-[400px] shrink-0 overflow-hidden border border-white/[0.08] bg-[#0a0a0a]/90 backdrop-blur-xl"
            style={{
              borderRadius: "50px 12px 12px 50px",
              transform: "rotateY(25deg) translateZ(40px)",
              transformOrigin: "right center",
              boxShadow: "inset -30px 0 60px -20px rgba(0,0,0,0.8), -20px 0 40px -10px rgba(0,0,0,0.5), 0 25px 50px -12px rgba(0,0,0,0.6)",
            }}
          >
            {/* Curved edge glow */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-orange-500/15 to-transparent" />
            {/* Inner shadow edge */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black/40 to-transparent" />
            
            {/* Panel header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0f0f0f]/80 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 shadow-lg shadow-orange-500/20">
                  <span className="text-sm font-bold text-white">C</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">Claude 4.5</span>
                    <span className="rounded bg-orange-500/20 px-1.5 py-0.5 text-[9px] font-bold text-orange-400">SONNET</span>
                  </div>
                  <span className="text-[10px] text-white/40">Anthropic</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => handleCopy("claude")} className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                  {copied === "claude" ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
                </button>
                <button onClick={() => handleReset("claude")} className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div ref={claudeScrollRef} className="h-[340px] overflow-y-auto p-4">
              {claude.messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500/20 to-amber-600/20">
                    <span className="text-xl font-bold text-orange-400">C</span>
                  </div>
                  <p className="text-sm text-white/40">Claude 4.5 ready</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {claude.messages.map((message) => (
                    <div key={message.id} className={cn("flex gap-2", message.role === "user" && "justify-end")}>
                      {message.role === "assistant" && (
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-amber-600">
                          <span className="text-[10px] font-bold text-white">C</span>
                        </div>
                      )}
                      <div className={cn(
                        "max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed",
                        message.role === "user"
                          ? "rounded-tr-sm bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-white/80"
                          : "rounded-tl-sm bg-white/[0.03] text-white/70"
                      )}>
                        {message.role === "assistant" ? formatContent(message.content) : message.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Status */}
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#0f0f0f]/80 px-4 py-2">
              <div className="flex items-center gap-2">
                {claude.isLoading ? (
                  <><Loader2 className="size-3 animate-spin text-orange-400" /><span className="text-[10px] text-white/30">Thinking...</span></>
                ) : (
                  <><div className="size-1.5 rounded-full bg-emerald-400" /><span className="text-[10px] text-white/30">Ready</span></>
                )}
              </div>
            </div>
          </div>

          {/* ===== CENTER PANEL - Gemini (Main Display - Pushed Back) ===== */}
          <div 
            className="group relative w-[520px] shrink-0 overflow-hidden border-2 border-violet-500/20 bg-[#080808]/95 backdrop-blur-xl"
            style={{ 
              borderRadius: "24px",
              transform: "translateZ(-60px) scale(0.95)",
              boxShadow: "0 0 100px -20px rgba(139, 92, 246, 0.3), inset 0 0 60px -20px rgba(0,0,0,0.8), 0 50px 100px -30px rgba(0,0,0,0.8)",
            }}
          >
            {/* Recessed depth effect */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/40 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
            
            {/* Panel header */}
            <div className="relative flex items-center justify-between border-b border-white/[0.08] bg-gradient-to-r from-[#0f0f0f] via-[#111] to-[#0f0f0f] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 shadow-lg shadow-violet-500/30">
                  <Sparkles className="size-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-white">Gemini 2.0</span>
                    <span className="rounded bg-violet-500/20 px-2 py-0.5 text-[9px] font-bold text-violet-400">FLASH</span>
                  </div>
                  <span className="text-[10px] text-white/40">Google DeepMind</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => handleCopy("gemini")} className="rounded-lg p-2 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                  {copied === "gemini" ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                </button>
                <button onClick={() => handleReset("gemini")} className="rounded-lg p-2 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                  <RotateCcw className="size-4" />
                </button>
                <button className="rounded-lg p-2 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                  <Maximize2 className="size-4" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div ref={geminiScrollRef} className="h-[340px] overflow-y-auto p-5">
              {gemini.messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex size-20 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500/20 via-fuchsia-500/20 to-pink-500/20">
                    <Sparkles className="size-10 text-violet-400" />
                  </div>
                  <p className="text-base font-medium text-white/50">Gemini 2.0 Flash</p>
                  <p className="mt-1 text-xs text-white/25">Center stage • Primary response</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {gemini.messages.map((message) => (
                    <div key={message.id} className={cn("flex gap-3", message.role === "user" && "justify-end")}>
                      {message.role === "assistant" && (
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500">
                          <Sparkles className="size-4 text-white" />
                        </div>
                      )}
                      <div className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                        message.role === "user"
                          ? "rounded-tr-md bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 text-white/80"
                          : "rounded-tl-md bg-white/[0.04] text-white/75"
                      )}>
                        {message.role === "assistant" ? formatContent(message.content) : message.content}
                      </div>
                      {message.role === "user" && (
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                          <span className="text-xs font-medium text-white/70">Y</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Status */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-gradient-to-r from-[#0f0f0f] via-[#111] to-[#0f0f0f] px-5 py-3">
              <div className="flex items-center gap-2">
                {gemini.isLoading ? (
                  <><Loader2 className="size-3.5 animate-spin text-violet-400" /><span className="text-xs text-white/30">Generating...</span></>
                ) : (
                  <><div className="size-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" /><span className="text-xs text-white/30">Ready</span></>
                )}
              </div>
              <span className="text-[10px] text-white/20">1M context</span>
            </div>
          </div>

          {/* ===== RIGHT PANEL - GPT-4o (Curved Right Edge) ===== */}
          <div 
            className="group relative w-[400px] shrink-0 overflow-hidden border border-white/[0.08] bg-[#0a0a0a]/90 backdrop-blur-xl"
            style={{
              borderRadius: "12px 50px 50px 12px",
              transform: "rotateY(-25deg) translateZ(40px)",
              transformOrigin: "left center",
              boxShadow: "inset 30px 0 60px -20px rgba(0,0,0,0.8), 20px 0 40px -10px rgba(0,0,0,0.5), 0 25px 50px -12px rgba(0,0,0,0.6)",
            }}
          >
            {/* Curved edge glow */}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-emerald-500/15 to-transparent" />
            {/* Inner shadow edge */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black/40 to-transparent" />
            
            {/* Panel header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0f0f0f]/80 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20">
                  <span className="text-sm font-bold text-white">G</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">GPT-4o</span>
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400">OMNI</span>
                  </div>
                  <span className="text-[10px] text-white/40">OpenAI</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => handleCopy("gpt")} className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                  {copied === "gpt" ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
                </button>
                <button onClick={() => handleReset("gpt")} className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div ref={gptScrollRef} className="h-[340px] overflow-y-auto p-4">
              {gpt.messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-600/20">
                    <span className="text-xl font-bold text-emerald-400">G</span>
                  </div>
                  <p className="text-sm text-white/40">GPT-4o ready</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {gpt.messages.map((message) => (
                    <div key={message.id} className={cn("flex gap-2", message.role === "user" && "justify-end")}>
                      {message.role === "assistant" && (
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-emerald-500 to-teal-600">
                          <span className="text-[10px] font-bold text-white">G</span>
                        </div>
                      )}
                      <div className={cn(
                        "max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed",
                        message.role === "user"
                          ? "rounded-tr-sm bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-white/80"
                          : "rounded-tl-sm bg-white/[0.03] text-white/70"
                      )}>
                        {message.role === "assistant" ? formatContent(message.content) : message.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Status */}
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#0f0f0f]/80 px-4 py-2">
              <div className="flex items-center gap-2">
                {gpt.isLoading ? (
                  <><Loader2 className="size-3 animate-spin text-emerald-400" /><span className="text-[10px] text-white/30">Thinking...</span></>
                ) : (
                  <><div className="size-1.5 rounded-full bg-emerald-400" /><span className="text-[10px] text-white/30">Ready</span></>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ============ INPUT SECTION ============ */}
      <div className="relative z-10 mt-6 w-full max-w-4xl">
        {/* Outer glow ring */}
        <div className={cn(
          "absolute -inset-[1px] rounded-[28px] bg-gradient-to-r from-orange-500 via-violet-500 to-emerald-500 opacity-0 blur-sm transition-all duration-700",
          isFocused && "opacity-60"
        )} />
        
        {/* Animated border gradient */}
        <div className={cn(
          "absolute -inset-[1px] rounded-[28px] bg-gradient-to-r from-orange-500 via-violet-500 to-emerald-500 p-[1px] opacity-0 transition-all duration-500",
          isFocused ? "opacity-100" : "opacity-30"
        )}>
          <div className="h-full w-full rounded-[27px] bg-[#0a0a0a]" />
        </div>

        {/* Main input container */}
        <div className={cn(
          "relative rounded-[28px] bg-[#0a0a0a]/90 backdrop-blur-2xl transition-all duration-500",
          isFocused ? "shadow-2xl shadow-violet-500/10" : "shadow-xl shadow-black/50"
        )}>
          {/* Inner border */}
          <div className="absolute inset-0 rounded-[28px] border border-white/[0.08]" />

          {/* Textarea area */}
          <div className="relative p-4 pb-0">
            <textarea
              ref={textareaRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={handleKeyDown}
              placeholder="Ask both AIs anything..."
              rows={1}
              className="w-full resize-none bg-transparent text-lg text-white placeholder-white/30 outline-none"
              style={{ minHeight: "28px", maxHeight: "200px" }}
            />
          </div>

          {/* Bottom toolbar */}
          <div className="relative flex items-center justify-between gap-2 p-3 pt-2">
            {/* Left side tools */}
            <div className="flex items-center gap-1">
              <button className="group flex h-9 w-9 items-center justify-center rounded-xl text-white/40 transition-all hover:bg-white/5 hover:text-white/70">
                <Paperclip className="size-[18px] transition-transform group-hover:scale-110" />
              </button>
              <button className="group flex h-9 w-9 items-center justify-center rounded-xl text-white/40 transition-all hover:bg-white/5 hover:text-white/70">
                <Globe className="size-[18px] transition-transform group-hover:scale-110" />
              </button>
              <button className="group flex h-9 w-9 items-center justify-center rounded-xl text-white/40 transition-all hover:bg-white/5 hover:text-white/70">
                <ImageIcon className="size-[18px] transition-transform group-hover:scale-110" />
              </button>
              <button className="group flex h-9 w-9 items-center justify-center rounded-xl text-white/40 transition-all hover:bg-white/5 hover:text-white/70">
                <AtSign className="size-[18px] transition-transform group-hover:scale-110" />
              </button>
              
              {/* Divider */}
              <div className="mx-1 h-5 w-px bg-white/10" />
              
              {/* Model indicator */}
              <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-1.5">
                <div className="flex items-center gap-1">
                  <div className="size-2 rounded-full bg-orange-400" />
                  <div className="size-2 rounded-full bg-violet-400" />
                  <div className="size-2 rounded-full bg-emerald-400" />
                </div>
                <span className="text-xs font-medium text-white/50">All 3 Models</span>
                <ChevronDown className="size-3 text-white/30" />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Loading indicator */}
              {(claude.isLoading || gemini.isLoading || gpt.isLoading) && (
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Loader2 className="size-3 animate-spin" />
                  <span>Generating...</span>
                </div>
              )}

              {/* Keyboard shortcut hint */}
              <div className="hidden items-center gap-1 sm:flex">
                <kbd className="flex h-6 items-center gap-0.5 rounded-md border border-white/10 bg-white/5 px-1.5 font-mono text-[10px] text-white/30">
                  <CommandIcon className="size-2.5" />K
                </kbd>
              </div>

              {/* Voice input */}
              <button className="group flex h-9 w-9 items-center justify-center rounded-xl text-white/40 transition-all hover:bg-white/5 hover:text-white/70">
                <Mic className="size-[18px] transition-transform group-hover:scale-110" />
              </button>

              {/* Submit button */}
              <button 
                onClick={handleSubmit}
                disabled={!query.trim() || claude.isLoading || gemini.isLoading || gpt.isLoading}
                className={cn(
                  "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300",
                  query.trim() && !claude.isLoading && !gemini.isLoading && !gpt.isLoading
                    ? "bg-gradient-to-r from-orange-500 via-violet-500 to-emerald-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105" 
                    : "bg-white/5 text-white/20"
                )}
              >
                <ArrowUp className={cn(
                  "size-5 transition-transform",
                  query.trim() && !claude.isLoading && !gemini.isLoading && !gpt.isLoading && "group-hover:-translate-y-0.5"
                )} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        <p className="mt-4 text-center text-xs text-white/20">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd> to send to all 3 AIs · Immersive cockpit mode
        </p>
      </div>
    </div>
  )
}