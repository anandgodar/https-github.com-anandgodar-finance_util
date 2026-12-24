import { ToolType } from '../types';

/** URL of a tool, guide or company page. */
export const toolPath = (tool: ToolType): string => (tool === ToolType.DASHBOARD ? '/' : `/${tool}/`);
