import React, { useCallback, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  type NodeTypes,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle, Circle, Zap } from 'lucide-react';
import { ALL_MODULES } from '@/data/modules';
import type { ModuleStatus } from '@/data/types';

interface RoadmapNodeData {
  label: string;
  shortTitle: string;
  track: string;
  status: ModuleStatus;
  moduleId: string;
  trackNumber: number;
  [key: string]: unknown;
}

const TRACK_COLORS: Record<number, { border: string; bg: string; text: string; glow: string }> = {
  1: { border: '#3B82F6', bg: '#1e3a5f', text: '#93c5fd', glow: 'rgba(59,130,246,0.3)' },
  2: { border: '#06B6D4', bg: '#083344', text: '#67e8f9', glow: 'rgba(6,182,212,0.3)' },
  3: { border: '#8B5CF6', bg: '#2d1b69', text: '#c4b5fd', glow: 'rgba(139,92,246,0.3)' },
  4: { border: '#F59E0B', bg: '#78350f', text: '#fcd34d', glow: 'rgba(245,158,11,0.3)' },
  5: { border: '#10B981', bg: '#065f46', text: '#6ee7b7', glow: 'rgba(16,185,129,0.3)' },
};

function RoadmapNode({ data }: { data: RoadmapNodeData }) {
  const navigate = useNavigate();
  const colors = TRACK_COLORS[data.trackNumber] ?? TRACK_COLORS[1];
  const isLocked = data.status === 'locked';
  const isCompleted = data.status === 'completed';
  const isInProgress = data.status === 'in-progress';

  const borderColor = isLocked
    ? '#374151'
    : isCompleted
    ? '#10B981'
    : isInProgress
    ? '#F59E0B'
    : colors.border;

  const bgColor = isLocked ? '#111827' : isCompleted ? '#064e3b' : colors.bg;

  return (
    <>
      <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
      <motion.div
        whileHover={!isLocked ? { scale: 1.05, y: -2 } : {}}
        onClick={() => !isLocked && navigate(`/module/${data.moduleId}`)}
        className={`relative flex flex-col items-start justify-between rounded-xl border-2 p-3 cursor-pointer transition-all select-none ${
          isLocked ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
        } ${isInProgress ? 'node-in-progress' : ''}`}
        style={{
          width: 180,
          minHeight: 80,
          borderColor,
          background: bgColor,
          boxShadow: !isLocked ? `0 0 12px ${isCompleted ? 'rgba(16,185,129,0.3)' : colors.glow}` : 'none',
        }}
        aria-label={`${data.shortTitle} — ${data.status}`}
        role="button"
        tabIndex={isLocked ? -1 : 0}
        onKeyDown={(e) => e.key === 'Enter' && !isLocked && navigate(`/module/${data.moduleId}`)}
      >
        <div className="flex items-start justify-between w-full gap-1">
          <span
            className="text-xs font-semibold leading-tight"
            style={{ color: isLocked ? '#4b5563' : isCompleted ? '#34d399' : colors.text }}
          >
            {data.shortTitle}
          </span>
          <div className="flex-shrink-0 mt-0.5">
            {isLocked && <Lock size={12} className="text-gray-600" />}
            {isCompleted && <CheckCircle size={12} className="text-emerald-400" />}
            {isInProgress && <Zap size={12} className="text-amber-400" />}
            {data.status === 'available' && <Circle size={12} style={{ color: colors.border }} />}
          </div>
        </div>
        <div
          className="mt-1 text-xs px-1.5 py-0.5 rounded-full font-mono"
          style={{
            background: isLocked ? '#1f2937' : `${borderColor}20`,
            color: isLocked ? '#4b5563' : borderColor,
            fontSize: '9px',
          }}
        >
          {data.track.split(' ')[0]}
        </div>
      </motion.div>
      <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
    </>
  );
}

const nodeTypes: NodeTypes = { roadmapNode: RoadmapNode };

interface RoadmapGraphProps {
  getModuleStatus: (id: string) => ModuleStatus;
}

export default function RoadmapGraph({ getModuleStatus }: RoadmapGraphProps) {
  const initialNodes: Node[] = useMemo(
    () =>
      ALL_MODULES.map((mod) => ({
        id: mod.id,
        type: 'roadmapNode',
        position: mod.position,
        data: {
          label: mod.title,
          shortTitle: mod.shortTitle,
          track: mod.track,
          status: getModuleStatus(mod.id),
          moduleId: mod.id,
          trackNumber: mod.trackNumber,
        } satisfies RoadmapNodeData,
      })),
    [getModuleStatus]
  );

  const initialEdges: Edge[] = useMemo(() => {
    const edges: Edge[] = [];
    ALL_MODULES.forEach((mod) => {
      mod.prerequisites.forEach((prereqId) => {
        edges.push({
          id: `${prereqId}-${mod.id}`,
          source: prereqId,
          target: mod.id,
          style: { stroke: '#374151', strokeWidth: 1.5 },
          animated: getModuleStatus(mod.id) === 'in-progress',
        });
      });
    });
    return edges;
  }, [getModuleStatus]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.3}
        maxZoom={1.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#1e293b" gap={24} size={1} />
        <Controls className="!bg-slate-800 !border-white/10 !text-white" />
        <MiniMap
          nodeColor={(n) => {
            const d = n.data as RoadmapNodeData;
            if (d.status === 'completed') return '#10B981';
            if (d.status === 'in-progress') return '#F59E0B';
            if (d.status === 'locked') return '#374151';
            return TRACK_COLORS[d.trackNumber]?.border ?? '#3B82F6';
          }}
          maskColor="rgba(0,0,0,0.6)"
          className="!bg-slate-900 !border-white/10"
        />
      </ReactFlow>
    </div>
  );
}
