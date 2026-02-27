import { useLayoutEffect, useRef } from "react"
import { useWindowStore } from "../store/window"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Draggable } from "gsap/Draggable"


const WindowWrapper = (Component: any, windowKey: any) => {
    const Wrapped = (props: any) => {
        const { focusWindow, windows }  = useWindowStore() as any
        const { isOpen, zIndex, defaultPosition }  = windows[windowKey]
        const ref = useRef<HTMLElement | null>(null)
        const isInitialRender = useRef(true)
        
        useGSAP(() => {
            const el = ref.current
            if (!el) return () => {}
            
            el.style.display = "block"
            gsap.fromTo(el, {scale: 0.8, opacity: 0, y: 40}, 
                {scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'power3.out'})
        }, [isOpen])
        
        useGSAP(() => {
            const el = ref.current
            if (!el) return () => {}

            if (isInitialRender.current) {
                gsap.set(el, { 
                    x: defaultPosition?.x ?? 0, 
                    y: defaultPosition?.y ?? 0 
                })
                isInitialRender.current = false
            }

            const [instance] = Draggable.create(el, {onPress: () => focusWindow(windowKey),
                bounds: { 
                    minX: 0,
                    maxX: document.documentElement.clientWidth - el.offsetWidth,
                    minY: 0, 
                },
                inertia: true,
            })
            
            return () => instance.kill()
        }, [])
        
        useLayoutEffect(() => {
            const el = ref.current
            if (!el) return () => {}
            el.style.display = isOpen ? "block" : "none"
        }, [isOpen])

        return (
            <section id={windowKey} ref={ref} 
                style={{ zIndex }}
                className="absolute top-0 left-0">
                <Component {...props} />
            </section>
        )
    }

    Wrapped.displayName = `WindowWrapper(${Component.displayName ||
         Component.name || "Component"})`

  return Wrapped
}

export default WindowWrapper