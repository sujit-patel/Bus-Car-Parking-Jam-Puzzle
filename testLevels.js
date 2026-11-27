import { LEVELS } from './src/services/levels.js';
import { isLevelSolvable, checkExitPath } from './src/services/puzzleLogic.js';

console.log('Testing all levels for solvability...');

let allPassed = true;

for (const level of LEVELS) {
  const result = isLevelSolvable(level.vehicles, level.grid);
  if (result.solvable) {
    console.log(`✅ Level ${level.id} (${level.name}): SOLVABLE! Steps: ${result.solutionPath.length}`);
  } else {
    console.error(`❌ Level ${level.id} (${level.name}): NOT SOLVABLE!`);
    allPassed = false;
  }
}

if (allPassed) {
  console.log('\n🎉 ALL LEVELS ARE 100% SOLVABLE AND VERIFIED!');
} else {
  console.error('\n⚠️ Some levels need adjustment.');
  process.exit(1);
}
