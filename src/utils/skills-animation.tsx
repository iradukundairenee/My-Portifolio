const skills = [
  'JavaScript', 'HTML5', 'CSS3', 'Git', 'GitHub', 'SASS', 'Python3',
  'React.js', 'Redux', 'Nest.js', 'OOP', 'JSON', 'ES5/ES6', 'npm',
  'Figma', 'Webpack', 'PostgreSQL',
];

const SkillsAnimation = () => (
  <div className="skills-cloud" aria-label="Technical skills">
    {skills.map((skill, index) => (
      <span
        className="skills-cloud__item"
        key={skill}
        style={{ animationDelay: `${(index % 6) * -0.35}s` }}
      >
        {skill}
      </span>
    ))}
  </div>
);

export default SkillsAnimation;
