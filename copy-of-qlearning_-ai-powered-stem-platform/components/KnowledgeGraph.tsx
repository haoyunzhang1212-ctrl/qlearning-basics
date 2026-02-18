
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface KnowledgeGraphProps {
  onSelectTopic: (topic: string) => void;
}

const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ onSelectTopic }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 500;

    const data = {
      nodes: [
        { id: "Quantum Mechanics", group: 1 },
        { id: "Wave-Particle Duality", group: 1 },
        { id: "Heisenberg Uncertainty", group: 1 },
        { id: "Schrodinger's Cat", group: 1 },
        { id: "Calculus", group: 2 },
        { id: "Derivatives", group: 2 },
        { id: "Integrals", group: 2 },
        { id: "Physics", group: 3 },
        { id: "Newton's Laws", group: 3 },
        { id: "Gravity", group: 3 },
      ],
      links: [
        { source: "Quantum Mechanics", target: "Wave-Particle Duality" },
        { source: "Quantum Mechanics", target: "Heisenberg Uncertainty" },
        { source: "Quantum Mechanics", target: "Schrodinger's Cat" },
        { source: "Calculus", target: "Derivatives" },
        { source: "Calculus", target: "Integrals" },
        { source: "Physics", target: "Newton's Laws" },
        { source: "Physics", target: "Gravity" },
        { source: "Physics", target: "Calculus" },
        { source: "Quantum Mechanics", target: "Physics" },
      ]
    };

    const svg = d3.select(svgRef.current)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .style("width", "100%")
      .style("height", "auto");

    svg.selectAll("*").remove();

    const simulation = d3.forceSimulation(data.nodes as any)
      .force("link", d3.forceLink(data.links).id((d: any) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2));

    const link = svg.append("g")
      .attr("stroke", "#e2e8f0")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(data.links)
      .join("line")
      .attr("stroke-width", 2);

    const node = svg.append("g")
      .selectAll("g")
      .data(data.nodes)
      .join("g")
      .attr("class", "cursor-pointer")
      .on("click", (e, d: any) => onSelectTopic(d.id))
      .call(d3.drag<any, any>()
        .on("start", (e, d) => {
          if (!e.active) simulation.alphaTarget(0.3).restart();
          d.fx = d.x;
          d.fy = d.y;
        })
        .on("drag", (e, d) => {
          d.fx = e.x;
          d.fy = e.y;
        })
        .on("end", (e, d) => {
          if (!e.active) simulation.alphaTarget(0);
          d.fx = null;
          d.fy = null;
        }));

    node.append("circle")
      .attr("r", (d: any) => (d.group === 1 ? 12 : 8))
      .attr("fill", (d: any) => {
          if (d.group === 1) return "#1E3A8A";
          if (d.group === 2) return "#06B6D4";
          return "#F97316";
      });

    node.append("text")
      .text((d: any) => d.id)
      .attr("x", 15)
      .attr("y", 5)
      .attr("class", "text-[10px] font-bold fill-slate-600 font-sans")
      .attr("pointer-events", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      node
        .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => simulation.stop();
  }, []);

  return (
    <div className="py-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-extrabold text-primary mb-2">Knowledge Map</h1>
        <p className="text-slate-500">Explore the connections between STEM concepts. Click a node to start a path.</p>
      </div>
      <div className="bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden p-4">
        <svg ref={svgRef}></svg>
      </div>
      <div className="mt-8 flex justify-center gap-8">
          <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-sm font-bold text-slate-500">Physics</span>
          </div>
          <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-secondary"></div>
              <span className="text-sm font-bold text-slate-500">Mathematics</span>
          </div>
          <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-accent"></div>
              <span className="text-sm font-bold text-slate-500">Applied Science</span>
          </div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;
