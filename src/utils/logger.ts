type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

/** 로그 메시지를 포맷팅하는 내부 함수 */
const format = (level: LogLevel, message: string): string => {
  const timestamp = new Date().toLocaleString('ko-KR');
  return `[${timestamp}] [${level}] ${message}`;
};

/** 앱 전역 로거 - console.log 대신 이 모듈을 사용합니다 */
export const logger = {
  /** 일반 정보 로그 */
  info: (message: string, data?: unknown): void => {
    const log = format('INFO', message);
    if (data !== undefined) {
      (globalThis as unknown as { console: Console }).console.info(log, data);
    } else {
      (globalThis as unknown as { console: Console }).console.info(log);
    }
  },

  /** 경고 로그 */
  warn: (message: string, data?: unknown): void => {
    const log = format('WARN', message);
    if (data !== undefined) {
      (globalThis as unknown as { console: Console }).console.warn(log, data);
    } else {
      (globalThis as unknown as { console: Console }).console.warn(log);
    }
  },

  /** 에러 로그 */
  error: (message: string, data?: unknown): void => {
    const log = format('ERROR', message);
    if (data !== undefined) {
      (globalThis as unknown as { console: Console }).console.error(log, data);
    } else {
      (globalThis as unknown as { console: Console }).console.error(log);
    }
  },

  /** 개발 환경에서만 출력되는 디버그 로그 */
  debug: (message: string, data?: unknown): void => {
    if (process.env.NODE_ENV !== 'development') return;
    const log = format('DEBUG', message);
    if (data !== undefined) {
      (globalThis as unknown as { console: Console }).console.debug(log, data);
    } else {
      (globalThis as unknown as { console: Console }).console.debug(log);
    }
  },
};
