export const useId = () => {
  let counter = 0
  const newId = (prefix = 'msg') => `${prefix}-${Date.now()}-${++counter}`
  return { newId }
}

