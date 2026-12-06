import Card from "./card";
import {
  Diamond,
  CardsContainer,
  LeftCardWrapper,
  Section,
  RightCardWrapper,
  Title,
  TitleWrapper,
  VerticalDivider,
} from "./styles";

function Experience() {
  return (
    <Section id="experience">
      <TitleWrapper>
        <Title>02.Experience</Title>
      </TitleWrapper>
      <CardsContainer>
        <VerticalDivider orientation="vertical" />
        <LeftCardWrapper>
          <Diamond />
          <Card
            title="Freelance Web Developer"
            date={"Oct 2026 - Present"}
            responsibilities={[
              "Building a driver scheduling dashboard for a delivery company: driver availability, evening loading lists, morning route and van assignments.",
              "React + TypeScript frontend and TypeScript backend, tested with Vitest and deployed on Vercel.",
              "Built a repair and maintenance history tracker for the company's vans (React, TypeScript).",
            ]}
            arrow="right"
          />
        </LeftCardWrapper>
        <RightCardWrapper>
          <Diamond />
          <Card
            title="Delivery Driver"
            date={"2020 - 2024"}
            responsibilities={[
              "Delivered 300+ parcels a day across 180 stops with a 100% delivery rate.",
              "Planned optimal routes in real time while following delivery instructions and fuel policies.",
              "Carried out daily vehicle inspections and loaded vans safely for high-volume rounds.",
              "Trained new team members on procedures and best practices.",
            ]}
            arrow="left"
          />
        </RightCardWrapper>
        <LeftCardWrapper>
          <Diamond />
          <Card
            title="Plastic Products Assembly Operator"
            date={"2016 - 2020"}
            responsibilities={[
              "Assembled products using hydraulic machines and other equipment, adjusting settings for precise work.",
              "Performed quality checks on finished products and assigned quality grades.",
              "Trained and mentored five new employees on machinery and procedures.",
            ]}
            arrow="right"
          />
        </LeftCardWrapper>
      </CardsContainer>
    </Section>
  );
}
export default Experience;
