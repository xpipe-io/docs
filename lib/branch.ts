/**
 * The git branch the docs are built from, DOCS_BRANCH is set in next.config.mjs. Falls back to master if unknown
 */
export const branch = process.env.DOCS_BRANCH || 'master';

/**
 * The docs of the ptb branch are for the next XPipe release
 */
export const isPtb = branch === 'ptb';
