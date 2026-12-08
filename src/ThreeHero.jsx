import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

function roundedShape(width, height, radius) {
  const shape = new THREE.Shape()
  const x = -width / 2
  const y = -height / 2
  shape.moveTo(x + radius, y)
  shape.lineTo(x + width - radius, y)
  shape.quadraticCurveTo(x + width, y, x + width, y + radius)
  shape.lineTo(x + width, y + height - radius)
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  shape.lineTo(x + radius, y + height)
  shape.quadraticCurveTo(x, y + height, x, y + height - radius)
  shape.lineTo(x, y + radius)
  shape.quadraticCurveTo(x, y, x + radius, y)
  return shape
}

function createScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 1536
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas 2D is unavailable')
  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height)
  gradient.addColorStop(0, '#090c1c')
  gradient.addColorStop(.35, '#37216a')
  gradient.addColorStop(.68, '#176d93')
  gradient.addColorStop(1, '#050711')
  context.fillStyle = gradient
  context.fillRect(0, 0, canvas.width, canvas.height)

  const glow = (x, y, radius, color) => {
    const radial = context.createRadialGradient(x, y, 0, x, y, radius)
    radial.addColorStop(0, color)
    radial.addColorStop(1, 'transparent')
    context.fillStyle = radial
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  }
  glow(170, 420, 430, '#bf56ffcc')
  glow(620, 990, 530, '#29c6e8bb')
  glow(270, 1450, 390, '#536bff99')

  context.strokeStyle = '#ffffff35'
  context.lineWidth = 3
  for (let index = 0; index < 4; index += 1) {
    context.beginPath()
    context.arc(620, 840, 230 + index * 74, 0, Math.PI * 2)
    context.stroke()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

export default function ThreeHero() {
  const mountRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let frameId = 0
    let visible = true
    let disposed = false
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: 0, y: 0 }
    const target = { x: -.08, y: -.42 }

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setFailed(true)
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.domElement.setAttribute('aria-hidden', 'true')
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, .1, 100)
    camera.position.set(0, .1, 9)

    const phone = new THREE.Group()
    phone.rotation.set(target.x, target.y, .06)
    scene.add(phone)

    const bodyDepth = .34
    const bodyGeometry = new THREE.ExtrudeGeometry(roundedShape(2.38, 4.92, .31), {
      depth: bodyDepth,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: .075,
      bevelThickness: .055,
      curveSegments: 18,
    })
    bodyGeometry.translate(0, 0, -bodyDepth / 2)
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x7d756f,
      metalness: .92,
      roughness: .2,
      clearcoat: .65,
      clearcoatRoughness: .16,
    })
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial)
    body.castShadow = true
    phone.add(body)

    let screenTexture
    try {
      screenTexture = createScreenTexture()
    } catch {
      scene.traverse((object) => {
        object.geometry?.dispose()
        object.material?.dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
      setFailed(true)
      return undefined
    }
    const screenGeometry = new THREE.ShapeGeometry(roundedShape(2.24, 4.76, .27), 24)
    const screenMaterial = new THREE.MeshBasicMaterial({ map: screenTexture, toneMapped: false })
    const screen = new THREE.Mesh(screenGeometry, screenMaterial)
    screen.position.z = bodyDepth / 2 + .075
    phone.add(screen)

    const pillGeometry = new THREE.ShapeGeometry(roundedShape(.56, .16, .08), 12)
    const pill = new THREE.Mesh(pillGeometry, new THREE.MeshBasicMaterial({ color: 0x020204 }))
    pill.position.set(0, 2.13, bodyDepth / 2 + .09)
    phone.add(pill)

    const back = new THREE.Mesh(
      new THREE.ShapeGeometry(roundedShape(2.22, 4.75, .27), 24),
      new THREE.MeshPhysicalMaterial({ color: 0x322e2c, metalness: .78, roughness: .28 }),
    )
    back.position.z = -bodyDepth / 2 - .065
    back.rotation.y = Math.PI
    phone.add(back)

    const cameraBump = new THREE.Mesh(
      new THREE.ExtrudeGeometry(roundedShape(.92, 1.05, .2), { depth: .1, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 4 }),
      new THREE.MeshPhysicalMaterial({ color: 0x514b47, metalness: .8, roughness: .24 }),
    )
    cameraBump.geometry.translate(0, 0, -.05)
    cameraBump.position.set(-.54, 1.62, -bodyDepth / 2 - .105)
    cameraBump.rotation.y = Math.PI
    phone.add(cameraBump)

    const lensMaterial = new THREE.MeshPhysicalMaterial({ color: 0x05060a, metalness: .35, roughness: .08, clearcoat: 1 })
    ;[[-.76, 1.88], [-.32, 1.88], [-.54, 1.43]].forEach(([x, y]) => {
      const ring = new THREE.Mesh(
        new THREE.CylinderGeometry(.205, .205, .09, 32),
        new THREE.MeshPhysicalMaterial({ color: 0xb4aaa1, metalness: 1, roughness: .18 }),
      )
      ring.rotation.x = Math.PI / 2
      ring.position.set(x, y, -bodyDepth / 2 - .19)
      phone.add(ring)
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .105, 32), lensMaterial)
      lens.rotation.x = Math.PI / 2
      lens.position.set(x, y, -bodyDepth / 2 - .245)
      phone.add(lens)
    })

    const buttonMaterial = new THREE.MeshStandardMaterial({ color: 0x80776f, metalness: .95, roughness: .2 })
    const sideButton = (x, y, width, height) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, .055), buttonMaterial)
      mesh.position.set(x, y, 0)
      mesh.rotation.y = Math.PI / 2
      phone.add(mesh)
    }
    sideButton(-1.255, .78, .32, .62)
    sideButton(1.255, .72, .32, .9)

    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(3.1, 64),
      new THREE.ShadowMaterial({ color: 0x000000, opacity: .44 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -2.95
    floor.receiveShadow = true
    scene.add(floor)

    const particlesGeometry = new THREE.BufferGeometry()
    const particleCount = 150
    const positions = new Float32Array(particleCount * 3)
    for (let index = 0; index < particleCount; index += 1) {
      positions[index * 3] = (Math.random() - .5) * 10
      positions[index * 3 + 1] = (Math.random() - .5) * 8
      positions[index * 3 + 2] = (Math.random() - .5) * 6 - 1
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particles = new THREE.Points(
      particlesGeometry,
      new THREE.PointsMaterial({ color: 0xb8c4ff, size: .018, transparent: true, opacity: .5 }),
    )
    scene.add(particles)

    scene.add(new THREE.HemisphereLight(0x9bb8ff, 0x160d23, 1.4))
    const key = new THREE.DirectionalLight(0xffffff, 5)
    key.position.set(-3, 4, 5)
    key.castShadow = true
    scene.add(key)
    const rim = new THREE.PointLight(0x8a65ff, 42, 12)
    rim.position.set(4, 1, 2)
    scene.add(rim)
    const cyan = new THREE.PointLight(0x3ddcff, 26, 10)
    cyan.position.set(-4, -2, 2)
    scene.add(cyan)

    const resize = () => {
      const { width, height } = mount.getBoundingClientRect()
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.fov = width < 600 ? 37 : 30
      camera.position.z = width < 600 ? 10.4 : 9
      camera.updateProjectionMatrix()
      if (reduceMotion.matches) renderer.render(scene, camera)
    }
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(resize) : null
    if (resizeObserver) resizeObserver.observe(mount)
    else window.addEventListener('resize', resize)
    resize()

    const onPointerMove = (event) => {
      const bounds = mount.getBoundingClientRect()
      pointer.x = ((event.clientX - bounds.left) / bounds.width - .5) * 2
      pointer.y = ((event.clientY - bounds.top) / bounds.height - .5) * 2
      target.y = -.4 + pointer.x * .38
      target.x = -.08 + pointer.y * .16
    }
    const onPointerLeave = () => {
      target.x = -.08
      target.y = -.42
    }
    mount.addEventListener('pointermove', onPointerMove)
    mount.addEventListener('pointerleave', onPointerLeave)

    const animationStartedAt = performance.now()
    const render = () => {
      frameId = 0
      if (disposed || !visible) return
      const time = (performance.now() - animationStartedAt) / 1000
      if (!reduceMotion.matches) {
        phone.rotation.x += (target.x - phone.rotation.x) * .045
        phone.rotation.y += (target.y - phone.rotation.y) * .045
        phone.position.y = Math.sin(time * .72) * .1
        phone.rotation.z = .055 + Math.sin(time * .48) * .012
        particles.rotation.y = time * .018
      }
      renderer.render(scene, camera)
      if (!reduceMotion.matches) frameId = requestAnimationFrame(render)
    }

    const visibilityObserver = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          if (!visible && frameId) {
            cancelAnimationFrame(frameId)
            frameId = 0
          } else if (visible && !frameId) render()
        }, { threshold: .02 })
      : null
    visibilityObserver?.observe(mount)

    const onMotionChange = () => {
      if (frameId) cancelAnimationFrame(frameId)
      frameId = 0
      render()
    }
    reduceMotion.addEventListener('change', onMotionChange)
    render()
    setReady(true)

    const onContextLost = (event) => {
      event.preventDefault()
      if (frameId) cancelAnimationFrame(frameId)
      frameId = 0
      setFailed(true)
      setReady(false)
    }
    const onContextRestored = () => {
      setFailed(false)
      setReady(true)
      render()
    }
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored)

    return () => {
      disposed = true
      cancelAnimationFrame(frameId)
      resizeObserver?.disconnect()
      if (!resizeObserver) window.removeEventListener('resize', resize)
      visibilityObserver?.disconnect()
      reduceMotion.removeEventListener('change', onMotionChange)
      mount.removeEventListener('pointermove', onPointerMove)
      mount.removeEventListener('pointerleave', onPointerLeave)
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost)
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored)
      scene.traverse((object) => {
        object.geometry?.dispose()
        if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose())
        else object.material?.dispose()
      })
      screenTexture.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [])

  return <div className={`three-product ${ready ? 'is-ready' : ''} ${failed ? 'has-failed' : ''}`}>
    <div className="three-aura" aria-hidden="true" />
    <div className="webgl-phone-fallback" aria-hidden="true"><span /><i /><b /></div>
    <div ref={mountRef} className="three-mount" aria-hidden="true" />
    <p className="three-hint" aria-hidden="true">Déplacez le pointeur pour explorer</p>
  </div>
}
