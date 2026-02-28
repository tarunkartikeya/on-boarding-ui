import { useOnboarding } from '../../../contexts/OnboardingContext';
import StepTemplate from '../StepTemplate';

export default function Welcome({ onBegin }) {
  return (
    <StepTemplate title="Welcome">
      <p>Click the button below to start the onboarding process.</p>
      <button onClick={onBegin}>Begin</button>
    </StepTemplate>
  );
}
