"use client"

import * as React from "react"
import {
  Search,
  Sparkles,
  Command as CommandIcon,
  ArrowUp,
  Mic,
  Paperclip,
  Globe,
  ImageIcon,
  AtSign,
  X,
  Minus,
  Square,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Lock,
  Star,
  Share,
  MoreHorizontal,
  Plus,
  PanelLeftClose,
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function Home() {
  const [query, setQuery] = React.useState("")
  const [isFocused, setIsFocused] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(true)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)

  // Simulate loading
  React.useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  // Auto-resize textarea
  React.useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [query])

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-[#0a0a0a] p-4 pb-6">
      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] animate-pulse rounded-full bg-gradient-to-r from-violet-600/20 to-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] animate-pulse rounded-full bg-gradient-to-r from-fuchsia-600/15 to-pink-600/15 blur-[100px]" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-r from-cyan-600/10 to-blue-600/10 blur-[80px]" style={{ animationDelay: "2s" }} />
      </div>

      {/* ============ BROWSER WINDOW ============ */}
      <div className="relative z-10 mt-4 w-full max-w-5xl flex-1">
        {/* Browser chrome */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#161616] shadow-2xl shadow-black/50">
          
          {/* Title bar */}
          <div className="flex h-11 items-center justify-between border-b border-white/[0.06] bg-[#1a1a1a] px-4">
            {/* Traffic lights */}
            <div className="flex items-center gap-2">
              <div className="group flex items-center gap-1.5">
                <button className="flex h-3 w-3 items-center justify-center rounded-full bg-[#ff5f57] transition-all hover:bg-[#ff5f57]/80">
                  <X className="size-2 text-[#aa3a38] opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
                <button className="flex h-3 w-3 items-center justify-center rounded-full bg-[#ffbd2e] transition-all hover:bg-[#ffbd2e]/80">
                  <Minus className="size-2 text-[#9a7a22] opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
                <button className="flex h-3 w-3 items-center justify-center rounded-full bg-[#28c840] transition-all hover:bg-[#28c840]/80">
                  <Square className="size-1.5 text-[#1a8a2e] opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              </div>
              <button className="ml-3 rounded-md p-1 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <PanelLeftClose className="size-4" />
              </button>
            </div>

            {/* Tab */}
            <div className="flex items-center">
              <div className="flex h-7 items-center gap-2 rounded-md bg-[#252525] px-3">
                <div className="flex size-4 items-center justify-center rounded bg-gradient-to-br from-violet-500 to-fuchsia-500">
                  <Sparkles className="size-2.5 text-white" />
                </div>
                <span className="text-xs font-medium text-white/70">AI Assistant</span>
                <button className="ml-1 rounded p-0.5 text-white/30 transition-colors hover:bg-white/10 hover:text-white/50">
                  <X className="size-3" />
                </button>
              </div>
              <button className="ml-1 rounded-md p-1 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <Plus className="size-4" />
              </button>
            </div>

            {/* Window controls (right side placeholder) */}
            <div className="w-20" />
          </div>

          {/* Navigation bar */}
          <div className="flex h-12 items-center gap-2 border-b border-white/[0.06] bg-[#1a1a1a] px-3">
            {/* Nav buttons */}
            <div className="flex items-center gap-0.5">
              <button className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <ChevronLeft className="size-4" />
              </button>
              <button className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <ChevronRight className="size-4" />
              </button>
              <button className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <RotateCw className="size-3.5" />
              </button>
            </div>

            {/* URL bar */}
            <div className="flex flex-1 items-center gap-2 rounded-lg bg-[#0f0f0f] px-3 py-1.5">
              <Lock className="size-3.5 text-emerald-400" />
              <span className="text-sm text-white/50">ai-assistant.app</span>
              <span className="text-sm text-white/20">/chat</span>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-0.5">
              <button className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <Star className="size-4" />
              </button>
              <button className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <Share className="size-4" />
              </button>
              <button className="rounded-md p-1.5 text-white/30 transition-colors hover:bg-white/5 hover:text-white/50">
                <MoreHorizontal className="size-4" />
              </button>
            </div>
          </div>

          {/* Browser content */}
          <div className="relative h-[400px] overflow-hidden bg-gradient-to-b from-[#0d0d0d] to-[#111111]">
            {/* Loading state */}
            {isLoading && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0d0d0d]">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative">
                    <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/10 border-t-violet-500" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="size-5 text-violet-400" />
                    </div>
                  </div>
                  <span className="text-sm text-white/40">Loading AI Assistant...</span>
                </div>
              </div>
            )}

            {/* Content grid pattern */}
            <div 
              className="pointer-events-none absolute inset-0 opacity-[0.015]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: "32px 32px",
              }}
            />

            {/* Chat messages */}
            <div className={cn(
              "h-full overflow-y-auto p-6 transition-opacity duration-500",
              isLoading ? "opacity-0" : "opacity-100"
            )}>
              {/* AI Message */}
              <div className="mb-6 flex gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
                  <Sparkles className="size-4 text-white" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="rounded-2xl rounded-tl-md bg-white/[0.03] p-4 backdrop-blur-sm">
                    <p className="text-sm leading-relaxed text-white/70">
                      Hello! I'm your AI assistant. I can help you with a wide range of tasks including:
                    </p>
                    <ul className="mt-3 space-y-2">
                      {["Writing & editing content", "Answering questions", "Coding & debugging", "Creative brainstorming"].map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-white/50">
                          <div className="h-1 w-1 rounded-full bg-violet-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="text-[10px] text-white/20">Just now</span>
                </div>
              </div>

              {/* User Message */}
              <div className="mb-6 flex justify-end gap-3">
                <div className="max-w-[80%] space-y-1">
                  <div className="rounded-2xl rounded-tr-md bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 p-4 backdrop-blur-sm">
                    <p className="text-sm leading-relaxed text-white/80">
                      Can you help me design a modern landing page for my startup?
                    </p>
                  </div>
                  <span className="block text-right text-[10px] text-white/20">2 min ago</span>
                </div>
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <span className="text-sm font-medium text-white/70">Y</span>
                </div>
              </div>

              {/* AI Response with code */}
              <div className="flex gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
                  <Sparkles className="size-4 text-white" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="rounded-2xl rounded-tl-md bg-white/[0.03] p-4 backdrop-blur-sm">
                    <p className="text-sm leading-relaxed text-white/70">
                      I'd love to help! Here's a modern hero section to get started:
                    </p>
                    {/* Code block */}
                    <div className="mt-3 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a0a0a]">
                      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2">
                        <span className="text-xs text-white/30">hero.tsx</span>
                        <button className="text-xs text-violet-400 hover:text-violet-300">Copy</button>
                      </div>
                      <pre className="overflow-x-auto p-4 text-xs">
                        <code className="text-white/60">
                          <span className="text-pink-400">{"<section"}</span>{" "}<span className="text-violet-400">className</span>=<span className="text-emerald-400">"hero"</span><span className="text-pink-400">{">"}</span>{"\n"}
                          {"  "}<span className="text-pink-400">{"<h1>"}</span><span className="text-white/80">Welcome to the future</span><span className="text-pink-400">{"</h1>"}</span>{"\n"}
                          <span className="text-pink-400">{"</section>"}</span>
                        </code>
                      </pre>
                    </div>
                  </div>
                  {/* Typing indicator */}
                  <div className="flex items-center gap-1">
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400" style={{ animationDelay: "0ms" }} />
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400" style={{ animationDelay: "150ms" }} />
                    <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-400" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Fade overlay at bottom */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111111] to-transparent" />
          </div>
        </div>
      </div>

      {/* ============ INPUT SECTION ============ */}
      <div className="relative z-10 mt-6 w-full max-w-3xl">
        {/* Outer glow ring */}
        <div className={cn(
          "absolute -inset-[1px] rounded-[28px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 opacity-0 blur-sm transition-all duration-700",
          isFocused && "opacity-60"
        )} />
        
        {/* Animated border gradient */}
        <div className={cn(
          "absolute -inset-[1px] rounded-[28px] bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 p-[1px] opacity-0 transition-all duration-500",
          isFocused ? "opacity-100" : "opacity-30"
        )}>
          <div className="h-full w-full rounded-[27px] bg-[#0f0f0f]" />
        </div>

        {/* Main input container */}
        <div className={cn(
          "relative rounded-[28px] bg-[#0f0f0f]/90 backdrop-blur-2xl transition-all duration-500",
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
              placeholder="Ask anything..."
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
              
              {/* Model selector */}
              <button className="group flex h-9 items-center gap-2 rounded-xl px-3 text-sm text-white/50 transition-all hover:bg-white/5 hover:text-white/70">
                <Sparkles className="size-4 text-violet-400" />
                <span className="font-medium">GPT-4o</span>
                <svg className="size-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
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
                className={cn(
                  "group relative flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300",
                  query.trim() 
                    ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105" 
                    : "bg-white/5 text-white/20"
                )}
                disabled={!query.trim()}
              >
                <ArrowUp className={cn(
                  "size-5 transition-transform",
                  query.trim() && "group-hover:-translate-y-0.5"
                )} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        <p className="mt-4 text-center text-xs text-white/20">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">Enter</kbd> to send · <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">Shift + Enter</kbd> for new line
        </p>
      </div>
    </div>
  )
}