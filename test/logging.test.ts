import logger from 'jet-logger';
import { expect, test, vi } from 'vitest';

import Trool from '../src';


test('showLogs disables logging only for the requested instance', () => {
  const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
  try {
    const facts = {};
    const silent = new Trool(false);
    expect(silent.applyRules(facts)).toBe(facts);
    expect(warn).not.toHaveBeenCalled();

    new Trool().applyRules(facts);
    new Trool(true).applyRules(facts);
    expect(warn).toHaveBeenCalledTimes(2);
  } finally {
    warn.mockRestore();
  }
});
