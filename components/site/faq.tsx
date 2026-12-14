import { CONTACT_URL } from "@/lib/seo";
import { blogArticles } from "@/lib/research";
import styles from "./faq.module.css";

const homeQuestions = [
  {
    question: "What is Atom Ctrl?",
    answer: [
      "Atom Ctrl is a physical AI research lab. We build models that help robots predict what might happen before they move.",
      "Think of a robot lifting a cup. Will the cup rise with the gripper or stay on the table? We want the robot to use its camera and the position of its gripper to decide whether to lift or adjust its grip first.",
    ],
  },
  {
    question: "What is a World Action Model?",
    answer: ["A World Action Model (WAM) predicts how an action could change a scene. By comparing the likely outcomes of different moves, a robot can choose one that brings it closer to its goal."],
  },
  {
    question: "How does WAM-0.1 learn from a robot’s movements?",
    answer: ["The model takes a camera image, the robot’s state and a proposed action. It predicts a compact description of the next scene, then learns from the difference between that prediction and what the camera recorded."],
  },
  {
    question: "How does a robot plan more than one step ahead?",
    answer: ["Our approach builds on Yann LeCun’s Joint Embedding Predictive Architecture (JEPA). We use two levels of prediction. One looks ahead to a goal, like holding the cup. The other works out the smaller moves, like lining up the gripper and closing it."],
  },
  {
    question: "Is WAM-0.1 running on real robots yet?",
    answer: ["We’re developing WAM-0.1 in simulation. That lets us repeat a task, change one detail and see how the outcome changes. Testing on physical robots is a longer-term goal."],
  },
  {
    question: "What’s in the WAM-0.1 dataset?",
    answer: ["The dataset contains 300,029 transitions from simulated robotics tasks. Each transition connects what the robot saw and did with what happened next."],
    href: "/research/wam-0-1-dataset",
    link: "Explore the dataset",
  },
  {
    question: "What was Project Monarch?",
    answer: ["Project Monarch was our earlier work on how models use memory to reason over time. It led us to study a question we could test directly in robotics. Can a model predict the consequences of a sequence of actions?"],
    href: "/research/monarch",
    link: "Read about Project Monarch",
  },
  {
    question: "Where can I read Atom Ctrl’s research?",
    answer: ["Our research library brings together the WAM-0.1 dataset, technical notes on simulated training data and our earlier work on Project Monarch."],
    href: "/research",
    link: "Browse research",
  },
  {
    question: "How can I get in touch with Atom Ctrl?",
    answer: ["Use our contact form to ask about the research or propose a collaboration. If you’re working on a robotics problem, tell us what you’re trying to teach the robot."],
    href: CONTACT_URL,
    link: "Get in touch",
  },
];

const researchQuestions = [
  {
    question: "What does Atom Ctrl research?",
    answer: ["We study how robots can predict what will happen when they move. Our earlier research explores how AI systems use memory, follow conversations and learn from synthetic data."],
  },
  {
    question: "What’s in the WAM-0.1 robotics dataset?",
    answer: ["WAM-0.1 contains 300,029 transitions from simulated tasks in RoboSuite and RoboCasa. Each example pairs camera views and robot state with an action and its outcome."],
    href: blogArticles["wam-0-1-dataset"].seo.path,
    link: "Explore WAM-0.1",
  },
  {
    question: "How does H-JEPA help robots plan ahead?",
    answer: ["We use H-JEPA to predict change at two time scales. One level looks ahead to a goal, like grasping a cup. The other predicts what happens with each smaller move, like closing the gripper."],
    href: blogArticles["wam-0-1-dataset"].seo.path,
    link: "See how the training examples work",
  },
  {
    question: "How did Project Monarch bring different inputs together?",
    answer: ["Monarch mapped text, images and audio into a shared representation. That gave the model a way to connect what it saw and heard with what it remembered from earlier interactions."],
    href: blogArticles.monarch.seo.path,
    link: "Read about Project Monarch",
  },
  {
    question: "How can voice AI follow a conversation in real time?",
    answer: ["Our interaction system starts interpreting speech while someone is still talking. It updates its understanding as more words arrive, so it can prepare a reply before the speaker finishes."],
    href: blogArticles["interaction-systems"].seo.path,
    link: "Read about interaction systems",
  },
  {
    question: "When does Godel 1.6 use the cloud?",
    answer: ["Godel 1.6 handles routine requests on the device. When a task needs more specialized reasoning, it routes that work to a model in the cloud."],
    href: blogArticles["godel-model"].seo.path,
    link: "Explore the Godel 1.6 architecture",
  },
  {
    question: "How do you create synthetic training data?",
    answer: ["We explored using Llama 3 to turn raw web text into structured examples for smaller language models. The article walks through how we clean and reshape the source material."],
    href: blogArticles["scaling-synthetic-data"].seo.path,
    link: "Read about scaling synthetic data",
  },
];

