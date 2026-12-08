import React, { useState, useRef, useEffect } from 'react';
import { Terminal, RotateCcw, CornerDownLeft } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const QUICK_COMMANDS = ['help', 'about', 'experience', 'projects', 'skills', 'education', 'contact', 'clear'];

export default function TerminalConsole() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'ammey@portfolio:~$ ./init_profile.sh',
    },
    {
      type: 'output',
      text: `Loaded profile for ${PORTFOLIO_DATA.profile.name} (${PORTFOLIO_DATA.profile.currentCompany}).\nClick a command below or type "help".`,
    },
  ]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const nextHistory = [...history, { type: 'command', text: `ammey@portfolio:~$ ${rawCmd}` }];

    switch (cmd) {
      case 'help':
        nextHistory.push({
          type: 'output',
          text: [
            'Commands: about | experience | projects | skills | education | contact | clear',
          ].join('\n'),
        });
        break;

      case 'about':
      case 'whoami':
        nextHistory.push({
          type: 'output',
          text: `${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.role}\n${PORTFOLIO_DATA.profile.tagline}`,
        });
        break;

      case 'experience':
        nextHistory.push({
          type: 'output',
          text: PORTFOLIO_DATA.experience
            .map((e) => `• ${e.role} @ ${e.company} (${e.period}, ${e.location})`)
            .join('\n'),
        });
        break;

      case 'projects':
        nextHistory.push({
          type: 'output',
          text: PORTFOLIO_DATA.projects
            .map((p) => `• ${p.title}\n  Stack: ${p.tech.slice(0, 5).join(', ')}`)
            .join('\n\n'),
        });
        break;

      case 'skills':
        nextHistory.push({
          type: 'output',
          text: PORTFOLIO_DATA.skills
            .map((s) => `${s.category}: ${s.items.join(', ')}`)
            .join('\n'),
        });
        break;

      case 'education':
        nextHistory.push({
          type: 'output',
          text: `${PORTFOLIO_DATA.profile.education.institution}\n${PORTFOLIO_DATA.profile.education.degree} (${PORTFOLIO_DATA.profile.education.period})`,
        });
        break;

      case 'contact':
        nextHistory.push({
          type: 'output',
          text: `Email: ${PORTFOLIO_DATA.profile.email}\nPhone: ${PORTFOLIO_DATA.profile.phone}\nGitHub: ${PORTFOLIO_DATA.profile.github}\nLinkedIn: ${PORTFOLIO_DATA.profile.linkedin}`,
        });
        break;

      default:
        nextHistory.push({
          type: 'error',
          text: `Command not found: "${rawCmd}". Try "help".`,
        });
    }

    setHistory(nextHistory);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
  };

  return (
    <div className="border-2 border-zinc-900 dark:border-zinc-300 bg-zinc-950 text-zinc-100 shadow-[5px_5px_0px_0px_#18181b] dark:shadow-[5px_5px_0px_0px_#10b981]">
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b-2 border-zinc-800 bg-zinc-900">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
          <span className="ml-1.5 font-mono text-xs text-zinc-300 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            ammey@portfolio:~
          </span>
        </div>
        <button
          type="button"
          onClick={() => executeCommand('clear')}
          title="Clear terminal"
          className="text-zinc-400 hover:text-white p-1 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Chips */}
      <div className="px-3.5 py-2 bg-zinc-900/50 border-b border-zinc-800 flex flex-wrap gap-1.5">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="px-2 py-0.5 text-[11px] font-mono bg-zinc-800 hover:bg-emerald-400 hover:text-zinc-950 text-zinc-300 border border-zinc-700 transition-colors"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Output Area */}
      <div
        ref={containerRef}
        className="p-3.5 h-48 overflow-y-auto font-mono text-xs space-y-2 bg-zinc-950"
      >
        {history.map((item, idx) => (
          <div key={idx} className="leading-relaxed whitespace-pre-wrap">
            {item.type === 'command' && <div className="text-amber-300 font-bold">{item.text}</div>}
            {item.type === 'system' && <div className="text-emerald-400 font-bold">{item.text}</div>}
            {item.type === 'output' && <div className="text-zinc-300">{item.text}</div>}
            {item.type === 'error' && <div className="text-rose-400">{item.text}</div>}
          </div>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center border-t border-zinc-800 bg-zinc-900 px-3.5 py-2"
      >
        <span className="font-mono text-xs text-emerald-400 font-bold mr-2 select-none">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command..."
          aria-label="Terminal command input"
          className="flex-1 bg-transparent font-mono text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none"
        />
        <button
          type="submit"
          className="px-2 py-1 bg-emerald-400 hover:bg-emerald-300 text-zinc-950 font-mono text-[11px] font-bold flex items-center gap-1"
        >
          RUN <CornerDownLeft className="w-3 h-3" />
        </button>
      </form>
    </div>
  );
}
