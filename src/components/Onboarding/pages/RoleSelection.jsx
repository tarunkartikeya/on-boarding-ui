import { useState } from 'react';
import { useOnboarding } from '../../../contexts/OnboardingContext';
import StepTemplate from '../StepTemplate';

export default function RoleSelection({ onUserSelected, onAdminSelected }) {
  const [selectedRole, setSelectedRole] = useState('');

  const handleContinue = () => {
    if (selectedRole === 'user') {
      onUserSelected();
    } else if (selectedRole === 'admin') {
      onAdminSelected();
    }
  };

  return (
    <StepTemplate title="Select Your Role" onNext={handleContinue} nextDisabled={!selectedRole}>
      <div className="role-selection">
        <label className="role-option">
          <input
            type="radio"
            name="role"
            value="user"
            checked={selectedRole === 'user'}
            onChange={(e) => setSelectedRole(e.target.value)}
          />
          User
        </label>
        <label className="role-option">
          <input
            type="radio"
            name="role"
            value="admin"
            checked={selectedRole === 'admin'}
            onChange={(e) => setSelectedRole(e.target.value)}
          />
          Admin
        </label>
      </div>
    </StepTemplate>
  );
}
