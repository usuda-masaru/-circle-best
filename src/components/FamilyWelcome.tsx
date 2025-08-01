import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FamilyWelcomeContainer = styled.section`
  padding: 5rem 2rem;
  background: linear-gradient(180deg, #fff7e6 0%, #f0f8ff 100%);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
`;

const SectionTitle = styled(motion.h2)`
  font-size: clamp(2.5rem, 5vw, 4rem);
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const WelcomeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin-top: 3rem;
`;

const WelcomeCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.8);
  border-radius: 25px;
  padding: 2.5rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 2px solid rgba(255, 154, 158, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    border-color: rgba(255, 154, 158, 0.4);
  }
`;

const IconWrapper = styled.div`
  font-size: 4rem;
  margin-bottom: 1.5rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
`;

const CardTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #333333;
`;

const CardDescription = styled.p`
  color: #666666;
  line-height: 1.6;
  font-size: 1.1rem;
`;

const FamilyMessage = styled(motion.div)`
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
  border-radius: 20px;
  padding: 3rem;
  margin: 4rem 0;
  color: white;
  text-align: center;
`;

const MessageTitle = styled.h3`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
`;

const MessageText = styled.p`
  font-size: 1.4rem;
  line-height: 1.8;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;

const familyFeatures = [
  {
    id: 1,
    icon: '👶',
    title: 'お子様連れOK',
    description: '小さなお子様連れでも安心してご参加いただけます。みんなでお子様を見守ります！',
  },
  {
    id: 2,
    icon: '🏡',
    title: 'ファミリー向け活動',
    description: 'BBQやピクニックなど、家族全員で楽しめる活動を多数企画しています。',
  },
  {
    id: 3,
    icon: '🤝',
    title: '子育て仲間',
    description: '同じ境遇の仲間と出会え、子育ての情報交換や相談もできる温かいコミュニティです。',
  },
  {
    id: 4,
    icon: '⏰',
    title: 'フレキシブル参加',
    description: 'お子様の都合に合わせて参加OK。無理のないペースで楽しめます。',
  },
];

function FamilyWelcome() {
  return (
    <FamilyWelcomeContainer>
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          子持ち大歓迎！ 👨‍👩‍👧‍👦
        </SectionTitle>

        <FamilyMessage
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <MessageTitle>家族みんなで楽しめるサークルです！</MessageTitle>
          <MessageText>
            Circle Bestは子育て中のパパ・ママを全力で応援します。<br />
            お子様と一緒に参加できる活動から、たまには大人だけの時間まで、<br />
            家族のライフスタイルに寄り添った楽しい時間を提供します。
          </MessageText>
        </FamilyMessage>

        <WelcomeGrid>
          {familyFeatures.map((feature, index) => (
            <WelcomeCard
              key={feature.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <IconWrapper>{feature.icon}</IconWrapper>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </WelcomeCard>
          ))}
        </WelcomeGrid>
      </Container>
    </FamilyWelcomeContainer>
  );
}

export default FamilyWelcome;