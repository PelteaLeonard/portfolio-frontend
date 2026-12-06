import profileImage from "./../../../assets/images/eu1.jpeg";
import {
  Name,
  Title,
  Image,
  Section,
  Paragraph,
  ImageWrapper,
  DetailsContainer,
  ResumeButton,
  TitleWrapper,
  DescriptionContainer,
} from "./styled";

function About() {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/files/cv.docx";
    link.download = "Leonard Peltea CV.docx";
    link.click();
  };

  return (
    <Section id="about">
      <DetailsContainer>
        <TitleWrapper>
          <Title>01.About me</Title>
        </TitleWrapper>
        <DescriptionContainer>
          <Paragraph>Hello, my name is</Paragraph>
          <Name>Leonard Peltea</Name>
          <Paragraph>
            Front-End Developer and 3rd-year Computer Science student at Ovidius
            University of Constanța. I build web apps with React and TypeScript,
            with Node.js on the backend.
          </Paragraph>
          <Paragraph>
            Right now I'm building a scheduling dashboard for a delivery
            company, and for my bachelor's thesis, a browser app that recognises
            Romanian Sign Language from a webcam and turns it into text and
            speech.
          </Paragraph>
          <Paragraph>
            Before tech, I spent 8 years in logistics and manufacturing in the
            UK, which taught me reliability and how to work under pressure.
          </Paragraph>
        </DescriptionContainer>
        <ResumeButton type="button" onClick={handleDownloadResume}>
          Resume
        </ResumeButton>
      </DetailsContainer>
      <ImageWrapper>
        <Image src={profileImage} alt="profile image"></Image>
      </ImageWrapper>
    </Section>
  );
}
export default About;
