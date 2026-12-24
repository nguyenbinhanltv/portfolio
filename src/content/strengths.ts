/** What I am good at, and the part of a project that shows it. The page about me begins with these. */
import { nameOf } from "../app/scene";

type Strength = [name: string, page: string, step: string];
export const strengths: Strength[] = [
  ["CQRS", "work/warranty/", "Writes and reads, apart"],
  ["Message queues", "work/pinbus/", "Background jobs on RabbitMQ"],
  ["Distributed locks", "work/dashcam/", "A lock on every slot"],
  ["MQTT", "work/pinbus/", "Cabinets that report in"],
  ["Kubernetes", "work/dashcam/", "Kubernetes without a cloud provider"],
  ["GitOps", "work/warranty/", "Delivered through GitOps"],
  ["NestJS", "work/dashcam/", "Two backends, side by side"],
  ["Spring Boot", "work/vitachain/", "A conventional core"],
  ["three.js", "lab/aaa-studio/", "One shared stage"],
  ["MCP", "lab/pixel-kiln/", "Agents make, people decide"],
];
export const proofOf = ([, page, step]: Strength) => `${page}#${nameOf(step)}`;
