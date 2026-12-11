import { useEffect, useState } from 'react';
import CessationWorkspace from './CessationWorkspace';
import LandingPage from './LandingPage';
import { loadIncludeSip3, saveIncludeSip3 } from './cessationStorage';

function isWorkspaceHash() {
  return window.location.hash === '#borang';
}

export default function App() {
  const [workspaceOpen, setWorkspaceOpen] = useState(isWorkspaceHash);
  const [includeSip3, setIncludeSip3] = useState(loadIncludeSip3);

  useEffect(() => {
    const syncRoute = () => setWorkspaceOpen(isWorkspaceHash());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const updateIncludeSip3 = (include: boolean) => {
    saveIncludeSip3(include);
    setIncludeSip3(include);
  };

  if (workspaceOpen) {
    return (
      <CessationWorkspace
        includeSip3={includeSip3}
        onIncludeSip3Change={updateIncludeSip3}
        onNavigateHome={() => {
          window.location.hash = '';
          setWorkspaceOpen(false);
        }}
      />
    );
  }

  return (
    <LandingPage
      includeSip3={includeSip3}
      onIncludeSip3Change={updateIncludeSip3}
      onStart={() => {
        window.location.hash = 'borang';
        setWorkspaceOpen(true);
      }}
    />
  );
}
