#!/bin/bash

# Create authStore test
cat > src/__tests__/state/authStore.test.tsx << 'EOF'
import {useAuthStore} from '../../state/authStore';

jest.mock('../../state/storage', () => ({
  mmkvStorage: {
    setItem: jest.fn(),
    getItem: jest.fn(),
    removeItem: jest.fn(),
  },
}));

describe('authStore', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      currentOrder: null,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('updates user state with provided data', () => {
    const mockUser = {
      _id: '123',
      phone: '9876543210',
      name: 'Test User',
    };

    useAuthStore.getState().setUser(mockUser);
    expect(useAuthStore.getState().user).toEqual(mockUser);
  });
});
EOF

echo "Created authStore.test.tsx"
