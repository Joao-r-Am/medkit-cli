import Store from "../store";

type StoreModules = typeof Store;

export default function useStore(): StoreModules;
export default function useStore<T extends keyof StoreModules>(
  module: T,
): StoreModules[T];
export default function useStore<T extends keyof StoreModules>(module?: T) {
  if (module) {
    return Store[module];
  }
  return Store;
}
