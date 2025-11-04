// jest-dom adds custom jest matchers for asserting on DOM nodes.
import '@testing-library/jest-dom';

// Mock IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
};

// Mock ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
};

// Mock requestAnimationFrame
global.requestAnimationFrame = (cb) => {
  cb();
  return 1;
};

global.cancelAnimationFrame = jest.fn();

// Mock window.scrollTo
window.scrollTo = jest.fn();

// Critical: Mock matchMedia BEFORE Framer Motion loads
const matchMediaMock = (query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: jest.fn(),
  removeListener: jest.fn(),
  addEventListener: jest.fn(),
  removeEventListener: jest.fn(),
  dispatchEvent: jest.fn(),
});

// Override both global and window
global.matchMedia = matchMediaMock;
window.matchMedia = matchMediaMock;

// Mock Framer Motion completely (simplified)
jest.mock('framer-motion', () => {
  const mockComponent = ({ children }) => children;

  return {
    motion: {
      div: mockComponent,
      section: mockComponent,
      h1: mockComponent,
      h2: mockComponent,
      h3: mockComponent,
      p: mockComponent,
      span: mockComponent,
      button: mockComponent,
    },
    AnimatePresence: mockComponent,
    useAnimation: () => ({
      start: jest.fn(),
      set: jest.fn(),
    }),
    useInView: () => true,
  };
});

// Mock GSAP completely
jest.mock('gsap', () => {
  const mockTimeline = {
    to: jest.fn().mockReturnThis(),
    from: jest.fn().mockReturnThis(),
    fromTo: jest.fn().mockReturnThis(),
  };

  return {
    __esModule: true,
    default: {
      registerPlugin: jest.fn(),
      timeline: jest.fn(() => mockTimeline),
      to: jest.fn(),
      from: jest.fn(),
      fromTo: jest.fn(),
    },
    registerPlugin: jest.fn(),
    timeline: jest.fn(() => mockTimeline),
    to: jest.fn(),
    from: jest.fn(),
    fromTo: jest.fn(),
  };
});

jest.mock('gsap/ScrollTrigger', () => ({
  __esModule: true,
  default: class ScrollTrigger {
    static create() { return {}; }
    static getAll() { return []; }
  },
}));
