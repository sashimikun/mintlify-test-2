import React from 'react';
import Layout from './components/Layout/Layout';
import JournalBook from './components/Journal/JournalBook';
import './index.css';

const App: React.FC = () => {
  return (
    <Layout>
      <JournalBook />
    </Layout>
  );
}

export default App;
