import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

interface Activity {
  id: number;
  title: string;
  description: string;
  schedule: string;
  color: string;
  image: string;
}

const ActivitiesContainer = styled.section`
  min-height: 100vh;
  padding: 5rem 2rem;
  background: linear-gradient(180deg, #f0f8ff 0%, #e6f2ff 100%);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2.5rem, 5vw, 4rem);
  text-align: center;
  margin-bottom: 4rem;
  background: linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const ActivitiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 3rem;
  padding: 2rem 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ActivityCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 2rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);

  &:hover {
    background: rgba(255, 255, 255, 1);
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 200px;
  margin-bottom: 1.5rem;
  border-radius: 15px;
  overflow: hidden;
  position: relative;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover img {
    transform: scale(1.05);
  }
`;

const ActivityTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #333333;
`;

const ActivityDescription = styled.p`
  color: #666666;
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const ActivitySchedule = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #4ecdc4;
  font-weight: 500;
`;


const activities = [
  {
    id: 1,
    title: 'バレーボール 🏐',
    description: '初心者から経験者まで楽しめるバレーボール活動。お子様は見学できます。体育館で週末に開催しています。',
    schedule: '毎週土曜日 14:00-17:00 👶👧👦',
    color: '#ff6b6b',
    image: '/1.png',
  },
  {
    id: 2,
    title: 'バーベキュー 🍖',
    description: '季節ごとに開催するファミリーBBQイベント。お子様も一緒に楽しめるアウトドア活動です。家族で美味しい時間を過ごしましょう！',
    schedule: '月1回（土日祝）👨‍👩‍👧‍👦',
    color: '#4ecdc4',
    image: '/2.png',
  },
  {
    id: 3,
    title: 'ゲーム大会 🎳',
    description: 'ボウリング、カラオケ、アーケードゲームで盛り上がる室内イベント。お子様も遊べるゲームやキッズスペースもあります！',
    schedule: '月2回（平日夜/週末）🎮👶',
    color: '#feca57',
    image: '/3.png',
  },
];

function Activities() {
  return (
    <ActivitiesContainer>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          活動内容 - ファミリー参加OK! 👨‍👩‍👧‍👦
        </SectionTitle>
        
        <ActivitiesGrid>
          {activities.map((activity, index) => (
            <ActivityCard
              key={activity.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <ImageWrapper>
                <img 
                  src={activity.image} 
                  alt={activity.title}
                  loading="lazy"
                />
              </ImageWrapper>
              
              <ActivityTitle>{activity.title}</ActivityTitle>
              <ActivityDescription>{activity.description}</ActivityDescription>
              <ActivitySchedule>
                <span>📅</span>
                <span>{activity.schedule}</span>
              </ActivitySchedule>
            </ActivityCard>
          ))}
        </ActivitiesGrid>
      </Container>
    </ActivitiesContainer>
  );
}

export default Activities;