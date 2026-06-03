import mongoose from 'mongoose';

/**
 * Returns the current database connection status.
 *
 * States:
 *   0 = disconnected
 *   1 = connected
 *   2 = connecting
 *   3 = disconnecting
 *
 * @returns {{ connected: boolean, state: string }}
 */
export function getDbStatus() {
  const state = mongoose.connection.readyState;

  const stateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  return {
    connected: state === 1,
    state: stateMap[state] || 'unknown',
  };
}
