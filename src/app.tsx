import * as React from 'react';
import { createRoot } from 'react-dom/client';

const App = () => {
  return (
    <div>
      <h1>Hello from React in Electron!</h1>
      <p>This is a basic Electron Forge React application example.</p>
      <p>Developing by Sivaprakash Raman</p>
    </div>
  );
};

const root = createRoot(document.body);
root.render(<App />);
