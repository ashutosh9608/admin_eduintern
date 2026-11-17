// src/constants/topics.ts

export const TOPICS = [
  "Web Development",
  "AI in Healthcare",
  "Cyber Security",
  "Digital Literacy",
  "Graphics and Content Creation",
  "Anthropology",
  "Population Studies",
  "Community Development",
  "Politics and Governance",
  "Teacher Training",
  "Financial Literacy",
  "Skill and Personality Development",
  "Entrepreneurship",
  "Healthcare",
  "Tourism",
  "Agriculture",
  "Ecosystem and Environment",
  "Disaster Management",
] as const;

export type Topic = typeof TOPICS[number];

