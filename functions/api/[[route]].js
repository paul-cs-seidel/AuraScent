import app from '../../src/worker/app.js';

export const onRequest = (context) => app.fetch(context.request, context.env, context);
