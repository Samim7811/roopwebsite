"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";
function Model(){const group=useRef<Group>(null);useFrame(({clock})=>{if(group.current)group.current.rotation.y=Math.sin(clock.elapsedTime*.25)*.16;});return <group ref={group} position={[0,-.45,0]}>
<mesh castShadow position={[0,.35,0]}><boxGeometry args={[2.7,1.5,2.2]}/><meshStandardMaterial color="#d8d0c1" roughness={.9}/></mesh>
<mesh castShadow position={[0,1.25,0]} rotation={[0,0,Math.PI/4]}><boxGeometry args={[2.05,.16,2.7]}/><meshStandardMaterial color="#282a26" roughness={.78}/></mesh>
<mesh castShadow position={[0,1.25,0]} rotation={[0,0,-Math.PI/4]}><boxGeometry args={[2.05,.16,2.7]}/><meshStandardMaterial color="#383a34" roughness={.78}/></mesh>
<mesh position={[0,-.05,1.12]}><boxGeometry args={[.55,.95,.05]}/><meshStandardMaterial color="#49382d"/></mesh>
{[-.82,.82].map((x)=><mesh key={x} position={[x,.48,1.13]}><boxGeometry args={[.43,.42,.04]}/><meshStandardMaterial color="#78918f" metalness={.15}/></mesh>)}
<mesh position={[0,1.95,0]}><boxGeometry args={[.18,.65,.2]}/><meshStandardMaterial color="#aaa397"/></mesh>
</group>}
export default function House3D(){return <div className="house3d"><Canvas shadows camera={{position:[4,2.8,5.5],fov:38}}><ambientLight intensity={1.1}/><directionalLight position={[4,7,5]} intensity={2.2} castShadow/><Model/><ContactShadows position={[0,-.48,0]} opacity={.4} scale={7} blur={2.5}/><Environment preset="city"/><OrbitControls enablePan={false} enableZoom={false} minPolarAngle={.8} maxPolarAngle={1.55}/></Canvas><span>DRAG TO EXPLORE</span></div>}