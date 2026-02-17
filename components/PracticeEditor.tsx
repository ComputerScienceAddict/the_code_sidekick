'use client';

import dynamic from 'next/dynamic';
import * as React from 'react';
import rehypePrism from 'rehype-prism-plus';
import '@uiw/react-textarea-code-editor/dist.css';

const CodeEditor = dynamic(
  () => import('@uiw/react-textarea-code-editor').then((mod) => mod.default),
  { ssr: false }
);

const defaultPython = `def add(a, b):
    return a + b

# Edit and click Run
print(add(2, 3))`;

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/';

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<{
      runPythonAsync: (code: string) => Promise<unknown>;
      setStdout: (opts: { batched?: (s: string) => void }) => void;
      setStderr: (opts: { batched?: (s: string) => void }) => void;
      setStdin: (opts: { error?: boolean }) => void;
    }>;
  }
}

export default function PracticeEditor() {
  const [code, setCode] = React.useState(defaultPython);
  const [output, setOutput] = React.useState('');
  const [outputKind, setOutputKind] = React.useState<'idle' | 'out' | 'error'>('idle');
  const [isRunning, setIsRunning] = React.useState(false);
  const [loadStatus, setLoadStatus] = React.useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  type PyodideInstance = Awaited<ReturnType<NonNullable<Window['loadPyodide']>>>;
  const pyodideRef = React.useRef<PyodideInstance | null>(null);

  const loadPyodide = React.useCallback(async () => {
    if (pyodideRef.current) return pyodideRef.current;
    if (typeof window === 'undefined' || !window.loadPyodide) {
      setLoadStatus('loading');
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `${PYODIDE_CDN}pyodide.js`;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Pyodide'));
        document.head.appendChild(script);
      });
    }
    const loadFn = window.loadPyodide;
    if (!loadFn) {
      setLoadStatus('error');
      return null;
    }
    try {
      const pyodide = await loadFn({ indexURL: PYODIDE_CDN });
      pyodideRef.current = pyodide;
      setLoadStatus('ready');
      return pyodide;
    } catch (e) {
      setLoadStatus('error');
      setOutput(`Failed to load Python: ${e instanceof Error ? e.message : String(e)}`);
      setOutputKind('error');
      return null;
    }
  }, [pyodideRef]);

  const runCode = React.useCallback(async () => {
    const outChunks: string[] = [];
    const errChunks: string[] = [];

    const pyodide = await loadPyodide();
    if (!pyodide) return;

    setIsRunning(true);
    setOutput('');
    setOutputKind('out');

    pyodide.setStdout({ batched: (s: string) => { outChunks.push(s); } });
    pyodide.setStderr({ batched: (s: string) => { errChunks.push(s); } });
    pyodide.setStdin({ error: true });

    try {
      await pyodide.runPythonAsync(code);
      const out = outChunks.join('').trim();
      const err = errChunks.join('').trim();
      if (err) {
        setOutput(out ? `${out}\n\n${err}` : err);
        setOutputKind('error');
      } else {
        setOutput(out || '(no output)');
        setOutputKind('out');
      }
    } catch (e) {
      const out = outChunks.join('').trim();
      const msg = e instanceof Error ? e.message : String(e);
      let friendly = msg;
      if (msg.includes('Errno 29') || msg.includes('I/O error')) {
        friendly = 'I/O error in the browser. Avoid input(), file operations, or other unsupported I/O. Use print() for output.';
      }
      if (msg.includes('input()') || msg.includes('stdin')) {
        friendly = 'input() is not supported in the browser. Use print() to show values instead.';
      }
      setOutput(`${out ? out + '\n\n' : ''}${friendly}`);
      setOutputKind('error');
    } finally {
      setIsRunning(false);
    }
  }, [code, loadPyodide]);

  const handleReset = () => {
    setCode(defaultPython);
    setOutput('');
    setOutputKind('idle');
  };

  return (
    <div className="mt-8 md:mt-0 flex-1 flex flex-col gap-4 min-w-0">
      {/* Editor panel */}
      <div className="flex flex-col rounded-xl overflow-hidden border border-[#d2d2d7] bg-[#1e1e1e] shadow-md">
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#252526] border-b border-[#3c3c3c]">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <span className="text-[12px] text-[#9d9d9d] font-medium">
              script.py
            </span>
            {loadStatus === 'loading' && (
              <span className="text-[11px] text-[#6e6e73]">Loading Python runtime…</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1 rounded text-[12px] text-[#9d9d9d] hover:text-[#d4d4d4] hover:bg-white/5 transition-colors"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={runCode}
              disabled={isRunning || loadStatus === 'loading'}
              className="px-4 py-1.5 rounded-md bg-[#0e639c] hover:bg-[#1177bb] disabled:opacity-50 disabled:pointer-events-none text-white text-[12px] font-semibold transition-colors"
            >
              {loadStatus === 'loading'
                ? 'Loading…'
                : isRunning
                  ? 'Running…'
                  : 'Run'}
            </button>
          </div>
        </div>
        <div className="flex-1 min-h-0 [&_.w-tc-editor]:!min-h-[260px] [&_.w-tc-editor]:!rounded-none [&_.w-tc-editor]:!border-0">
          <CodeEditor
            value={code}
            language="py"
            placeholder="Enter Python code..."
            onChange={(evn) => setCode(evn.target.value)}
            padding={16}
            data-color-mode="dark"
            rehypePlugins={[
              [rehypePrism, { ignoreMissing: true, showLineNumbers: true }],
            ]}
            style={{
              fontSize: 14,
              minHeight: 260,
              lineHeight: 1.6,
              backgroundColor: '#1e1e1e',
              fontFamily: 'ui-monospace, SF Mono, Consolas, Liberation Mono, Menlo, monospace',
            }}
          />
        </div>
      </div>

      {/* Output panel */}
      <div className="flex flex-col rounded-xl overflow-hidden border border-[#d2d2d7] bg-[#1e1e1e] shadow-md">
        <div className="flex items-center gap-2 px-4 py-2.5 bg-[#252526] border-b border-[#3c3c3c]">
          <span className="text-[12px] text-[#9d9d9d] font-medium">Output</span>
          {outputKind === 'error' && (
            <span className="text-[11px] text-[#f14c4c]">Error</span>
          )}
        </div>
        <pre
          className={`p-4 min-h-[100px] max-h-[220px] overflow-auto text-[13px] leading-relaxed font-mono whitespace-pre-wrap break-words ${
            outputKind === 'error'
              ? 'text-[#f14c4c] bg-[#1e1e1e]'
              : output
                ? 'text-[#d4d4d4] bg-[#1e1e1e]'
                : 'text-[#6e6e73] bg-[#1e1e1e]'
          }`}
        >
          {output || 'Run your code to see output here.'}
        </pre>
      </div>
    </div>
  );
}
