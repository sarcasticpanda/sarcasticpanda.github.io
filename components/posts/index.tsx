import type { ReactNode } from 'react';
import { XgboostVsLightgbm } from './xgboost-vs-lightgbm';
import { BuildingRakshak } from './building-rakshak';
import { ZeroHallucinationRag } from './zero-hallucination-rag';
import { HowXgboostTreesWork } from './how-xgboost-trees-work';
import { GraphTimeSeriesAnomalyDetection } from './graph-time-series-anomaly-detection';

// Maps a post slug to its rendered article body.
export const postBodies: Record<string, () => ReactNode> = {
  'how-xgboost-trees-work': HowXgboostTreesWork,
  'graph-time-series-anomaly-detection': GraphTimeSeriesAnomalyDetection,
  'xgboost-vs-lightgbm': XgboostVsLightgbm,
  'building-rakshak': BuildingRakshak,
  'zero-hallucination-rag': ZeroHallucinationRag,
};
