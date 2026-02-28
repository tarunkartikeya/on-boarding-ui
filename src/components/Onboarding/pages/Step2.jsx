import { useOnboarding } from '../../../contexts/OnboardingContext';
import StepTemplate from '../StepTemplate';

export default function Step2({ onNext, onBack }) {
  const { data, update } = useOnboarding();

  return (
    <StepTemplate title="Step 2: Professional Information" onBack={onBack} onNext={onNext}>
      <h3>Professional Information</h3>
      <input
        type="text"
        placeholder="Occupation"
        value={data.occupation}
        onChange={(e) => update({ occupation: e.target.value })}
      />
      <input
        type="text"
        placeholder="Company Name"
        value={data.companyName}
        onChange={(e) => update({ companyName: e.target.value })}
      />
      <input
        type="number"
        placeholder="Years of Experience"
        value={data.experience}
        onChange={(e) => update({ experience: e.target.value })}
      />

      <h3>Preferences</h3>
      <label>
        <input
          type="checkbox"
          checked={data.notifications}
          onChange={(e) => update({ notifications: e.target.checked })}
        />
        Allow notifications
      </label>
      <label>
        <input
          type="checkbox"
          checked={data.promotions}
          onChange={(e) => update({ promotions: e.target.checked })}
        />
        Allow promotional content
      </label>
      <textarea
        placeholder="Short bio (optional)"
        value={data.bio}
        onChange={(e) => update({ bio: e.target.value })}
      />
    </StepTemplate>
  );
}
