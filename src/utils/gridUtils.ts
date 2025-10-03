import type { GridPosition } from '../types';
import { GRID_CONFIG, BREAKPOINTS } from './constants';

export const calculateGridColumns = (containerWidth: number): number => {
  if (containerWidth < BREAKPOINTS.MD) {
    return containerWidth < BREAKPOINTS.SM ? 1 : 2;
  }
  if (containerWidth < BREAKPOINTS.LG) {
    return 3;
  }
  if (containerWidth < BREAKPOINTS.XL) {
    return 4;
  }

  return Math.floor(
    (containerWidth - GRID_CONFIG.PADDING.XL * 2) /
    (GRID_CONFIG.MIN_CARD_WIDTH + GRID_CONFIG.GAP)
  );
};

export const getGridPosition = (
  index: number,
  columns: number
): GridPosition => {
  const row = Math.floor(index / columns);
  const col = index % columns;

  return {
    x: col,
    y: row,
  };
};

export const calculateCardPosition = (
  gridPosition: GridPosition,
  cardWidth: number,
  gap: number
): { x: number; y: number } => {
  return {
    x: gridPosition.x * (cardWidth + gap),
    y: gridPosition.y * (GRID_CONFIG.MIN_CARD_HEIGHT + gap),
  };
};

export const findNearestGridPosition = (
  x: number,
  y: number,
  cardWidth: number,
  gap: number,
  columns: number
): GridPosition => {
  const col = Math.round(x / (cardWidth + gap));
  const row = Math.round(y / (GRID_CONFIG.MIN_CARD_HEIGHT + gap));

  return {
    x: Math.max(0, Math.min(col, columns - 1)),
    y: Math.max(0, row),
  };
};

export const isValidGridPosition = (
  position: GridPosition,
  columns: number,
  occupiedPositions: GridPosition[]
): boolean => {
  if (position.x < 0 || position.x >= columns || position.y < 0) {
    return false;
  }

  return !occupiedPositions.some(
    pos => pos.x === position.x && pos.y === position.y
  );
};

export const getAvailablePosition = (
  columns: number,
  occupiedPositions: GridPosition[]
): GridPosition => {
  let row = 0;

  while (true) {
    for (let col = 0; col < columns; col++) {
      const position = { x: col, y: row };
      if (isValidGridPosition(position, columns, occupiedPositions)) {
        return position;
      }
    }
    row++;
  }
};

export const compactGrid = (
  positions: GridPosition[],
  columns: number
): GridPosition[] => {
  const sorted = [...positions].sort((a, b) => {
    if (a.y === b.y) return a.x - b.x;
    return a.y - b.y;
  });

  const compacted: GridPosition[] = [];

  for (const _position of sorted) {
    const newPosition = getAvailablePosition(columns, compacted);
    compacted.push(newPosition);
  }

  return compacted;
};