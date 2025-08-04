import * as THREE from 'three';
import vertexShader from './shaders/vertexShader.glsl';
import fragmentShader from './shaders/fragmentShader.glsl';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);




// Create scene
const scene = new THREE.Scene();

// Create camera
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 2;

// Create renderer
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'),
  antialias: true,
  alpha: true,
 });
  renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create sphere geometry
const geometry = new THREE.IcosahedronGeometry(1, 12, 12);
const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  // wireframe: true,
  uniforms:{
    uTime: {
      value: 0
    },
    uColorChange:{
      value: 0,
    },
  },
  
 });
const sphere = new THREE.Mesh(geometry, material);
sphere.position.y = -1.2;
scene.add(sphere);

const tl = gsap.timeline({
  scrollTrigger :{
    trigger: '.landing',
    start: "top top",
    end: "bottom center",
    scrub: 2,
    // markers: true,
  }
})

tl.to(sphere.position,{
  y: 0,
  z: -1,
  ease: 'power2.inOut',
},"a").to(material.uniforms.uColorChange,{
  value: 1,
  ease: 'linear',
},"a").to(".heading",{
  opacity:0,
  ease: 'power2.inOut',
},"a").to(".para",{
  opacity:1,
  ease: 'power2.inOut',
})



const clock  = new THREE.Clock();
// Animation loop
function animate() {
    requestAnimationFrame(animate);
    material.uniforms.uTime.value =clock.getElapsedTime();
    renderer.render(scene, camera);
}
animate();


// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
});

