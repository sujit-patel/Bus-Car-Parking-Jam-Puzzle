// Puzzle logic, collision detection, and pathfinding for Bus & Car Parking Jam

/**
 * Vehicle structure:
 * {
 *   id: string,
 *   type: 'car' | 'van' | 'truck' | 'bus',
 *   color: 'red' | 'yellow' | 'purple' | 'green' | 'blue' | 'pink' | 'cyan' | 'orange' | 'white',
 *   row: number,
 *   col: number,
 *   orientation: 'horizontal' | 'vertical',
 *   direction: 'up' | 'down' | 'left' | 'right',
 *   length: number (2 for car/van, 3 for truck/bus, 4 for long bus),
 *   name: string
 * }
 */

// Get all grid cells occupied by a vehicle
export function getOccupiedCells(vehicle) {
  const cells = [];
  for (let i = 0; i < vehicle.length; i++) {
    if (vehicle.orientation === 'horizontal') {
      cells.push({ r: vehicle.row, c: vehicle.col + i });
    } else {
      cells.push({ r: vehicle.row + i, c: vehicle.col });
    }
  }
  return cells;
}

// Build 2D grid matrix of vehicle occupancy: grid[r][c] = vehicleId or null
export function buildOccupancyGrid(rows, cols, vehicles, ignoreId = null) {
  const grid = Array.from({ length: rows }, () => Array(cols).fill(null));

  for (const v of vehicles) {
    if (v.id === ignoreId) continue;
    const cells = getOccupiedCells(v);
    for (const { r, c } of cells) {
      if (r >= 0 && r < rows && c >= 0 && c < cols) {
        grid[r][c] = v.id;
      }
    }
  }

  return grid;
}

/**
 * Checks whether a vehicle can exit in its facing direction without colliding with other vehicles.
 * Returns:
 * {
 *   canExit: boolean,
 *   blockerId: string | null,
 *   stepsToBoundary: number,
 *   exitPath: Array<{r, c}>
 * }
 */
export function checkExitPath(vehicle, vehicles, gridConfig) {
  const { rows, cols } = gridConfig;
  const occGrid = buildOccupancyGrid(rows, cols, vehicles, vehicle.id);
  const path = [];

  let rStep = 0;
  let cStep = 0;
  let startR = vehicle.row;
  let startC = vehicle.col;

  if (vehicle.direction === 'up') {
    rStep = -1;
    startR = vehicle.row - 1; // Cell immediately in front
    startC = vehicle.col;
  } else if (vehicle.direction === 'down') {
    rStep = 1;
    startR = vehicle.row + vehicle.length; // Cell immediately behind/front
    startC = vehicle.col;
  } else if (vehicle.direction === 'left') {
    cStep = -1;
    startR = vehicle.row;
    startC = vehicle.col - 1;
  } else if (vehicle.direction === 'right') {
    cStep = 1;
    startR = vehicle.row;
    startC = vehicle.col + vehicle.length;
  }

  let currR = startR;
  let currC = startC;
  let steps = 0;

  // Walk forward in the facing direction until outside the grid
  while (currR >= 0 && currR < rows && currC >= 0 && currC < cols) {
    path.push({ r: currR, c: currC });
    steps++;

    const occupyingId = occGrid[currR][currC];
    if (occupyingId) {
      return {
        canExit: false,
        blockerId: occupyingId,
        stepsToBoundary: steps,
        collisionCell: { r: currR, c: currC },
        exitPath: path
      };
    }

    currR += rStep;
    currC += cStep;
  }

  // If reached boundary with no blockers, the path is clear!
  return {
    canExit: true,
    blockerId: null,
    stepsToBoundary: steps,
    collisionCell: null,
    exitPath: path
  };
}

/**
 * Finds all vehicles that can currently exit immediately.
 */
export function getSolvableVehicles(vehicles, gridConfig) {
  const solvable = [];
  for (const v of vehicles) {
    const res = checkExitPath(v, vehicles, gridConfig);
    if (res.canExit) {
      solvable.push(v);
    }
  }
  return solvable;
}

/**
 * Validates if the puzzle state has at least one valid solution path to completion (BFS solver).
 */
export function isLevelSolvable(initialVehicles, gridConfig) {
  // Fast BFS solver
  const queue = [{ vehicles: initialVehicles, path: [] }];
  const visited = new Set();

  function stateKey(vehs) {
    return vehs
      .map(v => `${v.id}:${v.row},${v.col}`)
      .sort()
      .join('|');
  }

  visited.add(stateKey(initialVehicles));

  let iterations = 0;
  const maxIterations = 5000;

  while (queue.length > 0 && iterations < maxIterations) {
    iterations++;
    const { vehicles: currentVehicles, path } = queue.shift();

    if (currentVehicles.length === 0) {
      return { solvable: true, solutionPath: path };
    }

    // Try exiting any unblocked vehicle
    for (const v of currentVehicles) {
      const exitCheck = checkExitPath(v, currentVehicles, gridConfig);
      if (exitCheck.canExit) {
        const nextVehicles = currentVehicles.filter(item => item.id !== v.id);
        const key = stateKey(nextVehicles);
        if (!visited.has(key)) {
          visited.add(key);
          queue.push({
            vehicles: nextVehicles,
            path: [...path, { action: 'exit', vehicleId: v.id }]
          });
        }
      }
    }
  }

  return { solvable: false, solutionPath: [] };
}

/**
 * Suggests the best hint vehicle to move next.
 */
export function getHintVehicle(vehicles, gridConfig) {
  // First priority: A vehicle that can exit right now!
  const freeVehicles = getSolvableVehicles(vehicles, gridConfig);
  if (freeVehicles.length > 0) {
    // Pick the vehicle whose exit unblocks the most other vehicles
    let best = freeVehicles[0];
    let maxUnblocked = -1;

    for (const candidate of freeVehicles) {
      const remaining = vehicles.filter(v => v.id !== candidate.id);
      const freedNext = getSolvableVehicles(remaining, gridConfig).length;
      if (freedNext > maxUnblocked) {
        maxUnblocked = freedNext;
        best = candidate;
      }
    }

    return { vehicle: best, reason: 'Ready to drive out to the exit!' };
  }

  return null;
}
