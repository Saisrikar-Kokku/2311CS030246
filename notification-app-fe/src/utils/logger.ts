export type LogPackage = 'api' | 'component' | 'hook' | 'page' | 'state' | 'auth' | 'config' | 'middleware' | 'utils';
export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';
export type LogStack = 'frontend';

export const Log = async (stack: LogStack, level: LogLevel, pkg: LogPackage, message: string) => {
  try {
    const token = localStorage.getItem('access_token');
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    await fetch('http://4.224.186.213/evaluation-service/logs', {
      method: 'POST',
      headers,
      body: JSON.stringify({ stack, level, package: pkg, message })
    });

    console.log(`[${level.toUpperCase()}] [${pkg}] ${message}`);
  } catch (error) {
    console.error('Logger failed:', error);
  }
};
