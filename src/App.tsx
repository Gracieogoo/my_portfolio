/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectGrid from './components/ProjectGrid';
import Bio from './components/Bio';
import SkillsGrid from './components/SkillsGrid';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProjectGrid />
      <Bio />
      <SkillsGrid />
      <Contact />
      <Footer />
    </main>
  );
}

