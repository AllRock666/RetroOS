import React from 'react';

const rants = [
  {
    date: '2026-07-17',
    title: 'AI and Craft',
    content: `AI didn't kill programming.\n\nIt killed mediocre programming.\n\nKnowing syntax isn't valuable anymore.\n\nUnderstanding systems is.\n\nPeople who rely on AI to write code without understanding it are building castles on sand.\n\nUse AI.\n\nDon't become AI.`
  },
  {
    date: '2026-07-17',
    title: 'Framework Fatigue',
    content: `Everyone wants to learn another framework.\n\nVery few want to understand TCP.\n\nOr memory.\n\nOr filesystems.\n\nOr compilers.\n\nGood software isn't made by collecting frameworks.\n\nIt's made by understanding computers.`
  },
  {
    date: '2026-07-17',
    title: 'Why I Like Old Software',
    content: `Old software respected your attention.\n\nNothing moved.\n\nNothing autoplayed.\n\nNo infinite scroll.\n\nNo notifications every thirty seconds.\n\nComputers used to wait for humans.\n\nNow humans wait for computers.`
  },
  {
    date: '2026-07-17',
    title: 'The Portfolio',
    content: `This portfolio isn't nostalgic because Windows 98 looked cool.\n\nIt's nostalgic because software used to have personality.\n\nModern websites all look the same.\n\nOperating systems felt alive.`
  },
  {
    date: '2026-07-17',
    title: 'On Reading',
    content: `Books change how you think.\n\nDocumentation changes what you know.\n\nBoth are necessary.`
  }
];

const Rants: React.FC = () => {
  return (
    <div style={{ padding: '15px', fontFamily: 'var(--font-sans)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#000', borderBottom: '2px solid #808080', paddingBottom: '10px' }}>
        RANTS_AND_RAMBLINGS
      </h2>
      
      <p style={{ textAlign: 'center', marginBottom: '30px', fontStyle: 'italic' }}>
        WARNING: The opinions expressed below are unfiltered thoughts, philosophical musings, and random brain dumps. 
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {rants.map((rant, i) => (
          <div key={i} className="win98-sunken" style={{
            padding: '15px',
            position: 'relative',
            backgroundColor: '#ffffff'
          }}>
            <div style={{
              position: 'absolute',
              top: '-10px',
              left: '10px',
              backgroundColor: '#c0c0c0',
              padding: '0 5px',
              color: '#000',
              fontWeight: 'bold',
              fontSize: '12px',
              border: '1px solid #808080'
            }}>
              [{rant.date}]
            </div>
            <h3 style={{ margin: '10px 0', color: '#000' }}>{rant.title}</h3>
            <p style={{ lineHeight: '1.4', color: '#000' }}>
              {rant.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rants;
