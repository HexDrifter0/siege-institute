import React from 'react';import{createRoot}from'react-dom/client';import App from'./App';import'./styles.css';import'./theme-v3.css';import'./microinteractions.css';import{installGlidePills}from'./glidePills';createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
requestAnimationFrame(()=>installGlidePills());
