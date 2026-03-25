import React, { type PropsWithChildren } from 'react';

import { render } from '@testing-library/react';

import { AppStoreProvider } from '@/store/app-store';

export const renderWithStore = (ui: React.ReactElement) =>
  render(<AppStoreProvider>{ui}</AppStoreProvider>);

export const StoreWrapper = ({ children }: PropsWithChildren) => (
  <AppStoreProvider>{children}</AppStoreProvider>
);
