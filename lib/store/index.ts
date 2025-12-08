import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'

// Import RTK Query APIs
import { knowledgeBaseApi } from './api/knowledgeBaseApi'
import { userApi } from './api/userApi'

// Import slices
import userReducer from './slices/userSlice'

// Placeholder reducers for slices not yet migrated
const userSettingsReducer = (state = { theme: 'system', language: 'en' }) => state
const feedbackReducer = (state = {}) => state

// Persist configuration
const persistConfig = {
  key: 'lumina-root',
  version: 1,
  storage,
  // Don't persist RTK Query caches - they handle their own caching
  blacklist: [knowledgeBaseApi.reducerPath, userApi.reducerPath],
  transforms: [],
  throttle: 100,
  serialize: true,
  debug: process.env.NODE_ENV === 'development',
}

// User slice specific persist configuration
const userPersistConfig = {
  key: 'user',
  storage,
  blacklist: ['isLoading', 'error'],
}

// User settings slice persist configuration
const userSettingsPersistConfig = {
  key: 'userSettings',
  storage,
  blacklist: ['isLoading', 'error'],
}

// Create root reducer with RTK Query reducers
const rootReducer = combineReducers({
  user: persistReducer(userPersistConfig, userReducer),
  userSettings: persistReducer(userSettingsPersistConfig, userSettingsReducer),
  feedback: feedbackReducer,
  // RTK Query reducers
  [knowledgeBaseApi.reducerPath]: knowledgeBaseApi.reducer,
  [userApi.reducerPath]: userApi.reducer,
})

// Create persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Create store factory for Next.js (avoids sharing store between requests)
export const makeStore = () => {
  return configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
          ignoredActionPaths: [
            'payload.createdAt',
            'payload.updatedAt',
            'meta.baseQueryMeta.request',
            'meta.baseQueryMeta.response',
          ],
          ignoredPaths: ['_persist'],
        },
      }).concat(
        // Add RTK Query middlewares
        knowledgeBaseApi.middleware,
        userApi.middleware
      ),
  })
}

// Create persistor factory
let persistorInstance: ReturnType<typeof persistStore> | null = null

export const persistor = (() => {
  if (typeof window === 'undefined') {
    // Return a mock persistor for SSR - cast through unknown to satisfy TypeScript
    return {
      getState: () => ({ bootstrapped: true }),
      subscribe: () => () => {},
      purge: () => Promise.resolve(),
      flush: () => Promise.resolve(),
      pause: () => {},
      persist: () => {},
      dispatch: () => {},
    } as unknown as ReturnType<typeof persistStore>
  }

  if (!persistorInstance) {
    persistorInstance = persistStore(makeStore())
  }
  return persistorInstance
})()

// Type definitions
export type AppStore = ReturnType<typeof makeStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']

// Re-export APIs for convenience
export { knowledgeBaseApi, userApi }
export * from './api/knowledgeBaseApi'
export * from './api/userApi'

// Re-export slices
export * from './slices/userSlice'
