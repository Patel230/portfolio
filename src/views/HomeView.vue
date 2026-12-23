<template>
  <div class="home">
    <HeroSection />
    <ProjectsSection />
    <AboutSection />
    <ExperienceSection />
    <SkillsSection />
    <GallerySection />
    <PromoBannersSection />
    <OpenSourceSection />
    <GitHubSection />
    <PortfolioStackSection />
    <ContactSection />
  </div>
</template>

<script setup>
import {
  HeroSection,
  AboutSection,
  ExperienceSection,
  SkillsSection,
  ProjectsSection,
  PromoBannersSection,
  GallerySection,
  OpenSourceSection,
  GitHubSection,
  PortfolioStackSection,
  ContactSection
} from '@/sections'
</script>

<style scoped>
.home {
  min-height: 100vh;
  position: relative;
}
</style>
