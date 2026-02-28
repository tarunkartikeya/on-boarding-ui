import { useOnboarding } from '../../../contexts/OnboardingContext';
import StepTemplate from '../StepTemplate';

export default function Step3({ onSubmit, onBack }) {
  const { data } = useOnboarding();

  return (
    <StepTemplate title="Step 3: Confirm Details" onBack={onBack} onNext={onSubmit} nextLabel="Confirm">
      <div className="review">
        <h3>Personal Information</h3>
        <p><strong>Full Name:</strong> {data.fullName}</p>
        <p><strong>Date of Birth:</strong> {data.dateOfBirth || 'N/A'}</p>
        <p><strong>Gender:</strong> {data.gender || 'N/A'}</p>
        <p><strong>Phone:</strong> {data.phoneNumber}</p>
        <p><strong>Address:</strong> {data.address || 'N/A'}</p>
        <p><strong>City:</strong> {data.city || 'N/A'}</p>
        <p><strong>State:</strong> {data.state || 'N/A'}</p>
        <p><strong>Pincode:</strong> {data.pincode || 'N/A'}</p>

        <h3>Account Information</h3>
        <p><strong>Email:</strong> {data.email}</p>

        <h3>Professional Information</h3>
        <p><strong>Occupation:</strong> {data.occupation || 'N/A'}</p>
        <p><strong>Company:</strong> {data.companyName || 'N/A'}</p>
        <p><strong>Experience:</strong> {data.experience || 'N/A'} years</p>

        <h3>Preferences</h3>
        <p><strong>Notifications:</strong> {data.notifications ? 'Enabled' : 'Disabled'}</p>
        <p><strong>Promotions:</strong> {data.promotions ? 'Enabled' : 'Disabled'}</p>
        <p><strong>Bio:</strong> {data.bio || 'Not provided'}</p>
      </div>
    </StepTemplate>
  );
}
