import { useOnboarding } from '../../../contexts/OnboardingContext';
import StepTemplate from '../StepTemplate';

export default function Step1({ onNext, onBack }) {
  const { data, update } = useOnboarding();

  const canProceed =
    data.fullName.trim() &&
    data.email.trim() &&
    data.phoneNumber.trim() &&
    data.password.trim() &&
    data.confirmPassword === data.password;

  return (
    <StepTemplate
      title="Step 1: Personal & Account Information"
      onNext={onNext}
      onBack={onBack}
      nextDisabled={!canProceed}
    >
      <h3>Personal Information</h3>
      <input
        type="text"
        placeholder="Full Name"
        required
        value={data.fullName}
        onChange={(e) => update({ fullName: e.target.value })}
      />
      <input
        type="date"
        placeholder="Date of Birth"
        value={data.dateOfBirth}
        onChange={(e) => update({ dateOfBirth: e.target.value })}
      />
      <select
        value={data.gender}
        onChange={(e) => update({ gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
      <input
        type="tel"
        placeholder="Phone Number"
        required
        value={data.phoneNumber}
        onChange={(e) => update({ phoneNumber: e.target.value })}
      />
      <input
        type="text"
        placeholder="Address"
        value={data.address}
        onChange={(e) => update({ address: e.target.value })}
      />
      <input
        type="text"
        placeholder="City"
        value={data.city}
        onChange={(e) => update({ city: e.target.value })}
      />
      <input
        type="text"
        placeholder="State"
        value={data.state}
        onChange={(e) => update({ state: e.target.value })}
      />
      <input
        type="text"
        placeholder="Pincode"
        value={data.pincode}
        onChange={(e) => update({ pincode: e.target.value })}
      />

      <h3>Account Information</h3>
      <input
        type="email"
        placeholder="Email"
        required
        value={data.email}
        onChange={(e) => update({ email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        required
        value={data.password}
        onChange={(e) => update({ password: e.target.value })}
      />
      <input
        type="password"
        placeholder="Confirm Password"
        required
        value={data.confirmPassword}
        onChange={(e) => update({ confirmPassword: e.target.value })}
      />
      {data.password && data.confirmPassword && data.password !== data.confirmPassword && (
        <p className="error-message">Passwords do not match</p>
      )}
    </StepTemplate>
  );
}
