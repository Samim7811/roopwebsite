"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
function House(){const roof=useRef<THREE.Group>(null);useFrame((s)=>{if(roof.current){roof.current.rotation.y=Math.sin(s.clock.elapsedTime*.22)*.12;}});return <group ref={roof} position={[0,-.55,0]}>
<mesh position={[0,.25,0]} castShadow><boxGeometry args={[2.7,1.45,2.25]}/><meshStandardMaterial color="#d7d0c3" roughness={.86}/></mesh>
<mesh position={[0,1.12,0]} rotation={[0,0,Math.PI/4]} castShadow><boxGeometry args={[2.12,.16,2.55]}/><meshStandardMaterial color="#242522" roughness={.72}/></mesh>
<mesh position={[0,1.12,0]} rotation={[0,0,-Math.PI/4]} castShadow><boxGeometry args={[2.12,.16,2.55]}/><meshStandardMaterial color="#343631" roughness={.72}/></mesh>
<mesh position={[0,1.12,0]} rotation={[0,Math.PI/2,Math.PI/4]} castShadow><boxGeometry args={[2.12,.16,2.55]}/><meshStandardMaterial color="#20221f" roughness={.72}/></mesh>
<mesh position={[0,1.12,0]} rotation={[0,Math.PI/2,-Math.PI/4]} castShadow><boxGeometry args={[2.12,.16,2.55]}/><meshStandardMaterial color="#343631" roughness={.72}/></mesh>
<mesh position={[0,-.12,1.14]}><boxGeometry args={[.62,.95,.04]}/><meshStandardMaterial color="#343b3b"/></mesh>
{[-.85,.85].map(x=><mesh key={x} position={[x,.38,1.15]}><boxGeometry args={[.42,.48,.04]}/><meshStandardMaterial color="#8ca6a4" metalness={.2}/></mesh>)}
<mesh position={[0,1.87,0]}><boxGeometry args={[.18,.72,.2]}/><meshStandardMaterial color="#a9a397"/></mesh>
</group>}
export default function RoofScene(){return <div className="roof-canvas"><Canvas shadows camera={{position:[4,2.6,5.6],fov:38}}><ambientLight intensity={1.25}/><directionalLight position={[4,7,5]} intensity={2.4} castShadow shadow-mapSize={[1024,1024]}/><Float speed={1.1} rotationIntensity={.025} floatIntensity={.12}><House/></Float><ContactShadows position={[0,-.57,0]} opacity={.38} scale={7} blur={2.8}/><Environment preset="city"/><OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI/3.2} maxPolarAngle={Math.PI/2.05}/></Canvas><span className="scene-hint">DRAG TO EXPLORE THE ROOF</span></div>}