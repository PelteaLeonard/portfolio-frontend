import { BiLogoCss3, BiLogoHtml5, BiLogoJavascript, BiLogoRedux } from "react-icons/bi";
import Card from "./card";
import calculatorImage from "./../../../assets/images/calculator.png";
import quizImage from "./../../../assets/images/guess-the-capital.png";
import project3Image from "./../../../assets/images/project 3.png";
import onlineImage from "./../../../assets/images/online-store.png";
import { CardsContainer, Section, Title, TitleWrapper } from "./styles";
import { FaReact } from "react-icons/fa";

function Projects() {
  return (
    <Section id="projects">
      <TitleWrapper>
        <Title>03.Projects</Title>
      </TitleWrapper>
      <CardsContainer>
        <Card
          projectImage={onlineImage}
          projectName="Online Bookstore"
          gitHubUrl="https://github.com/PelteaLeonard/online-store-frontend"
          liveSite="https://online-store-frontend-one.vercel.app/"
          icons={[
            { title: "Javascript", icon: <BiLogoJavascript /> },
            { title: "React", icon: <FaReact /> },
            { title: "Redux", icon: <BiLogoRedux /> },
          ]}
        />
        <Card
          projectName="Calculator"
          projectImage={calculatorImage}
          gitHubUrl="https://github.com/PelteaLeonard/Calculator"
          liveSite="https://calculator-sigma-blue.vercel.app/"
          icons={[
            { title: "Javascript", icon: <BiLogoJavascript /> },
            { title: "React", icon: <FaReact /> },
          ]}
        />
        <Card
          projectImage={quizImage}
          projectName="Guess the Capital Quiz"
          gitHubUrl="https://github.com/PelteaLeonard/Quiz-Game"
          liveSite="https://peltealeonard.github.io/Quiz-Game-master/"
          icons={[
            { title: "Javascript", icon: <BiLogoJavascript /> },
            { title: "CSS", icon: <BiLogoCss3 /> },
            { title: "HTML5", icon: <BiLogoHtml5 /> },
          ]}
        />
        <Card
          projectImage={project3Image}
          projectName="Sneaker Product Page"
          gitHubUrl="https://github.com/PelteaLeonard/Project3"
          liveSite="https://peltealeonard.github.io/Project3/"
          icons={[
            { title: "Javascript", icon: <BiLogoJavascript /> },
            { title: "CSS", icon: <BiLogoCss3 /> },
            { title: "HTML5", icon: <BiLogoHtml5 /> },
          ]}
        />
      </CardsContainer>
    </Section>
  );
}
export default Projects;
