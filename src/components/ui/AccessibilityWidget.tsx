'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Accessibility,
  AlignJustify,
  Contrast,
  Eye,
  Link2,
  MousePointer2,
  PauseCircle,
  RotateCcw,
  Type,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';

type TextScale = '100' | '115' | '130' | '145';
type ContrastMode = 'normal' | 'high' | 'dark';

interface A11yState {
  scale: TextScale;
  contrast: ContrastMode;
  grayscale: boolean;
  links: boolean;
  spacing: boolean;
  readable: boolean;
  cursor: boolean;
  pauseMotion: boolean;
}

const DEFAULT_STATE: A11yState = {
  scale: '100',
  contrast: 'normal',
  grayscale: false,
  links: false,
  spacing: false,
  readable: false,
  cursor: false,
  pauseMotion: false,
};

const STORAGE_KEY = 'ability_care_a11y_v1';

function applyA11y(state: A11yState) {
  const root = document.documentElement;
  if (state.scale !== '100') root.setAttribute('data-a11y-scale', state.scale);
  else root.removeAttribute('data-a11y-scale');

  if (state.contrast !== 'normal') root.setAttribute('data-a11y-contrast', state.contrast);
  else root.removeAttribute('data-a11y-contrast');

  if (state.grayscale) root.setAttribute('data-a11y-grayscale', 'true');
  else root.removeAttribute('data-a11y-grayscale');

  if (state.links) root.setAttribute('data-a11y-links', 'true');
  else root.removeAttribute('data-a11y-links');

  if (state.spacing) root.setAttribute('data-a11y-spacing', 'true');
  else root.removeAttribute('data-a11y-spacing');

  if (state.readable) root.setAttribute('data-a11y-readable', 'true');
  else root.removeAttribute('data-a11y-readable');

  if (state.cursor) root.setAttribute('data-a11y-cursor', 'true');
  else root.removeAttribute('data-a11y-cursor');

  if (state.pauseMotion) root.setAttribute('data-a11y-motion', 'paused');
  else root.removeAttribute('data-a11y-motion');
}

/**
 * Full-featured floating Accessibility Widget for visually impaired visitors.
 * Keyboard shortcut: Alt + A to toggle open/close.
 */
