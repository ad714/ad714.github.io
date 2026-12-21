export const handle = ({ event, resolve }) => resolve(event, { preload: ({ type }) => type !== 'asset' });
