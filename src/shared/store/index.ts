import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import mangeUserReducer from './slices/mangeUserSlice';
import quizeReducer from './slices/quizeSlice';
import AnnouncsmentReducer from './slices/AnnouncsmentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    mangeUser: mangeUserReducer,
    quize: quizeReducer,
    Announcsment: AnnouncsmentReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;