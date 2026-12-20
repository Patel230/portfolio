export const labViews = [
  { id: 'playground', label: 'AI playground' },
  { id: 'cases', label: 'Case studies' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'setup', label: 'Developer setup' }
]

export const studies = [
  {
    id: 'graphdone',
    title: 'GraphDone',
    outcome:
      'A teammate can add a dependency in React. An agent can then see the same blocker through MCP.',
    focus: 'Shared work graph',
    headline: 'One graph for people and agents',
    question:
      'When a task is blocked, how can a teammate and an AI agent discover the same dependency?',
    decision:
      'Represent work as nodes and dependencies. The React workspace and MCP tools give people and agents two ways to inspect the same graph.',
    tradeoff:
      'Both clients need consistent permissions and dependency rules. A useful check is to add a blocker in the UI and ask an agent what can start next.',
    example: 'Find blocked tasks for my team',
    keywords:
      'coordinate shared tasks blockers dependencies teams teamwork collaborate projects project management planning',
    nodes: [
      [
        'React & MCP',
        'A teammate opens a work item in React or an agent requests it through an MCP tool. Both start with a specific item.'
      ],
      [
        'GraphQL',
        'The API describes related work as connected records. A client can ask for an item and its dependencies together.'
      ],
      [
        'Work graph',
        'Edges encode which work depends on another item. A pending prerequisite explains why a task is blocked.'
      ],
      [
        'Workspace',
        'The hosted app runs on Cloudflare. Teams that want to manage their own installation can run the open-source core.'
      ]
    ]
  },
  {
    id: 'reflect',
    title: 'Reflect',
    outcome: 'A developer can change the model mid-session and keep the same plugin profile.',
    focus: 'Coding agents',
    headline: 'A coding agent that can change models',
    question:
      'How can a developer switch models without rebuilding a terminal workflow or reconfiguring every tool?',
    decision:
      'Keep the coding session in a Go CLI. Separate the choice of model from the plugin profile and let the developer manage running services during the session.',
    tradeoff:
      'Different providers support different tool calls. Switching models still calls for checking that a required tool works with the new provider.',
    example: 'Switch models in my terminal',
    keywords:
      'plugins plugin profiles services terminal coding code editor shell models model providers switch llm language tools programming developer',
    nodes: [
      [
        'Go CLI',
        'Enter a coding task from the project directory. The terminal is the interface for the session.'
      ],
      [
        'Agent',
        'The agent works with the task and available context to decide what to request from a model.'
      ],
      [
        'Model',
        'A model provider returns a response or tool request. Model choice can change while the interface stays familiar.'
      ],
      [
        'Plugins',
        'The selected profile determines the available plugins. Service controls let the developer manage them during a session.'
      ]
    ]
  },
  {
    id: 'trace',
    title: 'Trace',
    outcome:
      'A developer can trace a line to the turn that changed it and rewind just that turn, even after a rebase.',
    focus: 'Local history',
    headline: 'Rewind an agent’s edits, one turn at a time',
    question:
      'Which agent turn changed a line of code if several edits landed between two commits?',
    decision:
      'Capture the history of individual turns locally. Line attribution can then point to a turn even after the Git history changes.',
    tradeoff:
      'Local history takes disk space and belongs to the machine that recorded it. It complements the commits teammates share through Git.',
    example: 'Undo an agent edit after a rebase',
    keywords:
      'blame who changed file changes rollback restore undo revert recover rewind fork git rebase history memory local offline debug edits edit previous turn commits attribution',
    nodes: [
      [
        'Agent turn',
        'A prompt and the resulting edits form a single unit of work, even when no Git commit was made.'
      ],
      [
        'Local history',
        'A local SQLite store keeps turn history available for inspection without a remote service.'
      ],
      [
        'Line blame',
        'Choose a line to trace an edit back to its originating turn, even if commits were rewritten.'
      ],
      ['Rewind or fork', 'Return to an earlier turn or fork from it to try another approach.']
    ]
  },
  {
    id: 'monarch',
    title: 'Monarch Tractor',
    focus: 'Fleet monitoring',
    headline: 'When a tractor goes quiet',
    question:
      'A tractor stops sending updates from a farm. Is the machine idle, or has the team lost visibility into it?',
    decision:
      'I built real-time monitoring pipelines with Telegraf, InfluxDB, Grafana and CloudWatch. I also wrote runbooks so teammates could follow the same troubleshooting steps.',
    outcome:
      'Our team cut incident response time by 40%. I supported 100+ autonomous tractors on commercial farms in the US.',
    tradeoff:
      'A short alert window catches gaps quickly, but a brief delay can wake up the team. A longer window gives late messages time to arrive at the cost of slower detection.',
    example: 'Investigate missing tractor telemetry',
    keywords:
      'fleet monitoring incident response metrics alerts alerting observability uptime tractors farm robotics autonomous mqtt aws dashboards sensor data',
    nodes: [
      [
        'Tractor',
        'A tractor sends updates from the field. The time of the last update tells the team how fresh the reported state is.'
      ],
      [
        'Cloud',
        'I worked on MQTT communication and AWS services for the fleet. A gap here can leave a dashboard showing an older reading.'
      ],
      [
        'Metrics',
        'I used Telegraf and InfluxDB to collect and store time-series data. The history gives a single missing update context.'
      ],
      [
        'Response',
        'Compare the timing of the gap with other tractors and cloud service metrics. A gap across the fleet suggests a different starting point than one missing tractor.'
      ]
    ]
  }
]
