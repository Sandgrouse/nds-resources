import { Route, Routes } from 'react-router-dom';
import { GalleryHome } from './site/GalleryHome';
import { NotFound } from './site/NotFound';
import { PatternsPage } from './site/PatternsPage';
import { ResourcesPage } from './site/ResourcesPage';
import { ServiceStubPage } from './site/ServiceStubPage';
import { SkillDetailPage } from './site/SkillDetailPage';
import { SkillsPage } from './site/SkillsPage';
import { TemplateFrame } from './site/TemplateFrame';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<GalleryHome />} />
      <Route path="/patterns" element={<PatternsPage />} />
      <Route path="/skills" element={<SkillsPage />} />
      <Route path="/skills/:slug" element={<SkillDetailPage />} />
      <Route path="/resources" element={<ResourcesPage />} />
      <Route path="/templates/:slug" element={<TemplateFrame />} />
      <Route path="/templates/:slug/service/:task" element={<ServiceStubPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
