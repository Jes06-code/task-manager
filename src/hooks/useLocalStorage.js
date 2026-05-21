import { useEffect, useState } from 'react'
import { loadTasks, saveTasks } from '../utils/storage'

export function useLocalStorage() {
  const [value, setValue] = useState(loadTasks)

  useEffect(() => {
    saveTasks(value)
  }, [value])

  return [value, setValue]
}
