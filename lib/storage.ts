"use client";

import { useEffect, useState } from "react";
import { defaultWeights } from "@/lib/calculations";
import type { InvestmentObject, ScoreWeights } from "@/lib/types";

const OBJECTS_KEY = "investscore.objects";
const WEIGHTS_KEY = "investscore.weights";

export function useInvestScoreStorage() {
  const [objects, setObjects] = useState<InvestmentObject[]>([]);
  const [weights, setWeights] = useState<ScoreWeights>(defaultWeights);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedObjects = window.localStorage.getItem(OBJECTS_KEY);
      const savedWeights = window.localStorage.getItem(WEIGHTS_KEY);

      if (savedObjects) setObjects(JSON.parse(savedObjects) as InvestmentObject[]);
      if (savedWeights) setWeights({ ...defaultWeights, ...JSON.parse(savedWeights) });
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(OBJECTS_KEY, JSON.stringify(objects));
  }, [hydrated, objects]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(WEIGHTS_KEY, JSON.stringify(weights));
  }, [hydrated, weights]);

  function upsertObject(object: InvestmentObject) {
    setObjects((current) => {
      const id = object.id || crypto.randomUUID();
      const prepared = {
        ...object,
        id,
        createdAt: object.createdAt || new Date().toISOString()
      };
      const exists = current.some((item) => item.id === id);

      if (exists) return current.map((item) => (item.id === id ? prepared : item));
      return [prepared, ...current];
    });
  }

  function removeObject(id: string) {
    setObjects((current) => current.filter((item) => item.id !== id));
  }

  return { objects, weights, hydrated, setWeights, upsertObject, removeObject };
}
