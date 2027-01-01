/**
 * Engineering chapters and external code implementation links.
 * Add new entries here and set `url` to redirect to your repo, gist, or article.
 */
export const CHAPTER_CATEGORIES = [
  'All',
  'Core Java',
  'Spring',
  'Spring Boot',
  'Kafka + Spring Boot',
  'Design Patterns',
  'System Design',
  'DevOps',
];

export const CHAPTERS = [
  {
    id: 'core-java-concurrency',
    category: 'Core Java',
    title: 'Multithreading, Streams & JVM Internals',
    summary:
      'Hands-on notes and code covering ExecutorService, CompletableFuture, Stream API pipelines, and memory/GC fundamentals.',
    url: null,
  },
  {
    id: 'spring-core-mvc',
    category: 'Spring',
    title: 'IoC Container, AOP & Spring MVC Architecture',
    summary:
      'Deep dives into bean lifecycles, dependency injection patterns, transaction propagation, and request-dispatch flows.',
    url: null,
  },
  {
    id: 'spring-boot-production',
    category: 'Spring Boot',
    title: 'REST Contracts, Security & Actuator Patterns',
    summary:
      'Production-ready implementations for DTO validation, centralized exception handling, Spring Security filters, and health probes.',
    url: null,
  },
  {
    id: 'kafka-spring-boot',
    category: 'Kafka + Spring Boot',
    title: 'Event-Driven Producers, Consumers & DLQ',
    summary:
      'Idempotent Kafka consumer patterns, topic partitioning, retry/dead-letter queues, and reliable event synchronization.',
    url: null,
  },
  {
    id: 'java-design-patterns',
    category: 'Design Patterns',
    title: 'Creational, Structural & Behavioral Patterns',
    summary:
      'Practical Java implementations of Strategy, Factory, Builder, Observer, and Template patterns applied in Spring Boot services.',
    url: null,
  },
  {
    id: 'backend-system-design',
    category: 'System Design',
    title: 'Caching, Rate Limiting & Distributed Workflows',
    summary:
      'Architecture blueprints for high-concurrency APIs, Redis caching strategies, idempotency keys, and resilient service flows.',
    url: null,
  },
  {
    id: 'devops-containers-cicd',
    category: 'DevOps',
    title: 'Docker, OpenShift, Helm & CI/CD Pipelines',
    summary:
      'Containerizing Spring Boot services, managing Kubernetes ConfigMaps & Helm charts, and automating Jenkins release pipelines.',
    url: null,
  },
];
