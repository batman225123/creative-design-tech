"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";
import { ReactTyped } from "react-typed";

// Configuration constants
const CONFIG = {
  debug: false,
  friction: 0.5,
  trails: 30, // Reduced from 80 for better performance
  size: 30, // Reduced from 50
  dampening: 0.025,
  tension: 0.99,
};

// Node class for better organization
class Node {
  x: number = 0;
  y: number = 0;
  vy: number = 0;
  vx: number = 0;
}

// Oscillator class
class Oscillator {
  phase: number;
  offset: number;
  frequency: number;
  amplitude: number;
  value: number = 0;

  constructor(
    config: {
      phase?: number;
      offset?: number;
      frequency?: number;
      amplitude?: number;
    } = {}
  ) {
    this.phase = config.phase || 0;
    this.offset = config.offset || 0;
    this.frequency = config.frequency || 0.001;
    this.amplitude = config.amplitude || 1;
  }

  update() {
    this.phase += this.frequency;
    this.value = this.offset + Math.sin(this.phase) * this.amplitude;
    return this.value;
  }
}

// Line class
class Line {
  spring: number;
  friction: number;
  nodes: Node[];

  constructor(config: { spring: number }) {
    this.spring = config.spring + 0.1 * Math.random() - 0.05;
    this.friction = CONFIG.friction + 0.01 * Math.random() - 0.005;
    this.nodes = [];

    for (let i = 0; i < CONFIG.size; i++) {
      const node = new Node();
      node.x = pos.x;
      node.y = pos.y;
      this.nodes.push(node);
    }
  }

  update() {
    let spring = this.spring;
    let node = this.nodes[0];

    node.vx += (pos.x - node.x) * spring;
    node.vy += (pos.y - node.y) * spring;

    for (let i = 0; i < this.nodes.length; i++) {
      node = this.nodes[i];

      if (i > 0) {
        const prevNode = this.nodes[i - 1];
        node.vx += (prevNode.x - node.x) * spring;
        node.vy += (prevNode.y - node.y) * spring;
        node.vx += prevNode.vx * CONFIG.dampening;
        node.vy += prevNode.vy * CONFIG.dampening;
      }

      node.vx *= this.friction;
      node.vy *= this.friction;
      node.x += node.vx;
      node.y += node.vy;
      spring *= CONFIG.tension;
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.moveTo(this.nodes[0].x, this.nodes[0].y);

    for (let i = 1; i < this.nodes.length - 2; i++) {
      const current = this.nodes[i];
      const next = this.nodes[i + 1];
      const midX = 0.5 * (current.x + next.x);
      const midY = 0.5 * (current.y + next.y);
      ctx.quadraticCurveTo(current.x, current.y, midX, midY);
    }

    const last = this.nodes[this.nodes.length - 2];
    const end = this.nodes[this.nodes.length - 1];
    ctx.quadraticCurveTo(last.x, last.y, end.x, end.y);
    ctx.stroke();
    ctx.closePath();
  }
}

// Global state
let pos = { x: 0, y: 0 };
let lines: Line[] = [];
let animationFrameId: number | null = null;
let oscillator: Oscillator;

// Event handlers
const handlePointerMove = (e: MouseEvent | TouchEvent) => {
  if ("touches" in e) {
    pos.x = e.touches[0].pageX;
    pos.y = e.touches[0].pageY;
  } else {
    pos.x = e.clientX;
    pos.y = e.clientY;
  }
};

const handleTouchStart = (e: TouchEvent) => {
  if (e.touches.length === 1) {
    pos.x = e.touches[0].pageX;
    pos.y = e.touches[0].pageY;
  }
};

const initLines = () => {
  lines = [];
  for (let i = 0; i < CONFIG.trails; i++) {
    lines.push(new Line({ spring: 0.45 + (i / CONFIG.trails) * 0.025 }));
  }
};

const render = (ctx: CanvasRenderingContext2D) => {
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = `hsla(${Math.round(oscillator.update())},100%,50%,0.025)`;
  ctx.lineWidth = 10;

  for (const line of lines) {
    line.update();
    line.draw(ctx);
  }

  animationFrameId = requestAnimationFrame(() => render(ctx));
};

const resizeCanvas = (canvas: HTMLCanvasElement) => {
  canvas.width = window.innerWidth - 20;
  canvas.height = window.innerHeight;
};

export const renderCanvas = () => {
  const canvas = document.getElementById("canvas") as HTMLCanvasElement;
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Clean up any existing animation
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  // Initialize components
  oscillator = new Oscillator({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });

  // Set up event listeners
  document.removeEventListener("mousemove", handlePointerMove);
  document.removeEventListener("touchmove", handlePointerMove);
  document.removeEventListener("touchstart", handleTouchStart);

  document.addEventListener("mousemove", handlePointerMove);
  document.addEventListener("touchmove", handlePointerMove);
  document.addEventListener("touchstart", handleTouchStart);

  window.addEventListener("resize", () => resizeCanvas(canvas));

  // Initialize lines and start animation
  initLines();
  resizeCanvas(canvas);
  animationFrameId = requestAnimationFrame(() => render(ctx));

  // Cleanup function
  return () => {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }
    document.removeEventListener("mousemove", handlePointerMove);
    document.removeEventListener("touchmove", handlePointerMove);
    document.removeEventListener("touchstart", handleTouchStart);
    window.removeEventListener("resize", () => resizeCanvas(canvas));
  };
};

interface TypeWriterProps {
  strings: string[];
}

export const TypeWriter = ({ strings }: TypeWriterProps) => {
  return (
    <ReactTyped
      loop
      typeSpeed={80}
      backSpeed={20}
      strings={strings}
      smartBackspace
      backDelay={1000}
      loopCount={0}
      showCursor
      cursorChar="|"
    />
  );
};

type TColorProp = string | string[];

interface ShineBorderProps {
  borderRadius?: number;
  borderWidth?: number;
  duration?: number;
  color?: TColorProp;
  className?: string;
  children: React.ReactNode;
}

export function ShineBorder({
  borderRadius = 8,
  borderWidth = 1,
  duration = 14,
  color = "#000000",
  className,
  children,
}: ShineBorderProps) {
  return (
    <div
      style={
        {
          "--border-radius": `${borderRadius}px`,
        } as React.CSSProperties
      }
      className={cn(
        "relative grid h-full w-full place-items-center rounded-3xl bg-white p-3 text-black dark:bg-black dark:text-white",
        className
      )}
    >
      <div
        style={
          {
            "--border-width": `${borderWidth}px`,
            "--border-radius": `${borderRadius}px`,
            "--shine-pulse-duration": `${duration}s`,
            "--mask-linear-gradient": `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
            "--background-radial-gradient": `radial-gradient(transparent,transparent, ${
              Array.isArray(color) ? color.join(",") : color
            },transparent,transparent)`,
          } as React.CSSProperties
        }
        className={`before:bg-shine-size before:absolute before:inset-0 before:aspect-square before:size-full before:rounded-3xl before:p-[--border-width] before:will-change-[background-position] before:content-[""] before:![-webkit-mask-composite:xor] before:[background-image:--background-radial-gradient] before:[background-size:300%_300%] before:![mask-composite:exclude] before:[mask:--mask-linear-gradient] motion-safe:before:animate-[shine-pulse_var(--shine-pulse-duration)_infinite_linear]`}
      ></div>
      {children}
    </div>
  );
}
