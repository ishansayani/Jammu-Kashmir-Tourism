/**
 * JAMMU & KASHMIR - THREE.JS 3D BACKDROP & SEASONAL PARTICLE SCENE
 * Creates an interactive WebGL 3D landscape with reactive snow/particles
 * Supports Mouse Parallax & Mobile Touch Drag Interactions
 */

(function () {
  'use strict';

  let scene, camera, renderer, terrainMesh, particleSystem;
  let mouseX = 0, mouseY = 0;
  let targetMouseX = 0, targetMouseY = 0;
  let scrollY = 0;
  let activeSeason = 'winter';

  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  // Particle colors per season
  const SEASON_COLORS = {
    winter: [0xf8fafc, 0xdbeafe, 0xe0f2fe], // Soft icy white & cyan
    spring: [0xfbcfe8, 0xfef08a, 0xa7f3d0], // Blossom pink, buttercup yellow & emerald
    summer: [0x38bdf8, 0x34d399, 0xfef08a], // Sky blue & lush meadow green
    autumn: [0xf97316, 0xe5a93b, 0xd97706]  // Rich Chinar golden amber & crimson
  };

  function initThreeScene() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    // 1. Scene Setup
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070d14, 0.0025);

    // 2. Camera Setup
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.set(0, 15, 60);
    camera.lookAt(0, 0, 0);

    // 3. Renderer Setup
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // 4. Create 3D Mountain Terrain Mesh
    createTerrainMesh();

    // 5. Create Dynamic 3D Particle System
    createParticleSystem('winter');

    // 6. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xe5a93b, 1.4);
    directionalLight.position.set(50, 40, 20);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x38bdf8, 1.8, 120);
    pointLight.position.set(-30, 20, 10);
    scene.add(pointLight);

    // 7. Event Listeners (Mouse & Touch)
    document.addEventListener('mousemove', onDocumentMouseMove, false);
    document.addEventListener('touchmove', onDocumentTouchMove, { passive: true });
    window.addEventListener('scroll', onWindowScroll, false);
    window.addEventListener('resize', onWindowResize, false);

    // 8. Start Render Loop
    animate();
  }

  function createTerrainMesh() {
    // Plane geometry representing mountain topography
    const geometry = new THREE.PlaneGeometry(170, 150, 64, 64);
    geometry.rotateX(-Math.PI / 2.3);

    const posAttr = geometry.attributes.position;
    const vertex = new THREE.Vector3();

    // Generate procedural alpine elevation peaks
    for (let i = 0; i < posAttr.count; i++) {
      vertex.fromBufferAttribute(posAttr, i);
      
      const distanceToCenter = Math.sqrt(vertex.x * vertex.x + vertex.y * vertex.y);
      const wave1 = Math.sin(vertex.x * 0.08) * Math.cos(vertex.y * 0.08) * 14;
      const wave2 = Math.sin(vertex.x * 0.15 + vertex.y * 0.15) * 6;
      const noise = Math.random() * 0.9;
      
      vertex.z = wave1 + wave2 + noise - (distanceToCenter * 0.05);
      posAttr.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    geometry.computeVertexNormals();

    // Wireframe material with gold glow highlight
    const material = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
      roughness: 0.3,
      metalness: 0.8
    });

    terrainMesh = new THREE.Mesh(geometry, material);
    terrainMesh.position.set(0, -20, -20);
    scene.add(terrainMesh);
  }

  function createParticleSystem(season) {
    if (particleSystem) {
      scene.remove(particleSystem);
      particleSystem.geometry.dispose();
      particleSystem.material.dispose();
    }

    activeSeason = season;
    const particleCount = window.innerWidth < 768 ? 700 : 1400; // Optimize count for mobile performance
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const velocities = [];

    const colorPalette = SEASON_COLORS[season] || SEASON_COLORS.winter;

    for (let i = 0; i < particleCount; i++) {
      // Random coordinates around scene
      positions[i * 3] = (Math.random() - 0.5) * 170;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 130 + 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 150;

      // Pick color from seasonal palette
      const hexColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      const c = new THREE.Color(hexColor);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      // Particle size
      sizes[i] = Math.random() * 2.8 + 0.8;

      // Seasonal physics velocities
      velocities.push({
        x: (Math.random() - 0.5) * (season === 'autumn' ? 0.09 : 0.035),
        y: -Math.random() * (season === 'winter' ? 0.085 : 0.045) - 0.02,
        z: (Math.random() - 0.5) * 0.035,
        rot: Math.random() * 0.02
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Canvas Texture
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0.75)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(16, 16, 16, 0, Math.PI * 2);
    ctx.fill();

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 1.8,
      vertexColors: true,
      map: texture,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    particleSystem = new THREE.Points(geometry, material);
    particleSystem.userData = { velocities: velocities };
    scene.add(particleSystem);
  }

  function onDocumentMouseMove(event) {
    targetMouseX = (event.clientX - windowHalfX) * 0.05;
    targetMouseY = (event.clientY - windowHalfY) * 0.05;
  }

  function onDocumentTouchMove(event) {
    if (event.touches.length > 0) {
      targetMouseX = (event.touches[0].clientX - windowHalfX) * 0.05;
      targetMouseY = (event.touches[0].clientY - windowHalfY) * 0.05;
    }
  }

  function onWindowScroll() {
    scrollY = window.scrollY || window.pageYOffset;
  }

  function onWindowResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function animate() {
    requestAnimationFrame(animate);

    // Smooth lerp for mouse/touch tracking
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    // Rotate & update Terrain
    if (terrainMesh) {
      terrainMesh.rotation.z = mouseX * 0.0012;
      terrainMesh.position.y = -20 + (scrollY * 0.015);
      terrainMesh.rotation.x = -Math.PI / 2.3 + (mouseY * 0.0012);
    }

    // Animate Particles
    if (particleSystem) {
      const positions = particleSystem.geometry.attributes.position.array;
      const vels = particleSystem.userData.velocities;

      for (let i = 0; i < vels.length; i++) {
        positions[i * 3] += vels[i].x + (mouseX * 0.0006);
        positions[i * 3 + 1] += vels[i].y;
        positions[i * 3 + 2] += vels[i].z;

        // Reset particles falling below bounds
        if (positions[i * 3 + 1] < -40) {
          positions[i * 3 + 1] = 70;
          positions[i * 3] = (Math.random() - 0.5) * 170;
        }
      }

      particleSystem.geometry.attributes.position.needsUpdate = true;
      particleSystem.rotation.y += 0.0008 + (mouseX * 0.00005);
    }

    // Camera perspective move based on scroll & mouse
    camera.position.x = mouseX * 0.3;
    camera.position.y = 15 - (mouseY * 0.3) - (scrollY * 0.008);

    renderer.render(scene, camera);
  }

  // Export helper function to change seasons dynamically
  window.updateSeasonParticles = function (season) {
    if (SEASON_COLORS[season]) {
      createParticleSystem(season);
    }
  };

  // Initialize when DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeScene);
  } else {
    initThreeScene();
  }
})();