export function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [state, setState] = useState<A11yState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : DEFAULT_STATE;
    } catch {
      return DEFAULT_STATE;
    }
  });

  useEffect(() => {
    applyA11y(state);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  // Global keyboard shortcut: Alt + A
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Stop speech when unmounting
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const main = document.getElementById('main-content');
    const text = (main?.innerText || document.body.innerText).slice(0, 3200);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  const resetAll = () => {
    setState(DEFAULT_STATE);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const activeCount =
    (state.scale !== '100' ? 1 : 0) +
    (state.contrast !== 'normal' ? 1 : 0) +
    (state.grayscale ? 1 : 0) +
    (state.links ? 1 : 0) +
    (state.spacing ? 1 : 0) +
    (state.readable ? 1 : 0) +
    (state.cursor ? 1 : 0) +
    (state.pauseMotion ? 1 : 0);

  return (
    <div className="fixed bottom-5 left-5 z-[55]">
      {/* Floating Accessibility Trigger Icon (Bottom-Left) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Accessibility options (Alt + A)"
        aria-expanded={open}
        title="Accessibility Options (Alt + A)"
        className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-[#17433B] text-white border-2 border-white shadow-[0_12px_32px_-8px_rgba(13,41,36,0.5)] hover:bg-[#2A6E61] hover:scale-105 transition-all cursor-pointer"
      >
        <Accessibility className="w-6 h-6" />
        {activeCount > 0 && (
          <span
            aria-label={`${activeCount} accessibility settings active`}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E59B11] text-[#0D2924] text-[11px] font-bold flex items-center justify-center"
          >
            {activeCount}
          </span>
        )}
      </button>

      {/* Accessibility Drawer Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-label="Accessibility options"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-16 left-0 w-[310px] sm:w-[340px] max-h-[75vh] overflow-y-auto bg-white text-[#0E1F1C] rounded-2xl border border-[#CBDCD7] shadow-[0_28px_70px_-20px_rgba(13,41,36,0.42)]"
          >
            <div className="h-[3px] logo-accent-bar" aria-hidden="true" />
            <div className="p-4 border-b border-[#E4ECEA] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#EEF5F3] text-[#17433B] flex items-center justify-center">
                  <Accessibility className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-display text-[16px] font-bold leading-none">Accessibility</h2>
                  <p className="text-[11px] text-[#5C726D] mt-0.5">Shortcut: Alt + A</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close accessibility menu"
                className="w-8 h-8 rounded-full hover:bg-[#EEF5F3] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Text Size */}
              <div className="space-y-2">
                <p className="text-[12px] font-semibold text-[#405551] flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5 text-[#17433B]" />
                  <span>Text Size</span>
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['100', '115', '130', '145'] as TextScale[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setState({ ...state, scale: s })}
                      aria-pressed={state.scale === s}
                      className={`py-2 rounded-lg text-[12px] font-bold border transition-colors cursor-pointer ${
                        state.scale === s
                          ? 'bg-[#17433B] text-white border-[#17433B]'
                          : 'bg-[#F8FBFA] text-[#0E1F1C] border-[#DCEBE6] hover:border-[#2A6E61]'
                      }`}
                    >
                      {s}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Contrast Mode */}
              <div className="space-y-2">
                <p className="text-[12px] font-semibold text-[#405551] flex items-center gap-1.5">
                  <Contrast className="w-3.5 h-3.5 text-[#17433B]" />
                  <span>Contrast Mode</span>
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'normal', label: 'Default' },
                      { id: 'high', label: 'High' },
                      { id: 'dark', label: 'Dark' },
                    ] as const
                  ).map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setState({ ...state, contrast: mode.id })}
                      aria-pressed={state.contrast === mode.id}
                      className={`py-2 rounded-lg text-[12px] font-bold border transition-colors cursor-pointer ${
                        state.contrast === mode.id
                          ? 'bg-[#17433B] text-white border-[#17433B]'
                          : 'bg-[#F8FBFA] text-[#0E1F1C] border-[#DCEBE6] hover:border-[#2A6E61]'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggle Controls Grid */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    key: 'grayscale' as const,
                    label: 'Grayscale',
                    icon: Eye,
                    active: state.grayscale,
                  },
                  {
                    key: 'links' as const,
                    label: 'Highlight Links',
                    icon: Link2,
                    active: state.links,
                  },
                  {
                    key: 'spacing' as const,
                    label: 'Text Spacing',
                    icon: AlignJustify,
                    active: state.spacing,
                  },
                  {
                    key: 'readable' as const,
                    label: 'Readable Font',
                    icon: Type,
                    active: state.readable,
                  },
                  {
                    key: 'cursor' as const,
                    label: 'Big Cursor',
                    icon: MousePointer2,
                    active: state.cursor,
                  },
                  {
                    key: 'pauseMotion' as const,
                    label: 'Pause Motion',
                    icon: PauseCircle,
                    active: state.pauseMotion,
                  },
                ].map((ctrl) => {
                  const Icon = ctrl.icon;
                  return (
                    <button
                      key={ctrl.key}
                      type="button"
                      aria-pressed={ctrl.active}
                      onClick={() => setState({ ...state, [ctrl.key]: !state[ctrl.key] })}
                      className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-[12px] font-semibold transition-colors cursor-pointer ${
                        ctrl.active
                          ? 'bg-[#17433B] text-white border-[#17433B]'
                          : 'bg-[#F8FBFA] text-[#0E1F1C] border-[#DCEBE6] hover:border-[#2A6E61]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{ctrl.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Read Aloud + Reset */}
              <div className="pt-2 border-t border-[#E4ECEA] flex items-center gap-2">
                {'speechSynthesis' in window && (
                  <button
                    type="button"
                    onClick={toggleSpeech}
                    className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-[12px] font-bold transition-colors cursor-pointer ${
                      speaking
                        ? 'bg-[#D62828] text-white'
                        : 'bg-[#E59B11] text-[#0D2924] hover:bg-[#F5B841]'
                    }`}
                  >
                    {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{speaking ? 'Stop Reading' : 'Read Aloud'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#CBDCD7] text-[12px] font-semibold text-[#405551] hover:bg-[#EEF5F3] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}