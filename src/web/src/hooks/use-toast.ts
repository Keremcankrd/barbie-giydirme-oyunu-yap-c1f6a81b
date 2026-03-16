import { useState, useEffect } from "react"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000000

type ToasterToast = {
  id: string
  title?: string
  description?: string
  action?: React.ReactNode
}

let count = 0
function genId() {
  count = (count + 1) % Number.MAX_VALUE
  return count.toString()
}

export function useToast() {
  const [toasts, setToasts] = useState<ToasterToast[]>([])

  useEffect(() => {
    // Memory leak önleyici timeout listesi
    const timeouts = new Map<string, ReturnType<typeof setTimeout>>()

    toasts.forEach((toast) => {
      if (!timeouts.has(toast.id)) {
        const timeoutId = setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== toast.id))
          timeouts.delete(toast.id)
        }, TOAST_REMOVE_DELAY)
        
        timeouts.set(toast.id, timeoutId)
      }
    })

    // Component unmount olduğunda tüm açık timeout'ları temizle (B001 FIX)
    return () => {
      timeouts.forEach((timeoutId) => clearTimeout(timeoutId))
      timeouts.clear()
    }
  }, [toasts])

  const toast = ({ ...props }: Omit<ToasterToast, "id">) => {
    const id = genId()
    setToasts((prev) => {
      const newToasts = [{ ...props, id }, ...prev]
      return newToasts.slice(0, TOAST_LIMIT)
    })
    return {
      id,
      dismiss: () => setToasts((prev) => prev.filter((t) => t.id !== id)),
    }
  }

  return {
    toasts,
    toast,
    dismiss: (toastId?: string) => {
      if (toastId) {
        setToasts((prev) => prev.filter((t) => t.id !== toastId))
      } else {
        setToasts([])
      }
    },
  }
}
