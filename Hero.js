import React from "react";
import styled from "styled-components";
import { colors } from "../styles";

const HeroSection = styled.section`
  min-height: 600px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  color: ${colors.white};
  text-align: center;
  overflow: hidden;
  background: ${colors.grayDark};
`;

const VideoBg = styled.video`
  position: absolute;
  width: 100vw;
  min-width: 100%;
  height: 100%;
  object-fit: cover;
  left: 0; top: 0;
  z-index: 0;
  opacity: 0.7;
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(26,57,85,0.5);
  z-index: 1;
`;

const HeroContent = styled.div`
  z-index: 2;
  position: relative;
`;

const Title = styled.h1`
  font-size: 2.7rem;
  font-weight: 700;
`;

const SubTitle = styled.h2`
  font-size: 1.2rem;
  margin-bottom: 2rem;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
`;

const Button = styled.a`
  background: ${colors.blueLight};
  color: ${colors.white};
  border-radius: 12px;
  padding: 14px 32px;
  font-size: 1rem;
  margin-top: .5rem;
  font-weight: 600;
  text-decoration: none;
  transition: background .2s;
  &:hover { background:${colors.white}; color:${colors.blue}; }
`;

export default function Hero() {
  return (
    <HeroSection id="inicio">
      <VideoBg autoPlay loop muted playsInline>
        <source src="/videos/rodovia_drone.mp4" type="video/mp4" />
      </VideoBg>
      <Overlay />
      <HeroContent>
        <Title>L2E Tecnologia Rodoviária – Estudos de tráfego com precisão e inovação</Title>
        <SubTitle>11 anos de experiência. Monitoramento, análise e relatórios técnicos em tempo real.</SubTitle>
        <ButtonRow>
          <Button href="#portfolio">Ver Portfólio</Button>
          <Button href="#contato">Fale Conosco</Button>
        </ButtonRow>
      </HeroContent>
    </HeroSection>
  );
}
