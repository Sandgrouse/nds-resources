import { Route, Routes } from 'react-router-dom';
import { GalleryHome } from './site/GalleryHome';
import { NotFound } from './site/NotFound';
import { PatternsPage } from './site/PatternsPage';
import { ServiceStubPage } from './site/ServiceStubPage';
import { TemplateFrame } from './site/TemplateFrame';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<GalleryHome />} />
      <Route path="/patterns" element={<PatternsPage />} />
      <Route path="/templates/:slug" element={<TemplateFrame />} />
      <Route path="/templates/:slug/service/:task" element={<ServiceStubPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
