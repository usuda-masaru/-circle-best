import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Torus, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface Location {
  id: number;
  title: string;
  description: string;
  address: string;
  access: string;
  facility: string;
  color: string;
  website: string;
  mapUrl: string;
}

const LocationsContainer = styled.section`
  min-height: 100vh;
  padding: 5rem 2rem;
  background: linear-gradient(180deg, #e6f2ff 0%, #f8f9fa 100%);
  position: relative;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2.5rem, 5vw, 4rem);
  text-align: center;
  margin-bottom: 4rem;
  background: linear-gradient(135deg, #45b7d1 0%, #96ceb4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const LocationsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5rem;
`;

const LocationItem = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
  
  &:nth-child(even) {
    direction: rtl;
    
    > * {
      direction: ltr;
    }
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    &:nth-child(even) {
      direction: ltr;
    }
  }
`;

const LocationContent = styled.div`
  padding: 2rem;
`;

const LocationTitle = styled.h3`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #333333;
`;

const LocationDescription = styled.p`
  color: #666666;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-size: 1.1rem;
`;

const LocationDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 1.5rem;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  color: #45b7d1;
  font-weight: 500;
`;

const LocationActions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ActionButton = styled.a`
  padding: 0.8rem 1.5rem;
  background: linear-gradient(135deg, #45b7d1 0%, #96ceb4 100%);
  color: white;
  border-radius: 25px;
  font-weight: 500;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(69, 183, 209, 0.3);
  }
`;

const CanvasWrapper = styled(motion.div)`
  width: 100%;
  height: 400px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const MapWrapper = styled.div`
  width: 100%;
  height: 300px;
  border-radius: 15px;
  overflow: hidden;
  margin-top: 1.5rem;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  
  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
`;

function AnimatedTorus({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Torus ref={meshRef} args={[1, 0.4, 16, 100]}>
      <MeshDistortMaterial
        color={color}
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Torus>
  );
}

const locations = [
  {
    id: 1,
    title: '戸塚スポーツセンター',
    description: 'バレーボールの主な活動場所です。広い体育館で思いっきり体を動かしましょう。更衣室・シャワー完備で、活動後もスッキリ！',
    address: '〒244-0816 横浜市戸塚区上倉田町477',
    access: 'JR戸塚駅東口より徒歩5分',
    facility: '体育館、更衣室、シャワー室',
    color: '#45b7d1',
    website: 'https://www.tospo.net/',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3251.1689!2d139.5339!3d35.3849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60185d2e6cfe1715%3A0x5c9a946ba89e3a9!2z5oi45aGa44K544Od44O844OE44K744Oz44K_44O8!5e0!3m2!1sja!2sjp!4v1680000000000!5m2!1sja!2sjp',
  },
  {
    id: 2,
    title: '彩湖・道満グリーンパーク',
    description: 'BBQやアウトドアイベントの開催地。広大な自然の中で、美味しい料理と楽しい会話を楽しめます。湖畔の景色も最高です！',
    address: '〒335-0031 埼玉県戸田市美女木8-15-4',
    access: 'JR武蔵浦和駅よりバス15分',
    facility: 'BBQ場、駐車場、売店',
    color: '#96ceb4',
    website: 'https://www.toda-kousha.com/park/saikodoman/bbq/',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3233.8971!2d139.6566!3d35.8669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018edf0e3e2d7db%3A0x4f0e7c3e9f1e0e3e!2z5b2p5rmW44O76YGT5rqA44Kw44Oq44O844Oz44OR44O844Kv!5e0!3m2!1sja!2sjp!4v1680000000000!5m2!1sja!2sjp',
  },
  {
    id: 3,
    title: 'ラウンドワン横浜戸塚店',
    description: 'ゲーム大会やレクリエーション活動の会場。ボウリング、カラオケ、アーケードゲームなど、天候に左右されず楽しめます！',
    address: '〒245-0064 横浜市戸塚区影取町1759-5',
    access: 'JR戸塚駅より無料シャトルバス',
    facility: 'ボウリング、カラオケ、ゲームセンター',
    color: '#feca57',
    website: 'https://www.round1.co.jp/shop/tenpo/kanagawa-totsuka.html',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3252.4581!2d139.5201!3d35.3938!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60185d8f2b7b0d2f%3A0x5a8e6d0c0f0f0f0f!2z44Op44Km44Oz44OJ44Ov44Oz5qiq5rWc5oi45aGa5bqX!5e0!3m2!1sja!2sjp!4v1680000000000!5m2!1sja!2sjp',
  },
];

function Locations() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [100, -100]
  );

  return (
    <LocationsContainer ref={containerRef}>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          活動場所
        </SectionTitle>

        <LocationsWrapper>
          {locations.map((location, index) => {
            return (
              <LocationItem
                key={location.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <LocationContent>
                  <LocationTitle>{location.title}</LocationTitle>
                  <LocationDescription>{location.description}</LocationDescription>
                  <LocationDetails>
                    <DetailItem>
                      <span>📍</span>
                      <span>{location.address}</span>
                    </DetailItem>
                    <DetailItem>
                      <span>🚃</span>
                      <span>{location.access}</span>
                    </DetailItem>
                    <DetailItem>
                      <span>🏢</span>
                      <span>{location.facility}</span>
                    </DetailItem>
                  </LocationDetails>
                  <LocationActions>
                    <ActionButton href={location.website} target="_blank" rel="noopener noreferrer">
                      <span>🌐</span>
                      <span>公式サイト</span>
                    </ActionButton>
                    <ActionButton 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <span>🗺️</span>
                      <span>地図で見る</span>
                    </ActionButton>
                  </LocationActions>
                  <MapWrapper>
                    <iframe
                      src={location.mapUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </MapWrapper>
                </LocationContent>

                <CanvasWrapper style={{ y }}>
                  <Canvas camera={{ position: [0, 0, 5] }}>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color={location.color} />
                    <AnimatedTorus color={location.color} />
                  </Canvas>
                </CanvasWrapper>
              </LocationItem>
            );
          })}
        </LocationsWrapper>
      </Container>
    </LocationsContainer>
  );
}

export default Locations;