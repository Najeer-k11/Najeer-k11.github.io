import React, { useEffect, useRef } from 'react'

interface Point {
  x: number
  y: number
  vx: number
  vy: number
}

interface Triangle {
  p1: Point
  p2: Point
  p3: Point
}

export const VoronoiBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointsRef = useRef<Point[]>([])
  const animationFrameRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initializePoints()
    }
    
    // Initialize points in a grid with some randomness
    const initializePoints = () => {
      const points: Point[] = []
      const cols = Math.ceil(canvas.width / 150)
      const rows = Math.ceil(canvas.height / 150)
      
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          const x = (i * canvas.width / cols) + (Math.random() - 0.5) * 50
          const y = (j * canvas.height / rows) + (Math.random() - 0.5) * 50
          points.push({
            x: Math.max(0, Math.min(canvas.width, x)),
            y: Math.max(0, Math.min(canvas.height, y)),
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3
          })
        }
      }
      pointsRef.current = points
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Simple Delaunay-like triangulation using distance threshold
    const getTriangles = (): Triangle[] => {
      const triangles: Triangle[] = []
      const maxDistance = 200 // Maximum distance to connect points
      
      for (let i = 0; i < pointsRef.current.length; i++) {
        for (let j = i + 1; j < pointsRef.current.length; j++) {
          for (let k = j + 1; k < pointsRef.current.length; k++) {
            const p1 = pointsRef.current[i]
            const p2 = pointsRef.current[j]
            const p3 = pointsRef.current[k]
            
            const d12 = Math.hypot(p2.x - p1.x, p2.y - p1.y)
            const d23 = Math.hypot(p3.x - p2.x, p3.y - p2.y)
            const d31 = Math.hypot(p1.x - p3.x, p1.y - p3.y)
            
            // Only create triangles where all sides are within max distance
            if (d12 < maxDistance && d23 < maxDistance && d31 < maxDistance) {
              triangles.push({ p1, p2, p3 })
            }
          }
        }
      }
      
      return triangles
    }

    // Animation loop
    const animate = () => {
      if (!canvas || !ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update points
      pointsRef.current.forEach(point => {
        point.x += point.vx
        point.y += point.vy

        // Bounce off edges
        if (point.x < 0 || point.x > canvas.width) point.vx *= -1
        if (point.y < 0 || point.y > canvas.height) point.vy *= -1

        // Keep within bounds
        point.x = Math.max(0, Math.min(canvas.width, point.x))
        point.y = Math.max(0, Math.min(canvas.height, point.y))
      })

      const triangles = getTriangles()

      // Draw triangles with varying opacity
      triangles.forEach(triangle => {
        const centerX = (triangle.p1.x + triangle.p2.x + triangle.p3.x) / 3
        const centerY = (triangle.p1.y + triangle.p2.y + triangle.p3.y) / 3
        
        // Calculate opacity based on distance from canvas center
        const distFromCenter = Math.hypot(
          centerX - canvas.width / 2,
          centerY - canvas.height / 2
        )
        const maxDist = Math.hypot(canvas.width / 2, canvas.height / 2)
        const opacity = Math.max(0.05, 0.25 - (distFromCenter / maxDist) * 0.2)
        
        // Draw triangle edges
        ctx.beginPath()
        ctx.moveTo(triangle.p1.x, triangle.p1.y)
        ctx.lineTo(triangle.p2.x, triangle.p2.y)
        ctx.lineTo(triangle.p3.x, triangle.p3.y)
        ctx.closePath()
        
        ctx.strokeStyle = `rgba(240, 63, 36, ${opacity * 0.4})`
        ctx.lineWidth = 1
        ctx.stroke()
        
        // Fill with subtle gradient
        ctx.fillStyle = `rgba(240, 63, 36, ${opacity * 0.05})`
        ctx.fill()
      })

      // Draw dots at each point
      pointsRef.current.forEach(point => {
        // Calculate opacity based on distance from canvas center
        const distFromCenter = Math.hypot(
          point.x - canvas.width / 2,
          point.y - canvas.height / 2
        )
        const maxDist = Math.hypot(canvas.width / 2, canvas.height / 2)
        const opacity = Math.max(0.1, 0.6 - (distFromCenter / maxDist) * 0.4)
        
        ctx.beginPath()
        ctx.arc(point.x, point.y, 2.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(240, 63, 36, ${opacity})`
        ctx.fill()
        
        // Add glow effect
        ctx.beginPath()
        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(240, 63, 36, ${opacity * 0.2})`
        ctx.fill()
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className='fixed top-0 left-0 w-full h-full pointer-events-none z-0'
    />
  )
}
