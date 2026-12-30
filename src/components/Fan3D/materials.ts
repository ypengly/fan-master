import * as THREE from 'three'

export const plastic = new THREE.MeshPhysicalMaterial({ color: '#e8eef7', roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.25 })
export const darkPlastic = new THREE.MeshPhysicalMaterial({ color: '#1b2a4a', roughness: 0.35, clearcoat: 0.7 })
export const chrome = new THREE.MeshStandardMaterial({ color: '#dbe4f0', metalness: 1, roughness: 0.16 })
export const grillMetal = new THREE.MeshStandardMaterial({ color: '#b9c7dc', metalness: 0.95, roughness: 0.25 })
export const accent = new THREE.MeshStandardMaterial({ color: '#22d3ee', emissive: '#0891b2', emissiveIntensity: 0.7, roughness: 0.3 })
