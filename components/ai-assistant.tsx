'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Mic } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

type Msg = { role: 'bot' | 'user'; text: string };

const SUGGESTIONS = [
  'How do I apply for an income certificate?',
  'Am I eligible for PM Kisan?',
  'Track my complaint CMP-2026-0421',
  'When is the next Gram Sabha?',
];

const RESPONSES: Record<string, string> = {
  'income certificate': 'To apply for an Income Certificate: 1) Go to Citizen Services → Income Certificate. 2) Fill the application with your family income details. 3) Upload Aadhaar, bank passbook and salary slip (if any). 4) Pay the ₹20 fee online. 5) You will receive a tracking ID. The certificate is issued within 15 working days.',
  'pm kisan': 'PM Kisan Samman Nidhi eligibility: You must be a small/marginal farmer holding cultivable land, and not an income-tax payer. Required documents: Aadhaar, land records, bank passbook. Benefit: ₹6,000/year in 3 installments. Visit the Schemes page to apply online.',
  'gram sabha': 'The next Gram Sabha is scheduled for 15 August 2026 at 11:00 AM at Panchayat Bhawan. The agenda includes budget approval, project review, and a property tax proposal. The agenda document is published on the portal one week before the meeting.',
  'complaint': 'To track complaint CMP-2026-0421: Status is "In Progress" — the Electricity Department has inspected the faulty street light near House No. 14 and a replacement fixture has been dispatched. Estimated resolution: 28 July 2026.',
  'property tax': 'Property tax can be paid online via the Payments module. A 5% rebate is available if paid before August 31. You can pay using UPI, debit card or net banking. A digital receipt is generated instantly and saved to your payment history.',
  'birth certificate': 'To get a Birth Certificate: 1) Go to Citizen Services → Birth Certificate. 2) Fill in the child\'s and parents\' details. 3) Upload the hospital discharge card and parents\' Aadhaar. 4) Submit — there is no fee. The certificate is issued within 7 working days.',
  'hello': 'Namaste! I am your e-Panchayat AI Assistant. I can help you with: applying for certificates, checking scheme eligibility, tracking complaints, Gram Sabha details, and payments. How can I assist you today?',
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('income certificate')) return RESPONSES['income certificate'];
  if (lower.includes('pm kisan') || lower.includes('kisan')) return RESPONSES['pm kisan'];
  if (lower.includes('gram sabha') || lower.includes('meeting')) return RESPONSES['gram sabha'];
  if (lower.includes('complaint') || lower.includes('track')) return RESPONSES['complaint'];
  if (lower.includes('property tax') || lower.includes('tax')) return RESPONSES['property tax'];
  if (lower.includes('birth')) return RESPONSES['birth certificate'];
  if (lower.includes('hello') || lower.includes('namaste') || lower.includes('hi ')) return RESPONSES['hello'];
  return 'I can help you with certificates, schemes, complaints, Gram Sabha, payments and more. Try asking "How do I apply for an income certificate?" or "Am I eligible for PM Kisan?" You can also use the voice button to speak your question.';
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'bot', text: 'Namaste! I am your e-Panchayat AI Assistant. I can help you apply for services, check scheme eligibility, track complaints and more. How can I help you today?' },
  ]);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: getResponse(text) }]);
      setTyping(false);
    }, 800);
  };

  return (
    <>
      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 animate-pulse-soft"
          aria-label="Open AI Assistant"
        >
          <Sparkles className="h-6 w-6" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 flex h-[32rem] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl animate-fade-up">
          {/* Header */}
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20">
                <Bot className="h-5 w-5" />
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold">AI Assistant</p>
                <p className="text-[11px] opacity-80">e-Panchayat Help</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-md p-1 hover:bg-primary-foreground/10">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="scrollbar-thin flex-1 space-y-3 overflow-y-auto bg-muted/30 p-4">
            {messages.map((m, i) => (
              <div key={i} className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div
                  className={cn(
                    'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm',
                    m.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-sm'
                      : 'bg-card border border-border rounded-bl-sm'
                  )}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-border bg-card px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: '0ms' }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: '150ms' }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-1.5 border-t border-border px-3 py-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-border p-3">
            <button aria-label="Voice input" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-muted">
              <Mic className="h-4 w-4" />
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              placeholder="Ask a question..."
              className="flex-1 rounded-full bg-muted px-4 py-2 text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button size="icon" className="h-9 w-9 shrink-0 rounded-full" onClick={() => send(input)} aria-label="Send">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
