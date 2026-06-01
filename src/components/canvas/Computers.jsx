import React, { Suspense, useEffect, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Computers = ({ isMobile, targetRotation }) => {
  const computer = useGLTF("./desktop_pc/scene.gltf");
  const meshRef = useRef();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += (targetRotation.x - meshRef.current.rotation.y) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef}>
      <hemisphereLight intensity={0.15} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.1}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.7 : 0.75}
        position={isMobile ? [0, -3, -2.2] : [0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isSmall, setIsSmall] = useState(false);
  const [isMedium, setIsMedium] = useState(false);
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Media queries for different breakpoints
    const mobileQuery = window.matchMedia("(max-width: 500px)");
    const smallQuery = window.matchMedia("(max-width: 768px)");
    const mediumQuery = window.matchMedia("(max-width: 1024px)");

    // Set initial values
    setIsMobile(mobileQuery.matches);
    setIsSmall(smallQuery.matches);
    setIsMedium(mediumQuery.matches);

    // Callback for media query changes
    const handleMediaQueryChange = () => {
      setIsMobile(mobileQuery.matches);
      setIsSmall(smallQuery.matches);
      setIsMedium(mediumQuery.matches);
    };

    // Add listeners
    mobileQuery.addEventListener("change", handleMediaQueryChange);
    smallQuery.addEventListener("change", handleMediaQueryChange);
    mediumQuery.addEventListener("change", handleMediaQueryChange);

    // Cleanup listeners
    return () => {
      mobileQuery.removeEventListener("change", handleMediaQueryChange);
      smallQuery.removeEventListener("change", handleMediaQueryChange);
      mediumQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;

      setTargetRotation({
        x: x * 0.5,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <Canvas
      frameloop='demand'
      shadows
      dpr={[1, 2]}
      camera={{ position: [20, 1, 5], fov: 25 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <Computers isMobile={isMobile} isSmall={isSmall} isMedium={isMedium} targetRotation={targetRotation} />
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

export default ComputersCanvas;