const aboutQuestions = [
  {
    question: "When did Atom Ctrl start?",
    answer: ["We started in late 2025 as Atom Technologies, a machine learning blog. We were about as stealthy as you can be while posting guides on the internet."],
  },
  {
    question: "Who founded Atom Ctrl?",
    answer: ["Aditya Prasad Panigrahi founded Atom Ctrl. He’s 18, grew up in Jypore, Odisha, India, and has been building things since he was five. He’s currently studying for a Bachelor of Engineering in the Internet of Things (IoT) in Vijayawada."],
  },
  {
    question: "How did a blog turn into a robotics lab?",
    answer: ["The early guides grew into experiments with AI agents, language models and synthetic data. Project Monarch explored how a model could use past experience. That led to a question we could test with a robot. Could it use what it learned from one move to predict the outcome of the next?"],
    href: blogArticles.monarch.seo.path,
    link: "Read about Project Monarch",
  },
  {
    question: "Who else has helped shape Atom Ctrl?",
    answer: ["Anjali Panigrahi, the founder’s sister, has been an adviser since the beginning. Supriya Nayak co-designed this website and helped review each version."],
  },
  {
    question: "What is Atom Ctrl working on now?",
    answer: ["We’re developing WAM-0.1, a World Action Model. We test it in simulation by asking it to predict what a robot’s move will change, then comparing that prediction with what happens."],
    href: blogArticles["wam-0-1-dataset"].seo.path,
    link: "Explore the WAM-0.1 dataset",
  },
  {
    question: "Why build robots for homes?",
    answer: ["Because even a familiar chore changes from day to day. A robot clearing the table might find a cup half full of tea or a phone under a napkin. We want to build robots that can notice those details and adjust their plans."],
  },
];

const deicidaQuestions = [
  {
    question: "What is Initiative Deicida?",
    answer: [
      "Initiative Deicida is Atom Ctrl’s long-term robotics research project. We’re asking whether a machine could learn to reason about the physical world beyond the limits of human experience.",
      "Our first test is deliberately small. Could a robot learn from a failed grasp, rehearse different approaches in its world model and then pick up a cup it’s never seen before?",
    ],
  },
  {
    question: "What does Deicida mean?",
    answer: ["Deicida is a Spanish word for someone who kills a god. We chose it to express a question behind the project. Could a machine grow more capable than the people who created it?"],
  },
  {
    question: "How would a Deicida robot map a home?",
    answer: ["We’d combine camera images with distance measurements from LiDAR. As the robot moves, it would estimate its position and update a 3D map of the rooms around it. The aim is to build and keep that map on the robot itself."],
  },
  {
    question: "What is GoSim, and how would it use 3D Gaussian splatting?",
    answer: ["GoSim is our working name for the system that would reconstruct a scene from sensor data. Gaussian splatting represents a scene with many overlapping, translucent shapes. We want to organize them at different scales so a robot can work with the layout of a kitchen or zoom in on the gap behind a cup handle."],
  },
  {
    question: "How does WAM-0.1 fit into Deicida?",
    answer: ["A map can tell a robot where a cup is. A World Action Model predicts what might happen if the robot nudges it. WAM-0.1 is our work on that prediction problem in simulation, one part of the broader Deicida project."],
    href: blogArticles["wam-0-1-dataset"].seo.path,
    link: "Explore the WAM-0.1 dataset",
  },
  {
    question: "How could a hierarchical JEPA help a robot plan?",
    answer: ["A Joint Embedding Predictive Architecture (JEPA) learns to predict a compact description of what it observes. We’re exploring a hierarchy with two timescales. One level looks ahead to a goal, like a cup resting in the sink. The other works out the shorter movements needed to get there and adjusts if the cup slips."],
  },
  {
    question: "What does it mean for a robot to dream?",
    answer: ["It’s our shorthand for rehearsing possible actions while idle. A robot could revisit a failed grasp and imagine what might have happened with a different grip. The model could also repeat its own mistakes, so we’d test whether that practice actually helps on unfamiliar objects."],
  },
  {
    question: "Is there a Deicida robot I can use today?",
    answer: ["No. We’re studying parts of the problem in simulation. We haven’t demonstrated the complete system on a physical robot, and there’s no release date."],
    href: "/research",
    link: "Read our research",
  },
];

const questionsByPage = {
  home: homeQuestions,
  research: researchQuestions,
  about: aboutQuestions,
  deicida: deicidaQuestions,
};

export function Faq({ page }: { page: keyof typeof questionsByPage }) {
  const questions = questionsByPage[page];
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer.join(" ") },
    })),
  };

  return (
    <section id="faq" className={styles.faq} aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently asked questions</h2>
      <div className={styles.questions}>
        {questions.map(({ question, answer, href, link }, index) => (
          <details name="home-faq" key={question} open={index === 0}>
            <summary>{question}</summary>
            {answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {href && <a href={href}>{link}<span className="link-arrow" aria-hidden="true"> ↗</span></a>}
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }} />
    </section>
  );
}
