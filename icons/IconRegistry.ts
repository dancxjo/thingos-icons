import * as Icons from './Icons';
import { IconDefinition } from '../types';

export const ICON_REGISTRY: IconDefinition[] = [
  // SYSTEM / LIFECYCLE
  {
    id: 'dev.host',
    name: 'dev.Host',
    category: 'System Core',
    visual: 'A rounded rectangle “soil bed” with a taproot.',
    notes: ['Machine identity', 'Physical substrate'],
    Component: Icons.DevHost
  },
  {
    id: 'dev.cpu',
    name: 'dev.CPU',
    category: 'System Core',
    visual: 'A dense, multifaceted seed pod with internal vascular traces and dendritic filaments.',
    notes: ['Metabolic core', 'Processing bundle', 'Central energy flow'],
    Component: Icons.DevCpu
  },
  {
    id: 'dev.platform',
    name: 'dev.Platform',
    category: 'System Core',
    visual: 'A thick horizontal root plate serving as a foundational shelf.',
    notes: ['Underlying substrate', 'Hardware abstraction layer', 'Growth support'],
    Component: Icons.DevPlatform
  },
  {
    id: 'svc.cambium',
    name: 'svc.Cambium',
    category: 'System Core',
    visual: 'A thick growth ring cross-section.',
    notes: ['Internal growth layer', 'Reactive bus infrastructure', 'System transport'],
    Component: Icons.SvcCambium
  },
  {
    id: 'svc.root',
    name: 'svc.Root',
    category: 'System Core',
    visual: 'Onion-style gnarled base serving as the foundational anchor.',
    notes: ['System root', 'Foundational grounded node', 'Origin point'],
    Component: Icons.BotanicalRoot
  },
  {
    id: 'boot.module',
    name: 'boot.Module',
    category: 'Boot / Firmware',
    visual: 'A rhizome node segment with symmetrical connection pods.',
    notes: ['Portable logic unit', 'Self-contained component', 'Logical subdivision'],
    Component: Icons.BootModule
  },
  {
    id: 'svc.init',
    name: 'svc.Init',
    category: 'Boot / Firmware',
    visual: 'A sprout barely breaking the soil.',
    notes: ['Early bring-up', 'Coming alive'],
    Component: Icons.SvcInit
  },
  {
    id: 'svc.shutdown',
    name: 'svc.Shutdown',
    category: 'Boot / Firmware',
    visual: 'A leaf gently drooping downward.',
    notes: ['Orderly teardown', 'End of cycle'],
    Component: Icons.SvcShutdown
  },
  {
    id: 'svc.service',
    name: 'svc.Service',
    category: 'Observation / Events',
    visual: 'Sturdy stem with opposite leaves.',
    notes: ['Steady state', 'Persistence'],
    Component: Icons.SvcService
  },

  // EXECUTION / CONTROL
  {
    id: 'bran.bran',
    name: 'bran.Bran',
    category: 'System Core',
    visual: 'Proteacked seed coat.',
    notes: ['System container', 'Protection'],
    Component: Icons.Bran
  },
  {
    id: 'proc.kernel',
    name: 'proc.Kernel',
    category: 'System Core',
    visual: 'Dense system kernel seed.',
    notes: ['Core logic', 'Germ'],
    Component: Icons.ProcKernel
  },
  {
    id: 'svc.photosynthesis',
    name: 'svc.Photosynthesis',
    category: 'Execution',
    visual: 'A leaf absorbing energy/data dots.',
    notes: ['Energy synthesis', 'Data conversion', 'Resource processing'],
    Component: Icons.SvcPhotosynthesis
  },
  {
    id: 'proc.task',
    name: 'proc.Task',
    category: 'Execution',
    visual: 'Small bud on a short stem.',
    notes: ['Schedulable unit', 'Lightweight'],
    Component: Icons.ProcTask
  },
  {
    id: 'proc.job',
    name: 'proc.Job',
    category: 'Execution',
    visual: 'Bud with a tiny progress ring.',
    notes: ['Finite work', 'Batch task'],
    Component: Icons.ProcJob
  },
  {
    id: 'svc.worker',
    name: 'svc.Worker',
    category: 'Execution',
    visual: 'Two parallel stems, offset.',
    notes: ['Helper context', 'Parallelism'],
    Component: Icons.SvcWorker
  },
  {
    id: 'svc.scheduler',
    name: 'svc.Scheduler',
    category: 'Execution',
    visual: 'Rotational leaf loop.',
    notes: ['Execution orchestrator', 'Cycles'],
    Component: Icons.SvcScheduler
  },
  {
    id: 'proc.thread',
    name: 'proc.Thread',
    category: 'Execution',
    visual: 'Winding searching vine.',
    notes: ['Active growth path', 'Thin'],
    Component: Icons.ProcThread
  },

  // MEMORY / STORAGE
  {
    id: 'mem.heap',
    name: 'mem.Heap',
    category: 'Memory',
    visual: 'A loose soil mound.',
    notes: ['Dynamic memory', 'Irregular'],
    Component: Icons.MemHeap
  },
  {
    id: 'mem.stack',
    name: 'mem.Stack',
    category: 'Memory',
    visual: 'Vertical stack of flat stones.',
    notes: ['Call stack', 'Ordered'],
    Component: Icons.MemStack
  },
  {
    id: 'mem.page',
    name: 'mem.Page',
    category: 'Memory',
    visual: 'Single thin rounded tile.',
    notes: ['Smallest allocatable unit', 'Atom of memory'],
    Component: Icons.MemPage
  },
  {
    id: 'kind.bytespace',
    name: 'kind.Bytespace',
    category: 'Memory',
    visual: 'Seed pods growing along a stalk.',
    notes: ['Planty file', 'Sequential data'],
    Component: Icons.KindBytespace
  },
  {
    id: 'dev.storage',
    name: 'dev.Storage',
    category: 'Devices & Buses',
    visual: 'Seed pod with horizontal bands.',
    notes: ['Enclosed', 'Earthy'],
    Component: Icons.DevStorage
  },

  // ASSETS & MEDIA
  {
    id: 'asset.media',
    name: 'asset.Media',
    category: 'Assets & Media',
    visual: 'A glistening resin drop with a clear internal facet.',
    notes: ['Stored media resource', 'Harvested data', 'Immutable content asset'],
    Component: Icons.AssetMedia
  },

  // DEVICES / IO
  {
    id: 'dev.rtc.cmos',
    name: 'dev.RTC.Cmos',
    category: 'Devices & Buses',
    visual: 'A thick trunk cross-section showing growth rings with a radial circadian pointer.',
    notes: ['Persistent state record', 'Real-time hardware clock', 'Hardware configuration memory'],
    Component: Icons.DevRtcCmos
  },
  {
    id: 'dev.input',
    name: 'dev.Input',
    category: 'Devices & Buses',
    visual: 'Leaf pointing into a node.',
    notes: ['Sensors', 'Keyboard'],
    Component: Icons.DevInput
  },
  {
    id: 'dev.output',
    name: 'dev.Output',
    category: 'Devices & Buses',
    visual: 'Leaf pointing out of a node.',
    notes: ['Display', 'Actuator'],
    Component: Icons.DevOutput
  },
  {
    id: 'dev.network',
    name: 'dev.Network',
    category: 'Devices & Buses',
    visual: 'Branching twig with tips.',
    notes: ['Multiplicity', 'Interface'],
    Component: Icons.DevNetwork
  },

  // UI / PRESENTATION
  {
    id: 'ui.crown',
    name: 'ui.Crown',
    category: 'UI Tree',
    visual: 'A regal terminal canopy of leaves atop a central stalk.',
    notes: ['Ultimate UI apex', 'Top-level container', 'System header'],
    Component: Icons.UiCrown
  },
  {
    id: 'ui.bloom',
    name: 'ui.Bloom',
    category: 'UI Tree',
    visual: 'A majestic blossom with a botanical stem base.',
    notes: ['System readiness', 'Rich UI state', 'Matured interaction'],
    Component: Icons.UiBloom
  },
  {
    id: 'ui.scene',
    name: 'ui.Scene',
    category: 'UI Tree',
    visual: 'A canopy crown of leaves.',
    notes: ['Render tree', 'Large'],
    Component: Icons.UiScene
  },
  {
    id: 'ui.widget',
    name: 'ui.Widget',
    category: 'UI Tree',
    visual: 'Small leaf with interaction dot.',
    notes: ['Component', 'Interaction'],
    Component: Icons.UiWidget
  },
  {
    id: 'ui.cursor',
    name: 'ui.Cursor',
    category: 'UI Tree',
    visual: 'Thin tendril pointing tip.',
    notes: ['Pointer', 'Growth'],
    Component: Icons.UiCursor
  },
  {
    id: 'ui.theme',
    name: 'ui.Theme',
    category: 'UI Tree',
    visual: 'Three layered petals (Gray back, Color middle, White front).',
    notes: ['Style', 'Meaning'],
    Component: Icons.UiTheme
  },

  // TIME / STATE
  {
    id: 'time.clock',
    name: 'time.Clock',
    category: 'Time',
    visual: 'A circular flower head with internal stems acting as hands.',
    notes: ['Current time', 'Wall clock', 'Continuous flow'],
    Component: Icons.TimeClock
  },
  {
    id: 'time.timer',
    name: 'time.Timer',
    category: 'Time',
    visual: 'Bud with a ring around it.',
    notes: ['Event', 'Scheduled'],
    Component: Icons.TimeTimer
  },
  {
    id: 'time.interval',
    name: 'time.Interval',
    category: 'Time',
    visual: 'Two buds on a stem.',
    notes: ['Duration', 'Span'],
    Component: Icons.TimeInterval
  },
  {
    id: 'time.deadline',
    name: 'time.Deadline',
    category: 'Time',
    visual: 'Flower with a missing petal.',
    notes: ['Cutoff', 'Tension'],
    Component: Icons.TimeDeadline
  },

  // GRAPH / META
  {
    id: 'meta.graph',
    name: 'Graph',
    category: 'Graph / Binding',
    visual: 'Cluster of nodes in boundary.',
    notes: ['Subgraph', 'Space'],
    Component: Icons.MetaGraph
  },
  {
    id: 'meta.namespace',
    name: 'Namespace',
    category: 'Graph / Binding',
    visual: 'Label leaf on a branch.',
    notes: ['Scope', 'Identity'],
    Component: Icons.MetaNamespace
  },
  {
    id: 'meta.version',
    name: 'Version',
    category: 'Graph / Binding',
    visual: 'Dandelion seeds dispersing in the wind.',
    notes: ['Revision', 'Countable'],
    Component: Icons.MetaVersion
  },
  {
    id: 'meta.annotation',
    name: 'Annotation',
    category: 'Graph / Binding',
    visual: 'Hanging tag with a dot.',
    notes: ['Notes', 'Metadata'],
    Component: Icons.MetaAnnotation
  },

  // OBSERVATION / DIAGNOSTICS
  {
    id: 'meta.metric',
    name: 'Metric',
    category: 'Observation / Events',
    visual: 'Sprout with ascending leaves.',
    notes: ['Signal', 'Numeric'],
    Component: Icons.MetaMetric
  },
  {
    id: 'meta.trace',
    name: 'Trace',
    category: 'Observation / Events',
    visual: 'Winding path with dots.',
    notes: ['Execution', 'History'],
    Component: Icons.MetaTrace
  },
  {
    id: 'meta.alert',
    name: 'Alert',
    category: 'Observation / Events',
    visual: 'Bud with a tiny crack.',
    notes: ['Condition', 'Notable'],
    Component: Icons.MetaAlert
  }
];