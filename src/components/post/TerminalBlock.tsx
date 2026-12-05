export function TerminalBlock({ output }: { output: string }) {
  return (
    <section className="terminal-block" aria-label="Simulated terminal output">
      <div className="terminal-header" aria-hidden="true">
        <span className="terminal-indicator" />
        <span>Terminal</span>
      </div>
      <pre className="terminal-output">
        <code>{output.replace(/\n$/, "")}</code>
      </pre>
    </section>
  );
}
