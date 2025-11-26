import { describe, it, expect } from 'vitest';
import { 
  getSpookyLoadingMessage, 
  getSpookyErrorMessage,
  getAllLoadingMessages,
  getAllErrorMessages
} from './spookyMessages';

describe('spookyMessages utility', () => {
  describe('getSpookyLoadingMessage', () => {
    it('should return a non-empty string', () => {
      const message = getSpookyLoadingMessage();
      expect(message).toBeTruthy();
      expect(typeof message).toBe('string');
      expect(message.length).toBeGreaterThan(0);
    });

    it('should return one of the predefined loading messages', () => {
      const message = getSpookyLoadingMessage();
      const allMessages = getAllLoadingMessages();
      expect(allMessages).toContain(message);
    });

    it('should return different messages over multiple calls (probabilistic)', () => {
      const messages = new Set<string>();
      // Call 50 times to get variety
      for (let i = 0; i < 50; i++) {
        messages.add(getSpookyLoadingMessage());
      }
      // Should have at least 2 different messages (very likely with 50 calls)
      expect(messages.size).toBeGreaterThan(1);
    });
  });

  describe('getSpookyErrorMessage', () => {
    it('should return a non-empty string', () => {
      const message = getSpookyErrorMessage();
      expect(message).toBeTruthy();
      expect(typeof message).toBe('string');
      expect(message.length).toBeGreaterThan(0);
    });

    it('should return one of the predefined error messages', () => {
      const message = getSpookyErrorMessage();
      const allMessages = getAllErrorMessages();
      expect(allMessages).toContain(message);
    });

    it('should return different messages over multiple calls (probabilistic)', () => {
      const messages = new Set<string>();
      // Call 50 times to get variety
      for (let i = 0; i < 50; i++) {
        messages.add(getSpookyErrorMessage());
      }
      // Should have at least 2 different messages (very likely with 50 calls)
      expect(messages.size).toBeGreaterThan(1);
    });
  });

  describe('getAllLoadingMessages', () => {
    it('should return an array of messages', () => {
      const messages = getAllLoadingMessages();
      expect(Array.isArray(messages)).toBe(true);
      expect(messages.length).toBeGreaterThan(0);
    });

    it('should return all unique messages', () => {
      const messages = getAllLoadingMessages();
      const uniqueMessages = new Set(messages);
      expect(uniqueMessages.size).toBe(messages.length);
    });
  });

  describe('getAllErrorMessages', () => {
    it('should return an array of messages', () => {
      const messages = getAllErrorMessages();
      expect(Array.isArray(messages)).toBe(true);
      expect(messages.length).toBeGreaterThan(0);
    });

    it('should return all unique messages', () => {
      const messages = getAllErrorMessages();
      const uniqueMessages = new Set(messages);
      expect(uniqueMessages.size).toBe(messages.length);
    });
  });
});
