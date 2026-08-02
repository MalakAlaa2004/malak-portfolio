/* ==========================================================================
   LANGGRAPH AGENT WORKFLOW SIMULATOR
   Interactive step-by-step agent graph simulator with LangSmith state tracing
   ========================================================================== */

(function () {
  const runBtn = document.getElementById('run-agent-btn');
  const resetBtn = document.getElementById('reset-agent-btn');
  const terminalLogs = document.getElementById('agent-terminal-logs');

  if (!runBtn || !terminalLogs) return;

  const nodes = {
    intent: document.getElementById('node-user-intent'),
    planner: document.getElementById('node-planner'),
    writer: document.getElementById('node-codewriter'),
    sandbox: document.getElementById('node-sandbox'),
    hitl: document.getElementById('node-hitl')
  };

  let isRunning = false;
  let timerId = null;

  function appendLog(text, type = 'info') {
    const div = document.createElement('div');
    div.className = `log-line ${type}`;
    div.innerHTML = `[${new Date().toLocaleTimeString()}] ${text}`;
    terminalLogs.appendChild(div);
    terminalLogs.scrollTop = terminalLogs.scrollHeight;
  }

  function setNodeStatus(node, statusText, stateClass) {
    if (!node) return;
    const statusEl = node.querySelector('.node-status');
    node.className = `agent-node ${stateClass}`;
    if (statusEl) statusEl.textContent = statusText;
  }

  function resetSimulation() {
    clearTimeout(timerId);
    isRunning = false;
    runBtn.disabled = false;

    Object.values(nodes).forEach(node => {
      setNodeStatus(node, 'Standby', '');
    });

    terminalLogs.innerHTML = `
      <div class="log-line info">[System] LangGraph MemorySaver Checkpointer initialized.</div>
      <div class="log-line info">[System] Ready to trigger autonomous multi-agent graph simulation...</div>
    `;
  }

  function runAgentPipeline() {
    if (isRunning) return;
    isRunning = true;
    runBtn.disabled = true;

    terminalLogs.innerHTML = '';
    appendLog('=== TRIGGERING LANGGRAPH AGENT EXECUTION GRAPH ===', 'highlight');

    // STEP 1: Intent Router (MCP)
    setNodeStatus(nodes.intent, 'Processing...', 'active');
    appendLog('Node [1/5]: MCP Domain Router receiving request: "Develop Data Leakage Audit Module with Self-Correction"', 'info');

    timerId = setTimeout(() => {
      setNodeStatus(nodes.intent, 'Routed ✓', 'success');
      appendLog('MCP Router: Classified domain as Agentic CodeWriter + Sandboxed Execution.', 'success');

      // STEP 2: Planner Node
      setNodeStatus(nodes.planner, 'Planning...', 'active');
      appendLog('Node [2/5]: Deep Research Planner building execution DAG and state reducers...', 'info');

      timerId = setTimeout(() => {
        setNodeStatus(nodes.planner, 'State Graph Ready ✓', 'success');
        appendLog('Planner: Configured LangGraph state reducers `operator.add` & checkpointer.', 'success');

        // STEP 3: CodeWriter Agent (First Draft)
        setNodeStatus(nodes.writer, 'Writing Code...', 'active');
        appendLog('Node [3/5]: CodeWriter Agent generating initial Python script + pytest suite...', 'info');

        timerId = setTimeout(() => {
          setNodeStatus(nodes.writer, 'Draft #1 Created ✓', 'success');
          appendLog('CodeWriter: Generated 142 lines of code. Dispatching to Sandbox Runner.', 'info');

          // STEP 4: Sandboxed Test Runner (Simulated Fail & Self-Fix)
          setNodeStatus(nodes.sandbox, 'Running PyTest...', 'active');
          appendLog('Node [4/5]: Executing pytest in isolated Docker sandbox...', 'warning');

          timerId = setTimeout(() => {
            appendLog('[SANDBOX WARNING] Test #3 Failed: AssertionError in data_leakage_detector.py:L48', 'error');
            appendLog('[SELF-HEALING LOOP] Catching traceback... Sending error stack back to CodeWriter Node!', 'highlight');
            setNodeStatus(nodes.sandbox, 'Self-Correcting...', 'error');

            timerId = setTimeout(() => {
              appendLog('CodeWriter Agent: Refactored indexing logic & patched target variable leak.', 'info');
              appendLog('[SANDBOX RETRY] Re-executing unit tests...', 'warning');

              timerId = setTimeout(() => {
                setNodeStatus(nodes.sandbox, 'All Tests Passed (4/4) ✓', 'success');
                appendLog('[SANDBOX SUCCESS] Pytest output: 4 passed, 0 failed in 0.42s!', 'success');

                // STEP 5: HITL Manager Checkpoint
                setNodeStatus(nodes.hitl, 'HITL Pause (Awaiting Auth)', 'active');
                appendLog('Node [5/5]: LangGraph Interrupt triggered! Waiting for Manager Approval Checkpoint...', 'warning');

                timerId = setTimeout(() => {
                  setNodeStatus(nodes.hitl, 'Authorized & Deployed ✓', 'success');
                  appendLog('HITL Checkpoint: Authorization Granted! Graph State Saved to MemorySaver.', 'success');
                  appendLog('LangSmith Telemetry: Traced 22 graph nodes, total latency: 1.84s, tokens: 1,420.', 'highlight');
                  appendLog('=== MULTI-AGENT EXECUTION COMPLETE ===', 'success');
                  runBtn.disabled = false;
                  isRunning = false;
                }, 2000);

              }, 1800);
            }, 1800);
          }, 1800);
        }, 1500);
      }, 1500);
    }, 1200);
  }

  runBtn.addEventListener('click', runAgentPipeline);
  resetBtn.addEventListener('click', resetSimulation);
})();
