import StepTemplate from '../StepTemplate';

export default function Success({ onRestart }) {
  return (
    <StepTemplate title="Success">
      <div className="success-message">
        <p>You have been successfully enrolled!</p>
        <button onClick={onRestart}>Start Over</button>
      </div>
    </StepTemplate>
  );
}
