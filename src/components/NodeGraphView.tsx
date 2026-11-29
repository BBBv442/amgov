import { useState } from 'react';
import { Download, LayoutGrid, Server, Shield, ZoomIn, ZoomOut } from 'lucide-react';
import { LINEAGE_EDGES, LINEAGE_NODES } from '../data/amgoalData';
import type { ChannelFilter, LineageNode } from '../types/governance';
import { filterLineageByChannel } from '../utils/governanceLogic';

const NODE_WIDTH = 206;
const NODE_HEIGHT = 88;

const CHANNEL_BUTTONS: Array<{ id: ChannelFilter; label: string }> = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'api', label: '1. API' },
  { id: 'download', label: '2. ดาวน์โหลด' },
  { id: 'dashboard', label: '3. Dashboard' },
];

const CHANNEL_COLORS: Record<string, string> = {
  api: '#0F294A',
  download: '#B45309',
  dashboard: '#15803D',
};

export function NodeGraphView() {
  const [channelFilter, setChannelFilter] = useState<ChannelFilter>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('core-pdpa');
  const [zoom, setZoom] = useState<number>(1);

  const { nodes: visibleNodes, edges: visibleEdges } = filterLineageByChannel(
    LINEAGE_NODES,
    LINEAGE_EDGES,
    channelFilter
  );

  const selectedNode: LineageNode =
    LINEAGE_NODES.find((n) => n.id === selectedNodeId) ?? LINEAGE_NODES[0];

  const connectedEdges = visibleEdges.filter(
    (e) => e.from === selectedNode.id || e.to === selectedNode.id
  );

  const getNodeById = (id: string) =>
    LINEAGE_NODES.find((n) => n.id === id);

  return (
    <div className="space-y-6">
      {/* Control Toolbar */}
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Node Graph เส้นทางและการเรียกใช้ข้อมูล (Data Lineage & Usage Graph)
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              คลิกที่ Node เพื่อตรวจสอบมาตรฐานความปลอดภัย, PDPA Masking, FATF Alignment
              และเลือกกรองตามช่องทางการนำไปใช้งาน
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="กรองตามช่องทางการใช้ข้อมูล"
              className="flex flex-wrap items-center gap-1 rounded-md border border-slate-200 bg-slate-100 p-1"
            >
              {CHANNEL_BUTTONS.map((btn) => {
                const active = channelFilter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setChannelFilter(btn.id)}
                    aria-pressed={active}
                    className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.1).toFixed(2))))}
                aria-label="ย่อขนาด Node Graph"
                className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="px-1.5 font-mono text-xs tabular-nums text-slate-700">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.1).toFixed(2))))}
                aria-label="ขยายขนาด Node Graph"
                className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split: Interactive Node Graph Canvas + Inspector Panel */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Interactive Canvas */}
        <section
          aria-label="แผนภาพ Node Graph การไหลของข้อมูล"
          className="rounded-lg border border-slate-200 bg-white p-5 xl:col-span-8"
        >
          {/* Legend Row (unboxed text with color swatches, never pills) */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-5 rounded-xs bg-[#0F294A]" aria-hidden="true" />
                <span>เส้นทาง API (Real-Time)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-5 rounded-xs bg-[#B45309]" aria-hidden="true" />
                <span>เส้นทางดาวน์โหลดเข้ารหัส (Batch)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-5 rounded-xs bg-[#15803D]" aria-hidden="true" />
                <span>เส้นทาง Dashboard (Aggregated BI)</span>
              </span>
            </div>
            <span className="font-mono text-[11px] tabular-nums text-slate-500">
              แสดง {visibleNodes.length} Nodes · {visibleEdges.length} Connections
            </span>
          </div>

          <div className="overflow-x-auto pb-2">
            <div
              data-testid="lineage-graph-canvas"
              style={{
                width: `${692 * zoom}px`,
                height: `${524 * zoom}px`,
              }}
              className="relative mx-auto rounded-md border border-slate-200 bg-slate-50/70"
            >
              <div
                style={{
                  width: '692px',
                  height: '524px',
                  transform: `scale(${zoom})`,
                  transformOrigin: 'top left',
                }}
                className="relative"
              >
                {/* Layer Column Headers */}
                <div className="pointer-events-none absolute top-3 left-[12px] w-[206px] text-xs font-semibold text-slate-500">
                  1. แหล่งข้อมูลต้นทาง (Sources)
                </div>
                <div className="pointer-events-none absolute top-3 left-[242px] w-[206px] text-xs font-semibold text-slate-500">
                  2. แกนกลางธรรมาภิบาลและ PDPA
                </div>
                <div className="pointer-events-none absolute top-3 left-[472px] w-[206px] text-xs font-semibold text-slate-500">
                  3. ช่องทางการนำไปใช้
                </div>

                {/* SVG Edges Layer */}
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 692 524"
                  aria-hidden="true"
                >
                  <defs>
                    <marker
                      id="arrow-api"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0F294A" />
                    </marker>
                    <marker
                      id="arrow-download"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#B45309" />
                    </marker>
                    <marker
                      id="arrow-dashboard"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M 0 1 L 8 5 L 0 9 z" fill="#15803D" />
                    </marker>
                  </defs>

                  {visibleEdges.map((edge, idx) => {
                    const source = getNodeById(edge.from);
                    const target = getNodeById(edge.to);
                    if (!source || !target) return null;

                    const isVerticalInternal = source.x === target.x;
                    const x1 = isVerticalInternal
                      ? source.x + NODE_WIDTH / 2
                      : source.x + NODE_WIDTH;
                    const y1 = isVerticalInternal
                      ? source.y + NODE_HEIGHT
                      : source.y + NODE_HEIGHT / 2;
                    const x2 = isVerticalInternal ? target.x + NODE_WIDTH / 2 : target.x;
                    const y2 = isVerticalInternal
                      ? target.y
                      : target.y + NODE_HEIGHT / 2;

                    const isHighlighted =
                      selectedNode.id === edge.from || selectedNode.id === edge.to;
                    const strokeColor = CHANNEL_COLORS[edge.channel] ?? '#334155';

                    // Slight offset for parallel internal edges
                    const offsetX = isVerticalInternal ? (idx % 3 - 1) * 14 : 0;
                    const pathD = isVerticalInternal
                      ? `M ${x1 + offsetX} ${y1} L ${x2 + offsetX} ${y2}`
                      : `M ${x1} ${y1} C ${x1 + 55} ${y1}, ${x2 - 55} ${y2}, ${x2} ${y2}`;

                    return (
                      <g key={edge.id}>
                        <path
                          d={pathD}
                          fill="none"
                          stroke={strokeColor}
                          strokeWidth={isHighlighted ? 2.6 : 1.5}
                          strokeOpacity={isHighlighted ? 0.95 : 0.45}
                          markerEnd={`url(#arrow-${edge.channel})`}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Interactive HTML Nodes Layer */}
                {visibleNodes.map((node) => {
                  const isSelected = node.id === selectedNode.id;
                  const ChannelIcon =
                    node.channel === 'api'
                      ? Server
                      : node.channel === 'download'
                        ? Download
                        : node.channel === 'dashboard'
                          ? LayoutGrid
                          : Shield;

                    const isGovernance = node.layer === 'governance';

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        style={{
                          left: `${node.x}px`,
                          top: `${node.y}px`,
                          width: `${NODE_WIDTH}px`,
                          height: `${NODE_HEIGHT}px`,
                        }}
                        aria-pressed={isSelected}
                        className={`absolute flex flex-col justify-between rounded-md border p-2.5 text-left ${
                          isGovernance
                            ? isSelected
                              ? 'border-amber-400 bg-slate-900 text-white ring-2 ring-amber-500/40 shadow-sm'
                              : 'border-slate-700 bg-slate-900 text-white hover:border-slate-500'
                            : isSelected
                              ? 'border-slate-900 bg-white text-slate-900 ring-2 ring-slate-900/20 shadow-sm'
                              : 'border-slate-200 bg-white text-slate-900 hover:border-slate-400'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <span
                            className={`text-[10px] font-medium truncate ${
                              isGovernance
                                ? 'text-amber-300'
                                : isSelected
                                  ? 'text-amber-700'
                                  : 'text-slate-500'
                            }`}
                          >
                            {node.categoryTh}
                          </span>
                          <ChannelIcon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              isGovernance
                                ? 'text-slate-300'
                                : isSelected
                                  ? 'text-slate-900'
                                  : 'text-slate-400'
                            }`}
                          />
                        </div>

                        <div
                          className={`text-xs font-semibold leading-snug line-clamp-2 ${
                            isGovernance ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {node.labelTh}
                        </div>

                        <div
                          className={`flex items-center justify-between font-mono text-[10px] tabular-nums ${
                            isGovernance ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          <span className="truncate">{node.dailyVolume}</span>
                          <span className="shrink-0 ml-1">DQ {node.qualityScore.toFixed(1)}%</span>
                        </div>
                      </button>
                    );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Side Inspector Panel */}
        <aside
          aria-label="รายละเอียด Node ที่เลือก"
          className="rounded-lg border border-slate-200 bg-white p-5 xl:col-span-4"
        >
          <div className="border-b border-slate-100 pb-4">
            <div className="text-xs font-medium text-amber-700">
              {selectedNode.categoryTh}
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900">
              {selectedNode.labelTh}
            </h2>
            <div className="mt-0.5 text-xs text-slate-500">
              {selectedNode.labelEn}
            </div>
          </div>

          <dl className="mt-4 space-y-3.5 text-xs">
            <div>
              <dt className="font-medium text-slate-500">กลไกความปลอดภัย (Security Protocol)</dt>
              <dd className="mt-1 font-mono text-slate-900">
                {selectedNode.securityProtocol}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">การคุ้มครองข้อมูลส่วนบุคคล (PDPA Control)</dt>
              <dd className="mt-1 leading-relaxed text-slate-800">
                {selectedNode.pdpaControl}
              </dd>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
              <div>
                <dt className="font-medium text-slate-500">มาตรฐาน FATF</dt>
                <dd className="mt-1 font-mono text-slate-900">
                  {selectedNode.fatfAlignment}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">คะแนนคุณภาพข้อมูล</dt>
                <dd className="mt-1 font-mono font-semibold tabular-nums text-emerald-700">
                  {selectedNode.qualityScore.toFixed(1)}%
                </dd>
              </div>
            </div>
            <div>
              <dt className="font-medium text-slate-500">เทียบเคียง FIU Best Practice</dt>
              <dd className="mt-1 text-slate-800">{selectedNode.fiuBenchmark}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-500">ตัวอย่าง Endpoint / Output</dt>
              <dd className="mt-1 rounded bg-slate-100 px-2.5 py-1.5 font-mono text-[11px] text-slate-900 break-all">
                {selectedNode.sampleEndpointOrOutput}
              </dd>
            </div>
          </dl>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold text-slate-900">
              เส้นทางเชื่อมต่อที่เกี่ยวข้อง ({connectedEdges.length})
            </h3>
            <div className="mt-2.5 space-y-2">
              {connectedEdges.map((edge) => {
                const fromNode = getNodeById(edge.from);
                const toNode = getNodeById(edge.to);
                return (
                  <div
                    key={edge.id}
                    className="rounded border border-slate-200 bg-slate-50 p-2.5 text-xs"
                  >
                    <div className="font-medium text-slate-900">
                      {fromNode?.labelTh} → {toNode?.labelTh}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-600">
                      {edge.protocolLabel} · {edge.encryption}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      PDPA Masked: {edge.maskedFields.join(', ')}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
