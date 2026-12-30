const isEmpty = (val: unknown): boolean => {
  if (val == null) return true
  if (typeof val === "string") return val.trim().length === 0
  if (Array.isArray(val)) return val.length === 0
  if (typeof val === "object") return Object.keys(val).length === 0
  return false
}

const getErrorMessage = (err: unknown): string =>
  err instanceof Error ? err.message : String(err)

export { isEmpty, getErrorMessage }
