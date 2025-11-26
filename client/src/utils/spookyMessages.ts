/**
 * Spooky loading messages for the browser
 */
const SPOOKY_LOADING_MESSAGES = [
  'Summoning ghosts... 👻',
  'Contacting the spirits of the web... 🕸️',
  'Awakening the undead... 💀',
  'Channeling dark energies... 🔮',
  'Consulting the haunted archives... 📚',
  'Disturbing ancient spirits... ⚰️',
];

/**
 * Spooky error messages for the browser
 */
const SPOOKY_ERROR_MESSAGES = [
  'The spirits are not responding... 👻',
  'This page is too haunted to analyze! 🎃',
  'The ghosts have gone silent... 🕸️',
  'This URL leads to the void... 💀',
  'The dark forces reject this request... 🔮',
  'The undead refuse to cooperate... ⚰️',
];

/**
 * Get a random spooky loading message
 * @returns Random loading message
 */
export function getSpookyLoadingMessage(): string {
  return SPOOKY_LOADING_MESSAGES[Math.floor(Math.random() * SPOOKY_LOADING_MESSAGES.length)];
}

/**
 * Get a random spooky error message
 * @returns Random error message
 */
export function getSpookyErrorMessage(): string {
  return SPOOKY_ERROR_MESSAGES[Math.floor(Math.random() * SPOOKY_ERROR_MESSAGES.length)];
}

/**
 * Get all available loading messages (for testing)
 * @returns Array of loading messages
 */
export function getAllLoadingMessages(): string[] {
  return [...SPOOKY_LOADING_MESSAGES];
}

/**
 * Get all available error messages (for testing)
 * @returns Array of error messages
 */
export function getAllErrorMessages(): string[] {
  return [...SPOOKY_ERROR_MESSAGES];
}
