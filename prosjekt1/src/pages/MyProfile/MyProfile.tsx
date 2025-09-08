import Navbar from '../../components/Navbar/Navbar';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import './myProfile.css';

function MyProfile() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="example">
        <h1 className="myProfile-text">My Profile</h1>
        <section className="placement">
          <ProfileCard />
        </section>
      </main>
    </>
  );
}

export default MyProfile;
