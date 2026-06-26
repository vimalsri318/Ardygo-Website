"use client";

import { useState, useEffect, useRef } from "react";

export interface TextSegment {
  text: string;
  className?: string;
}

/**
 * Typewriter — animates styled text segments character by character.
 * Supports multiple spans with different classNames in a single animation.
 */
export function Typewriter({
  segments,
  onComplete,
  delay = 25,
  showCursor = true,
}: {
  segments: TextSegment[];
  onComplete?: () => void;
  delay?: number;
  showCursor?: boolean;
}) {
  const [visibleSegments, setVisibleSegments] = useState<{ text: string; className?: string }[]>([]);
  const [segmentIndex, setSegmentIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const segmentsRef = useRef(segments);
  useEffect(() => {
    segmentsRef.current = segments;
  }, [segments]);

  const segmentsKey = segments.map((s) => s.text).join("|");
  useEffect(() => {
    setVisibleSegments([]);
    setSegmentIndex(0);
    setCharIndex(0);
    setIsDone(false);
  }, [segmentsKey]);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const currentSegments = segmentsRef.current;
    if (currentSegments.length === 0) return;

    if (segmentIndex >= currentSegments.length) {
      setIsDone(true);
      if (onCompleteRef.current) {
        onCompleteRef.current();
      }
      return;
    }

    const currentSegment = currentSegments[segmentIndex];
    const timer = setTimeout(() => {
      setVisibleSegments((prev) => {
        const next = [...prev];
        if (!next[segmentIndex]) {
          next[segmentIndex] = { text: "", className: currentSegment.className };
        }
        const char = currentSegment.text[charIndex] || "";
        next[segmentIndex] = {
          ...next[segmentIndex],
          text: (next[segmentIndex].text || "") + char,
        };
        return next;
      });

      if (charIndex + 1 < currentSegment.text.length) {
        setCharIndex((prev) => prev + 1);
      } else {
        setSegmentIndex((prev) => prev + 1);
        setCharIndex(0);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [segmentIndex, charIndex, delay, segmentsKey]);

  return (
    <span className="whitespace-pre-line relative">
      {visibleSegments.map((seg, idx) => (
        <span key={idx} className={seg.className}>
          {seg.text}
        </span>
      ))}
      {showCursor && !isDone && (
        <span className="inline-block w-[2.5px] h-[1.1em] bg-violet-500 ml-0.5 animate-pulse align-middle" />
      )}
    </span>
  );
}
