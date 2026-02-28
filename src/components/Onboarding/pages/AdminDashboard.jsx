import { useOnboarding } from '../../../contexts/OnboardingContext';

export default function AdminDashboard({ onLogout }) {
  const { allUsers, deleteUser } = useOnboarding();

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <button onClick={onLogout} className="logout-button">Logout</button>
      </div>
      <div className="admin-content">
        <h2>Registered Users ({allUsers.length})</h2>
        {allUsers.length === 0 ? (
          <p className="no-users">No registered users yet.</p>
        ) : (
          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Gender</th>
                  <th>City</th>
                  <th>Occupation</th>
                  <th>Date Registered</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.fullName}</td>
                    <td>{user.email}</td>
                    <td>{user.phoneNumber}</td>
                    <td>{user.gender}</td>
                    <td>{user.city}</td>
                    <td>{user.occupation}</td>
                    <td>{user.dateRegistered}</td>
                    <td>
                      <button
                        className="delete-button"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
