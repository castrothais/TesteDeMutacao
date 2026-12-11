import { defineMutineerConfig } from '@mutineerjs/mutineer'

export default defineMutineerConfig({
  source: 'src',
  testPatterns: ['tests/**/*.test.js'],
  runner: 'jest',
  typescript: false,
})
