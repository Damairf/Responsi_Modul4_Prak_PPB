import "./Profile.css";

export default function Profile() {
  return (
    <div className="profile-container">
      <img src="/profile.jpg" alt="Profile" className="profile-photo" />

      <div className="profile-info">
        <h2 className="profile-title">Data Diri</h2>
        <p><strong>Nama:</strong> Damai Raya Fakhruddin</p>
        <p><strong>NIM:</strong> 21120123130096</p>
        <p><strong>Kelompok:</strong> 37</p>
      </div>
    </div>
  );
}
