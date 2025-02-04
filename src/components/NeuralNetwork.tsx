import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { NeuralNetworkNode, NeuralNetworkConnection } from '../types';

interface Props {
  nodes: NeuralNetworkNode[];
  connections: NeuralNetworkConnection[];
}

export const NeuralNetwork: React.FC<Props> = ({ nodes, connections }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = 800;
    const height = 400;
    const nodeRadius = 20;

    svg.selectAll('*').remove();

    // Create connections
    svg
      .selectAll('line')
      .data(connections)
      .enter()
      .append('line')
      .attr('class', 'connection')
      .attr('stroke', '#cbd5e1')
      .attr('stroke-width', (d) => Math.abs(d.weight) * 2);

    // Create nodes
    const nodeGroups = svg
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .attr('transform', (d) => {
        const x = (d.layer + 1) * (width / 5);
        const y = (d.index + 1) * (height / 4);
        return `translate(${x},${y})`;
      });

    nodeGroups
      .append('circle')
      .attr('r', nodeRadius)
      .attr('fill', '#3b82f6')
      .attr('class', 'node');

    nodeGroups
      .append('text')
      .text((d) => d.value.toFixed(2))
      .attr('text-anchor', 'middle')
      .attr('dy', '0.3em')
      .attr('fill', 'white');
  }, [nodes, connections]);

  return (
    <svg
      ref={svgRef}
      className="w-full h-[400px] bg-gray-50 rounded-lg shadow-inner"
    />
  );
};