import React, { useEffect, useRef } from 'react'

export default function Cursor(){
  const dot = useRef(null)
  const ring = useRef(null)
  const pos = useRef({ x: 0, y: 0, rx: 0, ry: 0 })

  useEffect(()=>{
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    if(isTouch) return // hide on touch devices

    let raf = null

    function onMove(e){
      const x = e.clientX || (e.touches && e.touches[0].clientX)
      const y = e.clientY || (e.touches && e.touches[0].clientY)
      pos.current.x = x
      pos.current.y = y
      if(dot.current){
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    }

    function loop(){
      pos.current.rx += (pos.current.x - pos.current.rx) * 0.15
      pos.current.ry += (pos.current.y - pos.current.ry) * 0.15
      if(ring.current){
        ring.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }

    function onDown(){
      if(ring.current) ring.current.style.transform += ' scale(0.85)'
    }
    function onUp(){
      if(ring.current) ring.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0)`
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    loop()

    return ()=>{
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(raf)
    }
  },[])

  return (
    <>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </>
  )
}
