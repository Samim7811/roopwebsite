"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows, OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

function Gable({z}:{z:number}) {
  return <mesh position={[0,1.52,z]} castShadow>
    <bufferGeometry>
      <float32BufferAttribute attach="attributes-position" args={[new Float32Array([-1.5,0,0, 1.5,0,0, 0,.92,0]),3]}/>
      <float32BufferAttribute attach="attributes-uv" args={[new Float32Array([0,0,1,0,.5,1]),2]}/>
      <bufferAttribute attach="index" args={[new Uint16Array([0,1,2]),1]}/>
    </bufferGeometry>
    <meshStandardMaterial color="#d8d0c1" roughness={.9} side={2}/>
  </mesh>;
}


function AnimatedShingle({side,row,col}:{side:number;row:number;col:number}){
 const tile=useRef<Group>(null);
 const angle=Math.atan(.92/1.5);
 const x=side*(.18+row*.25);
 // Match the sloped roof surface, including the house's shared vertical offset.
 const targetY=1.99+Math.abs(x)*(.92/1.5)+.09;
 const z=-1.08+col*.36;
 const sequence=row*7+col+(side===1?42:0);
 const order=sequence/84;
 useFrame(()=>{
   if(!tile.current)return;
   // Scroll from the top to 460px installs the tiles one after another.
   const scroll=typeof window!=="undefined"?window.scrollY:0;
   const progress=Math.max(0,Math.min(1,scroll/460));
   const local=Math.max(0,Math.min(1,(progress-order*.82)/.18));
   const eased=1-Math.pow(1-local,3);
   tile.current.position.set(x,targetY+.92*(1-eased),z);
   tile.current.scale.setScalar(.94+.06*eased);
 });
 return <group ref={tile} position={[x,targetY+.92,z]} rotation={[0,0,-side*angle]}>
   <mesh castShadow receiveShadow>
     <boxGeometry args={[.28,.045,.34]}/>
     <meshStandardMaterial color={(row+col)%3===0?"#41453f":"#30342f"} roughness={.82}/>
   </mesh>
 </group>;
}
function RoofInstallation(){
 const tiles=[];
 for(const side of [-1,1])for(let row=0;row<6;row++)for(let col=0;col<7;col++)
   tiles.push(<AnimatedShingle key={side+"-"+row+"-"+col} side={side} row={row} col={col}/>);
 return <group>{tiles}</group>;
}
function Model(){
 return <group>
   {/* Main house walls */}
   <mesh castShadow receiveShadow position={[0,.76,0]}>
     <boxGeometry args={[3,1.52,2.5]}/>
     <meshStandardMaterial color="#ded8cd" roughness={.92}/>
   </mesh>
   <Gable z={1.251}/><Gable z={-1.251}/>
   {/* Two roof slopes meeting at a real ridge */}
   <mesh castShadow receiveShadow position={[-.79,1.99,0]} rotation={[0,0,Math.atan(.92/1.5)]}>
     <boxGeometry args={[1.77,.15,2.82]}/>
     <meshStandardMaterial color="#30332f" roughness={.82}/>
   </mesh>
   <mesh castShadow receiveShadow position={[.79,1.99,0]} rotation={[0,0,-Math.atan(.92/1.5)]}>
     <boxGeometry args={[1.77,.15,2.82]}/>
     <meshStandardMaterial color="#252824" roughness={.82}/>
   </mesh>
   {/* Ridge cap and roof edge fascia */}
   <mesh position={[0,2.46,0]} castShadow>
     <boxGeometry args={[.16,.13,2.88]}/>
     <meshStandardMaterial color="#171a17" roughness={.7}/>
   </mesh>
   {[-1,1].map(side=><mesh key={side} position={[side*1.52,1.54,0]} rotation={[0,0,side*Math.atan(.92/1.5)]}>
     <boxGeometry args={[.1,.2,2.88]}/>
     <meshStandardMaterial color="#171a17"/>
   </mesh>)}
   {/* Front door */}
   <mesh position={[0,.48,1.275]} castShadow>
     <boxGeometry args={[.58,.96,.07]}/>
     <meshStandardMaterial color="#684633" roughness={.75}/>
   </mesh>
   <mesh position={[.19,.48,1.32]}>
     <sphereGeometry args={[.035,12,12]}/>
     <meshStandardMaterial color="#d9b56d" metalness={.7}/>
   </mesh>
   {/* Front windows */}
   {[-1.02,1.02].map(x=><group key={x} position={[x,.94,1.28]}>
     <mesh><boxGeometry args={[.55,.52,.055]}/><meshStandardMaterial color="#f3eee4"/></mesh>
     <mesh position={[0,0,.035]}><boxGeometry args={[.45,.42,.025]}/><meshStandardMaterial color="#77949a" metalness={.25} roughness={.25}/></mesh>
     <mesh position={[0,0,.052]}><boxGeometry args={[.035,.44,.02]}/><meshStandardMaterial color="#f1eadf"/></mesh>
     <mesh position={[0,0,.052]}><boxGeometry args={[.46,.035,.02]}/><meshStandardMaterial color="#f1eadf"/></mesh>
   </group>)}
   {/* Chimney on the rear roof */}
   <mesh position={[-.72,2.43,-.55]} castShadow>
     <boxGeometry args={[.34,.85,.38]}/>
     <meshStandardMaterial color="#b9b3a8" roughness={.9}/>
   </mesh>
   <mesh position={[-.72,2.87,-.55]}>
     <boxGeometry args={[.43,.09,.46]}/>
     <meshStandardMaterial color="#77766f"/>
   </mesh>
   {/* Simple side window */}
   <mesh position={[1.505,.94,-.35]} rotation={[0,Math.PI/2,0]}>
     <boxGeometry args={[.58,.5,.045]}/>
     <meshStandardMaterial color="#78949a" metalness={.2}/>
   </mesh>
 </group>;
}
export default function House3D(){
 return <div className="house3d">
   <Canvas shadows camera={{position:[4.7,3.1,6.2],fov:36}}>
     <ambientLight intensity={1.25}/>
     <directionalLight position={[4,7,5]} intensity={2.3} castShadow shadow-mapSize={[1024,1024]}/>
     <group position={[0,-.55,0]}><Model/><RoofInstallation/></group>
     <ContactShadows position={[0,-.56,0]} opacity={.42} scale={7} blur={2.6}/>
     <Environment preset="city"/>
     <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={.8} maxPolarAngle={1.55}/>
   </Canvas>
   <span>SCROLL TO INSTALL THE ROOF · DRAG TO EXPLORE</span>
 </div>;
}