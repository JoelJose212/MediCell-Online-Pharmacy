import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { reducer } from '../hooks/use-toast';

describe('use-toast reducer', () => {
  describe('ADD_TOAST', () => {
    it('should add a single toast to empty state', () => {
      const initialState = { toasts: [] };
      const action = {
        type: 'ADD_TOAST' as const,
        toast: { id: '1', title: 'Test' }
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(1);
      expect(state.toasts[0]).toEqual({ id: '1', title: 'Test' });
    });

    it('should limit the number of toasts to TOAST_LIMIT (1)', () => {
      const initialState = {
        toasts: [{ id: '1', title: 'First' }]
      };
      const action = {
        type: 'ADD_TOAST' as const,
        toast: { id: '2', title: 'Second' }
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(1);
      expect(state.toasts[0]).toEqual({ id: '2', title: 'Second' });
    });
  });

  describe('UPDATE_TOAST', () => {
    it('should update an existing toast', () => {
      const initialState = {
        toasts: [{ id: '1', title: 'Old Title', open: true }]
      };
      const action = {
        type: 'UPDATE_TOAST' as const,
        toast: { id: '1', title: 'New Title' }
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(1);
      expect(state.toasts[0]).toEqual({ id: '1', title: 'New Title', open: true });
    });

    it('should leave non-matching toasts unchanged', () => {
      const initialState = {
        toasts: [{ id: '1', title: 'First' }]
      };
      const action = {
        type: 'UPDATE_TOAST' as const,
        toast: { id: '2', title: 'Second' }
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(1);
      expect(state.toasts[0]).toEqual({ id: '1', title: 'First' });
    });
  });

  describe('DISMISS_TOAST', () => {
    it('should dismiss a specific toast (updates open to false)', () => {
      const initialState = {
        toasts: [
          { id: '1', title: 'First', open: true },
          { id: '2', title: 'Second', open: true }
        ]
      };
      const action = {
        type: 'DISMISS_TOAST' as const,
        toastId: '1'
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(2);
      expect(state.toasts[0].open).toBe(false);
      expect(state.toasts[1].open).toBe(true);
    });

    it('should dismiss all toasts when toastId is undefined', () => {
      const initialState = {
        toasts: [
          { id: '1', title: 'First', open: true },
          { id: '2', title: 'Second', open: true }
        ]
      };
      const action = {
        type: 'DISMISS_TOAST' as const,
        toastId: undefined
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(2);
      expect(state.toasts[0].open).toBe(false);
      expect(state.toasts[1].open).toBe(false);
    });
  });

  describe('REMOVE_TOAST', () => {
    it('should remove a specific toast by id', () => {
      const initialState = {
        toasts: [
          { id: '1', title: 'First' },
          { id: '2', title: 'Second' }
        ]
      };
      const action = {
        type: 'REMOVE_TOAST' as const,
        toastId: '1'
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(1);
      expect(state.toasts[0]).toEqual({ id: '2', title: 'Second' });
    });

    it('should remove all toasts when toastId is undefined', () => {
      const initialState = {
        toasts: [
          { id: '1', title: 'First' },
          { id: '2', title: 'Second' }
        ]
      };
      const action = {
        type: 'REMOVE_TOAST' as const,
        toastId: undefined
      };

      const state = reducer(initialState, action);

      expect(state.toasts).toHaveLength(0);
    });
  });
});
