import React, { useState, useEffect } from 'react';

const Home: React.FC = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  
  useEffect(() => {
    const int = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(int);
  }, []);

  const quotes = [
    "I'm not a hacker, I'm just looking around.",
    "There is no place like 127.0.0.1",
    "Have you tried turning it off and on again?",
    "640K ought to be enough for anybody."
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div style={{ padding: '10px' }}>
      <pre style={{ color: '#000080' }}>
{`
██╗███╗   ██╗██╗████████╗
██║████╗  ██║██║╚══██╔══╝
██║██╔██╗ ██║██║   ██║   
██║██║╚██╗██║██║   ██║   
██║██║ ╚████║██║   ██║   
╚═╝╚═╝  ╚═══╝╚═╝   ╚═╝   
`}
      </pre>
      <br/>
      <p>Welcome, traveler.</p>
      <p>You have entered my tiny corner of the internet.</p>
      <br />
      <h3>Current Status</h3>
      <ul>
        <li>Building things</li>
        <li>Probably debugging something</li>
        <li>Drinking coffee</li>
        <li>Learning something new</li>
      </ul>
      <br />
      <hr style={{ borderColor: '#808080', opacity: 0.3 }} />
      <br />
      <p><b>System Uptime:</b> {Math.floor(performance.now() / 60000)} mins</p>
      <p><b>Local Time:</b> {time}</p>
      <p><b>Last Updated:</b> 1999-12-31</p>
      <br />
      <p><i>"{randomQuote}"</i><span className="blinking-cursor"></span></p>
    </div>
  );
};

export default Home;
