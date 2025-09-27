import React, { useState } from "react";
import "./App.css";

function App() {
  const [currentView, setCurrentView] = useState("home");

  const categories = [
    {
      id: "studyMaterial",
      icon: "📚",
      title: "Study Material",
      description:
        "Access textbooks, notes, and guides to strengthen your academic knowledge.",
      subcategories: [
        { title: "Textbooks", description: "Standard textbooks for all subjects." },
        { title: "Notes & Summaries", description: "Concise notes for exam prep." },
        { title: "Reference Guides", description: "In-depth reference material." },
      ],
    },
    {
      id: "ebooks",
      icon: "📖",
      title: "E-books",
      description: "Download e-books for all subjects and courses.",
      subcategories: [
        { title: "Engineering & IT", description: "Books for programming & technology." },
        { title: "Science & Maths", description: "Physics, Chemistry, Maths, Biology." },
        { title: "Business & Management", description: "Entrepreneurship, finance, marketing." },
      ],
    },
    {
      id: "skillDevelopment",
      icon: "🛠️",
      title: "Skill Development",
      description:
        "Improve practical skills, technical abilities, and soft skills for career growth.",
      subcategories: [
        { title: "Programming & IT Skills", description: "Learn coding & development." },
        { title: "Soft Skills", description: "Communication, leadership, teamwork." },
        { title: "Vocational Skills", description: "Practical job-oriented skills." },
      ],
    },
    {
      id: "educationalBlogs",
      icon: "📝",
      title: "Educational Blogs",
      description: "Read expert articles and blog posts to stay updated and informed.",
      subcategories: [
        { title: "Exam Tips & Strategies", description: "Ace your exams efficiently." },
        { title: "Career Guidance", description: "Plan your future career wisely." },
        { title: "Industry Insights", description: "Latest trends in education & jobs." },
      ],
    },
    {
      id: "courseVideos",
      icon: "🎥",
      title: "Course Videos",
      description: "Watch quality video tutorials and online courses.",
      subcategories: [
        { title: "Computer Science & Tech", description: "Coding, AI, web dev." },
        { title: "Business & Management", description: "Finance, marketing, entrepreneurship." },
        { title: "Creative Arts", description: "Design, music, painting." },
      ],
    },
    {
      id: "scholarships",
      icon: "🎓",
      title: "Scholarships",
      description: "Find scholarships and funding opportunities for students.",
      subcategories: [
        { title: "Merit-based", description: "Scholarships for academic excellence." },
        { title: "Need-based", description: "Financial aid for students in need." },
        { title: "Special Programs", description: "Industry-specific or government scholarships." },
      ],
    },
    {
      id: "mentors",
      icon: "👨‍🏫",
      title: "Mentors",
      description: "Get guidance from expert mentors in various fields.",
    },
  ];

  const mentors = [
    {
      avatar: "👨‍💻",
      name: "Dr. Sarah Johnson",
      title: "Computer Science & AI Expert",
      credentials: "PhD from Stanford • 15+ years experience • Former Google Senior Engineer",
      stats: { students: "500+", rating: "4.9", success: "98%" },
      specialization: "Career guidance, technical interviews, project mentorship for CS students.",
    },
    {
      avatar: "👩‍💼",
      name: "Prof. Michael Chen",
      title: "Business & Entrepreneurship Mentor",
      credentials: "MBA from Harvard • Serial Entrepreneur • Fortune 500 Consultant",
      stats: { students: "300+", rating: "4.8", success: "95%" },
      specialization: "Business strategy, startup guidance, career development for entrepreneurs.",
    },
    {
      avatar: "👩‍⚕️",
      name: "Dr. Emily Rodriguez",
      title: "Medical & Healthcare Specialist",
      credentials: "MD from Johns Hopkins • 12+ years clinical experience",
      stats: { students: "250+", rating: "4.9", success: "96%" },
      specialization: "Pre-med guidance, medical school applications, healthcare career planning.",
    },
    {
      avatar: "👨‍🔬",
      name: "Prof. David Kumar",
      title: "Engineering & Research Mentor",
      credentials: "PhD in Mechanical Engineering • MIT Professor • 20+ Research Publications",
      stats: { students: "400+", rating: "4.8", success: "97%" },
      specialization: "Engineering disciplines, research methodology, graduate school prep.",
    },
    {
      avatar: "👩‍🎨",
      name: "Ms. Lisa Thompson",
      title: "Arts & Creative Design Expert",
      credentials: "MFA from RISD • Award-winning Designer • Creative Director",
      stats: { students: "200+", rating: "4.9", success: "94%" },
      specialization: "Graphic design, fine arts, portfolio development, creative careers.",
    },
    {
      avatar: "👨‍⚖️",
      name: "Attorney James Wilson",
      title: "Law & Legal Studies Mentor",
      credentials: "JD from Yale Law • 18+ years practice • Former Federal Prosecutor",
      stats: { students: "180+", rating: "4.7", success: "93%" },
      specialization: "Law school admissions, legal career paths, professional development.",
    },
  ];

  const handleCategoryClick = (id) => setCurrentView(id);
  const handleBackClick = () => setCurrentView("home");
  const startVideoCall = () => alert("🎉 Video call scheduled!");

  const renderMentorSection = () => (
    <div className="mentors-section">
      <button className="back-btn" onClick={handleBackClick}>← Back</button>
      <h2>👨‍🏫 Our Expert Mentors</h2>
      <div className="mentors-grid">
        {mentors.map((m, idx) => (
          <div key={idx} className="mentor-card">
            <div className="mentor-avatar">{m.avatar}</div>
            <h3>{m.name}</h3>
            <p>{m.title}</p>
            <p>{m.credentials}</p>
            <div className="mentor-stats">
              <span>👨‍🎓 {m.stats.students}</span>
              <span>⭐ {m.stats.rating}</span>
              <span>✅ {m.stats.success}</span>
            </div>
            <p>{m.specialization}</p>
            <button onClick={startVideoCall}>📹 Schedule Video Call</button>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="app">
      <header>
        <h1>🌟 EduResources Hub</h1>
        <p>Empowering Students with Quality Educational Resources & Mentorship</p>
      </header>

      {currentView === "home" && (
        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => handleCategoryClick(cat.id)}
            >
              <h3>{cat.icon} {cat.title}</h3>
              <p>{cat.description}</p>
            </div>
          ))}
        </div>
      )}

      {currentView === "mentors" && renderMentorSection()}

      {categories
        .filter((c) => c.id === currentView && currentView !== "mentors")
        .map((cat) => (
          <div key={cat.id} className="category-detail">
            <button className="back-btn" onClick={handleBackClick}>← Back</button>
            <h2>{cat.icon} {cat.title}</h2>
            <p>{cat.description}</p>
            <ul>
              {cat.subcategories.map((sub, i) => (
                <li key={i}>
                  <h4>{sub.title}</h4>
                  <p>{sub.description}</p>
                </li>
              ))}
            </ul>
            <button onClick={() => setCurrentView("mentors")}>View Mentors</button>
          </div>
        ))}
    </div>
  );
}

export default App;
