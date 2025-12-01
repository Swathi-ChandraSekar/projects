function Maain() {
  return (
    <div className="card shadow-sm p-3">
      <section id="about" className="mb-4">
        <h3>About Me</h3>
        <p>I am a passionate developer who loves creating modern web apps.</p>
      </section>

      <section id="skills" className="mb-4">
        <h3>Skills</h3>
        <ul className="list-group">
          <li className="list-group-item">React.js</li>
          <li className="list-group-item">JavaScript</li>
          <li className="list-group-item">Python</li>
          <li className="list-group-item">C++</li>
          <li className="list-group-item">HTML</li>
          <li className="list-group-item">CSS</li>
        </ul>
      </section>

      <section id="projects" className="mb-4">
        <h3>Projects</h3>
        <div className="list-group">
          <a href="#" className="list-group-item list-group-item-action">Canteen Pre-order System</a>
          <a href="#" className="list-group-item list-group-item-action">Student Repository</a>
          <a href="#" className="list-group-item list-group-item-action">Portfolio Website</a>
        </div>
      </section>

      <section id="contact">
        <h3>Contact</h3>
        <p>Email: <a href="mailto:example3yrIT@gmail.com">example3yrIT@gmail.com</a></p>
      </section>
    </div>
  );
}
export default Maain;
