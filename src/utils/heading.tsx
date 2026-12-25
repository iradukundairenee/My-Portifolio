const headingLines = ["Hi, I'm Irenee Iradukunda,", 'web Developer'];

const Heading = () => (
  <>
    {headingLines.map((line, lineIndex) => (
      <span key={line}>
        {lineIndex > 0 && <br />}
        {Array.from(line).map((letter, index) => (
          <span className="letter" key={`${lineIndex}-${index}`}>
            {letter === ' ' ? '\u00a0' : letter}
          </span>
        ))}
      </span>
    ))}
  </>
);

export default Heading;
