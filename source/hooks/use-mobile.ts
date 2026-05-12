import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(false)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    const mobile = window.innerWidth < MOBILE_BREAKPOINT
    // Only update if changed to avoid unnecessary re-render
    setIsMobile((prev) => prev !== mobile ? mobile : prev)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return isMobile
}
