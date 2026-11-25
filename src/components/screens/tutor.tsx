'use client';
import { memo, useEffect, useRef, useState, type RefObject } from 'react';
import Link from 'next/link';
import { ArrowLeft, Leaf, MessageCircle, Plus, Send, Trash2 } from 'lucide-react';
import { CHAT_TTL_DAYS, type ChatMessage } from '@/lib/cloud-state';
import { getScenario, scenarios } from '@/lib/scenarios';
import { useCloudLearning } from '@/hooks/use-cloud-learning';
import { TUTOR_DRAFT_KEY } from '@/lib/views';
import FeedbackText from '../feedback-text';
import VoicePractice from '../voice-practice';
import { useI18n } from '@/i18n/client';
import { serverText } from '@/i18n/runtime';

/** Author of the learner's messages in saved chats; a stored marker, shown as `t.tutor.you`. */
const USER = 'Вы';


export default function Tutor() {
  const cloud = useCloudLearning();
  const { t, intl } = useI18n(); const tu = t.tutor; const scenarioText = tu.scenarios;
  const profile = cloud.snapshot.progress.profile; const level = profile?.level || 'A1';
  // Every visit starts a new chat; it is saved only once the first message is sent.
  const [activeId, setActiveId] = useState<string | null>(null); const [newRole, setNewRole] = useState(scenarios[0].id);
  const [message, setMessage] = useState(''); const [busy, setBusy] = useState(false); const [tutorError, setTutorError] = useState('');
  const chatEnd = useRef<HTMLDivElement>(null);
  const active = cloud.snapshot.chats.find(c => c.id === activeId); const role = active?.role || newRole; const scene = getScenario(role); const chat = active?.messages || [];
  useEffect(() => { try { const draft = sessionStorage.getItem(TUTOR_DRAFT_KEY); if (draft) { setMessage(draft); sessionStorage.removeItem(TUTOR_DRAFT_KEY); } } catch {} }, []);
  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [chat, busy]);
  const append = (id: string, m: ChatMessage) => cloud.update(s => ({ ...s, chats: s.chats.some(c => c.id === id) ? s.chats.map(c => c.id === id ? { ...c, messages: [...c.messages, m] } : c) : [...s.chats, { id, role, created: Date.now(), messages: [m] }].slice(-30) }));
  const send = async (text = message) => {
    if (!text.trim() || busy) return;
    const id = activeId ?? crypto.randomUUID();
    setBusy(true); setTutorError(''); append(id, { author: USER, text }); setActiveId(id); setMessage('');
    try {
      const response = await fetch('/api/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text, history: chat.slice(-12).map(c => ({ role: c.author === USER ? 'user' : 'assistant', content: c.text })), role, level, turn: chat.filter(c => c.author === USER).length + 1 }) });
      const result = await response.json();
      if (!response.ok) { setTutorError(serverText(result.error, tu.noReply)); setMessage(text); } else append(id, { author: scene.partner, text: result.reply });
    } catch { setTutorError(t.common.noConnectionRetry); setMessage(text); } finally { setBusy(false); }
  };
  const open = (id: string | null) => { setActiveId(id); setTutorError(''); };
  const remove = (id: string) => { if (!confirm(tu.deleteConfirm)) return; cloud.update(s => ({ ...s, chats: s.chats.filter(c => c.id !== id) })); if (id === activeId) open(null); };
  if (!cloud.ready) return <div className="loading" style={{ flexDirection: 'column', fontSize: 18 }}><Leaf />{cloud.error || tu.loading}{cloud.error && <button className="button primary" onClick={() => void cloud.reload()}>{t.common.retryLoad}</button>}</div>;
  return <div className="tutor-page">
    <header className="tutor-header"><Link href="/" className="brand" aria-label={t.common.toHome}><span className="brand-mark"><Leaf size={22} /></span>Lernazo</Link><span className="muted small sync-text">{cloud.status}</span><Link href="/" className="small-link"><ArrowLeft size={18} />{tu.back}</Link></header>
    {cloud.error && <p className="notice" role="alert">{cloud.error}</p>}
    <div className="tutor-layout">
      <aside className="chat-list" aria-label={tu.chats}>
        <button className="button primary" disabled={busy} onClick={() => open(null)}><Plus size={17} />{tu.newChat}</button>
        {cloud.snapshot.chats.length ? [...cloud.snapshot.chats].reverse().map(c => <div className="chat-item" key={c.id}><button disabled={busy} aria-current={c.id === activeId ? 'page' : undefined} className={`role-card ${c.id === activeId ? 'selected' : ''}`} onClick={() => open(c.id)}><strong>{c.messages.find(m => m.author === USER)?.text.slice(0, 60) || tu.conversation}</strong><small>{scenarioText[c.role]?.title || c.role}{c.created ? ` · ${new Date(c.created).toLocaleDateString(intl, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : ''}</small></button><button className="icon-button" disabled={busy} aria-label={tu.deleteChat} title={tu.deleteChat} onClick={() => remove(c.id)}><Trash2 size={16} /></button></div>) : <p className="muted small">{tu.empty}</p>}
      </aside>
      <section className="chat-panel"><div className="chat-top"><MessageCircle size={20} /><strong>{scenarioText[scene.id].title}</strong><span className="muted small">{tu.german(level)}</span></div><Messages partner={scene.partner} opening={level === 'A1' ? scene.opening.a1 : scene.opening.a2} chat={chat} busy={busy} tutorError={tutorError} chatEnd={chatEnd} /><form className="chat-form" onSubmit={e => { e.preventDefault(); void send(); }}><label className="sr-only" htmlFor="message">{tu.messageLabel}</label><textarea id="message" maxLength={8000} placeholder="Schreib einfach los …" value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(); } }} /><button className="button primary" disabled={busy || !message.trim()} type="submit" aria-label={tu.send}><Send size={18} /></button></form></section>
      <aside className="tutor-info">{active ? <><h3>{tu.partner}</h3><p className="muted">{tu.partnerText(scene.partner, scenarioText[scene.id].goal)}</p></> : <><h3>{tu.choose}</h3>{scenarios.map(({ id }) => <button className={`role-card ${newRole === id ? 'selected' : ''}`} disabled={busy} onClick={() => setNewRole(id)} key={id}><strong>{scenarioText[id].title}</strong><small>{scenarioText[id].goal}</small></button>)}</>}<p className="muted small">{tu.privacy(CHAT_TTL_DAYS)}</p></aside>
    </div>
  </div>;
}

// Memoised so typing in the composer does not re-render (and re-voice) every message.
const Messages = memo(function Messages({ partner, opening, chat, busy, tutorError, chatEnd }: { partner: string; opening: string; chat: ChatMessage[]; busy: boolean; tutorError: string; chatEnd: RefObject<HTMLDivElement | null> }) {
  const tu = useI18n().t.tutor;
  return <div className="messages"><div className="chat-message assistant"><small>{partner}</small><p lang="de">{opening}</p><small>{tu.start}</small></div>{chat.map((c, i) => <div className={`chat-message ${c.author === USER ? 'user' : 'assistant'}`} key={i}><small>{c.author === USER ? tu.you : c.author}</small><FeedbackText text={c.text}/>{c.author!==USER && <VoicePractice text={c.text.split('\n\n')[0]}/>}</div>)}<div ref={chatEnd}/>{busy && <p role="status" className="muted">{tu.thinking}</p>}{tutorError && <p role="alert" className="notice">{tutorError}</p>}</div>;
});
