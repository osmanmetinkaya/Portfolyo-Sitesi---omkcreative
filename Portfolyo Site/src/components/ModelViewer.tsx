import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, MeshWobbleMaterial } from '@react-three/drei';

interface ModelViewerProps {
  url?: string;
  format?: string;
}

export default function ModelViewer({ url, format }: ModelViewerProps) {
  /*
   * ==========================================
   * DOSYA YÜKLEYİCİLERİ NASIL AKTİFE ALINIR?
   * ==========================================
   * Kendi .stl veya .obj uzantılı 3D materyallerinizi "public/models" gibi bir klasör oluşturup içine atın.
   * Sonrasında aşağıdaki kullanımı uygulayın:
   * 
   * import { useLoader } from '@react-three/fiber';
   * import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';
   * import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
   * // EĞER FBX YÜKLENECEKSE: import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader';
   * 
   * function LoadMyModel() {
   *   // Modelin path adresi propstan gelir. Örn: <ModelViewer url="/models/ev_tasarimi.stl" format="stl" />
   *   const geom = useLoader(STLLoader, url); 
   *   return (
   *     <mesh geometry={geom}>
   *       <meshStandardMaterial color="#ffffff" metalness={0.5} roughness={0.1} />
   *     </mesh>
   *   )
   * }
   * 
   * // Ardından <Stage> içerisindeki placeholder <mesh>'i silip <LoadMyModel /> ekleyin.
  */

  return (
    <div className="absolute inset-0 cursor-move">
      {/* 
        3D Canvas Motoru. shadows ve camera kısımları genel ortam derinliğini ifade eder.
      */}
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 45 }}>
        
        {/* Ortam rengi: CSS arka planımızın görülmesi için transparan bırakıldı. Işıklar nesneye etki edecek. */}
        <color attach="background" args={['transparent']} />
        
        {/* 
          Stage: Objelerin otomatik olarak ışık almasını ve tam merkezde (autoCenter) durmasını sağlar
        */}
        <Stage adjustCamera preset="portrait" intensity={0.5} environment="city">
            {/* ŞİMDİLİK KULLANILAN PLACEHOLDER(TEST) OBJESİ (Wobbly Metalik Küre) */}
            <mesh scale={2} castShadow receiveShadow>
              <icosahedronGeometry args={[1, 1]} />
              <MeshWobbleMaterial 
                factor={0.5} 
                speed={2} 
                color="#f0ffc2" 
                roughness={0.1}
                metalness={0.8}
                wireframe={true}
              />
            </mesh>
            <mesh scale={1.8} castShadow receiveShadow>
               <icosahedronGeometry args={[1, 2]} />
               <meshStandardMaterial 
                  color="#28396c" 
                  roughness={0} 
                  metalness={1}
               />
            </mesh>
        </Stage>
        
        {/* 
           OrbitControls: Mouse ile objenin etrafında dönülmesini sağlayan yerel kamera yetkisi.
           enablePan: sağ tık ile çekmeyi iptal eder. Zoom ile birlikte daha stabil ve temiz bir deneyim sunulur.
        */}
        <OrbitControls 
          makeDefault 
          autoRotate 
          autoRotateSpeed={1.5} 
          enablePan={false} 
          maxPolarAngle={Math.PI / 1.5} 
          minPolarAngle={Math.PI / 4} 
          enableZoom={true} 
        />
      </Canvas>
    </div>
  );
}
